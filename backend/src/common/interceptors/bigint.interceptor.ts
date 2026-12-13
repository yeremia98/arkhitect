import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class BigIntInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(map((data) => this.transformBigInt(data)));
  }

  private transformBigInt(obj: any): any {
    if (obj === null || obj === undefined) return obj;

    // 1. Konversi ke String agar tidak kehilangan presisi angka 64-bit di JSON
    if (typeof obj === 'bigint') {
      return obj.toString();
    }

    // 2. Tipe Date atau tipe primitif lain tidak perlu di-loop
    if (obj instanceof Date) {
      return obj;
    }

    // 3. Penanganan Array secara Imutabel
    if (Array.isArray(obj)) {
      return obj.map((item) => this.transformBigInt(item));
    }

    // 4. Penanganan Object secara Imutabel (tanpa merusak objek asli di memori)
    if (typeof obj === 'object') {
      const transformed: Record<string, any> = {};
      for (const key of Object.keys(obj)) {
        transformed[key] = this.transformBigInt(obj[key]);
      }
      return transformed;
    }

    return obj;
  }
}