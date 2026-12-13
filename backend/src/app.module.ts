import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_GUARD, APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import { CacheModule } from '@nestjs/cache-manager';
import { redisStore } from 'cache-manager-redis-yet';

import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { JwtAuthGuard } from './auth/guards/jwt-auth.guard';
import { RolesGuard } from './auth/guards/roles.guard';
import { PrismaClientExceptionFilter } from './common/filters/prisma-client-exception.filter';
import { BigIntInterceptor } from './common/interceptors/bigint.interceptor';
import { CacheInvalidationInterceptor } from './common/interceptors/cache-invalidation.interceptor';
import { CustomersModule } from './modules/customers/customers.module';
import { ProjectCategoriesModule } from './modules/project-categories/project-categories.module';
import { UsersModule } from './modules/users/users.module';
import { RolesModule } from './modules/roles/roles.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    
    // 1. Register CacheModule dengan Redis (Global)
    CacheModule.registerAsync({
      isGlobal: true,
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        store: await redisStore({
          socket: {
            host: configService.get<string>('REDIS_HOST', 'localhost'),
            port: configService.get<number>('REDIS_PORT', 6379),
          },
        }),
      }),
    }),
    
    PrismaModule,
    AuthModule,
    UsersModule,
    RolesModule,
    ProjectCategoriesModule,
    CustomersModule,
  ],
  providers: [
    // Guard 1: Cek Token JWT
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    // Guard 2: Cek Permission Role
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
    {
      provide: APP_FILTER,
      useClass: PrismaClientExceptionFilter,
    },
    // Interceptor 1: Transform BigInt ke String
    {
      provide: APP_INTERCEPTOR,
      useClass: BigIntInterceptor,
    },
    // Interceptor 2: Otomatis Hapus Cache Redis saat ada Mutasi Data
    {
      provide: APP_INTERCEPTOR,
      useClass: CacheInvalidationInterceptor,
    },
  ],
})
export class AppModule {}