import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('CORS (e2e)', () => {
  let app: INestApplication<App>;
  const FRONTEND_ORIGIN = 'http://localhost:3001';

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    // Mirror production CORS config from main.ts
    app.enableCors({
      origin: FRONTEND_ORIGIN,
      credentials: true,
    });
    await app.init();
  });

  it('preflight OPTIONS returns Access-Control-Allow-Origin', async () => {
    const res = await request(app.getHttpServer())
      .options('/users')
      .set('Origin', FRONTEND_ORIGIN)
      .set('Access-Control-Request-Method', 'GET');

    expect(res.headers['access-control-allow-origin']).toBeDefined();
    expect(res.headers['access-control-allow-origin']).toContain(FRONTEND_ORIGIN);
  });

  it('GET /users includes Access-Control-Allow-Origin header', async () => {
    const res = await request(app.getHttpServer())
      .get('/users')
      .set('Origin', FRONTEND_ORIGIN);

    // Even a 401 response must include CORS headers for the browser to read it
    expect(res.headers['access-control-allow-origin']).toBeDefined();
    expect(res.headers['access-control-allow-origin']).toContain(FRONTEND_ORIGIN);
  });

  afterEach(async () => {
    await app.close();
  });
});
