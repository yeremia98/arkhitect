import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Inject,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager'; // 1. Menggunakan 'import type' untuk TS1272
import { Observable, tap } from 'rxjs';
import { CACHE_INVALIDATE_PATTERNS } from '../decorators/invalidate-cache.decorator';

@Injectable()
export class CacheInvalidationInterceptor implements NestInterceptor {
  constructor(
    private readonly reflector: Reflector,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
  ) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const patterns = this.reflector.get<string[]>(
      CACHE_INVALIDATE_PATTERNS,
      context.getHandler(),
    );

    return next.handle().pipe(
      tap(async () => {
        if (!patterns || patterns.length === 0) return;

        // 2. Cast ke any untuk mendukung cache-manager v5 (.store) & v6 (.stores)
        const cacheManagerAny = this.cacheManager as any;
        const store = cacheManagerAny.store || cacheManagerAny.stores?.[0];

        if (!store) return;

        for (const pattern of patterns) {
          if (typeof store.keys === 'function') {
            const keys: string[] = await store.keys(pattern);
            await Promise.all(keys.map((key: string) => this.cacheManager.del(key)));
          }
        }
      }),
    );
  }
}