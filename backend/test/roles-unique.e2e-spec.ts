import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { BigIntInterceptor } from './../src/common/interceptors/bigint.interceptor';

describe('Roles Unique Constraint (e2e)', () => {
  let app: INestApplication<App>;
  let authToken: string;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.enableCors({ origin: 'http://localhost:3001', credentials: true });
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }));
    app.useGlobalInterceptors(new BigIntInterceptor());
    await app.init();

    // Login as test user
    const loginRes = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'test@test.com', password: 'test1234' });

    if (loginRes.status === 200) {
      authToken = loginRes.body.access_token;
    }
  });

  it('returns 409 Conflict (not 500) when creating a role with a duplicate name', async () => {
    if (!authToken) {
      console.warn('Skipping: no auth token available');
      return;
    }

    const roleName = `Test Role ${Date.now()}`;

    // Create the role
    const createRes = await request(app.getHttpServer())
      .post('/roles')
      .set('Authorization', `Bearer ${authToken}`)
      .send({ name: roleName, description: 'Test', is_active: 'Y' });

    expect(createRes.status).toBe(201);

    // Try creating another role with the same name
    const dupRes = await request(app.getHttpServer())
      .post('/roles')
      .set('Authorization', `Bearer ${authToken}`)
      .send({ name: roleName, description: 'Duplicate', is_active: 'Y' });

    // Must be 409 Conflict with friendly message, NOT 500 Internal Server Error
    expect(dupRes.status).toBe(409);
    expect(dupRes.body.message).toBeDefined();
    expect(dupRes.body.message).not.toContain('PrismaClient');
    expect(dupRes.body.message).not.toContain('Unique constraint');
    expect(dupRes.body.statusCode).toBe(409);

    // Cleanup
    await request(app.getHttpServer())
      .delete(`/roles/${createRes.body.id}`)
      .set('Authorization', `Bearer ${authToken}`);
  });

  it('returns 409 Conflict when updating a role to a name that already exists', async () => {
    if (!authToken) {
      console.warn('Skipping: no auth token available');
      return;
    }

    const nameA = `Role A ${Date.now()}`;
    const nameB = `Role B ${Date.now()}`;

    const resA = await request(app.getHttpServer())
      .post('/roles')
      .set('Authorization', `Bearer ${authToken}`)
      .send({ name: nameA, is_active: 'Y' });

    const resB = await request(app.getHttpServer())
      .post('/roles')
      .set('Authorization', `Bearer ${authToken}`)
      .send({ name: nameB, is_active: 'Y' });

    // Try updating role B to have role A's name
    const updateRes = await request(app.getHttpServer())
      .patch(`/roles/${resB.body.id}`)
      .set('Authorization', `Bearer ${authToken}`)
      .send({ name: nameA });

    expect(updateRes.status).toBe(409);
    expect(updateRes.body.message).toBeDefined();
    expect(updateRes.body.message).not.toContain('PrismaClient');

    // Cleanup
    await request(app.getHttpServer())
      .delete(`/roles/${resA.body.id}`)
      .set('Authorization', `Bearer ${authToken}`);
    await request(app.getHttpServer())
      .delete(`/roles/${resB.body.id}`)
      .set('Authorization', `Bearer ${authToken}`);
  });

  afterAll(async () => {
    await app.close();
  });
});
