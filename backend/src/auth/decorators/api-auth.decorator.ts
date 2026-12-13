import { applyDecorators } from '@nestjs/common';
import { ApiBearerAuth, ApiUnauthorizedResponse, ApiForbiddenResponse } from '@nestjs/swagger';

// Pintasan penanda otorisasi Swagger UI
export function ApiProtectedAuth() {
  return applyDecorators(
    ApiBearerAuth('JWT-auth'),
    ApiUnauthorizedResponse({ description: 'Token tidak ditemukan atau tidak valid.' }),
    ApiForbiddenResponse({ description: 'Akses ditolak: Role Anda tidak mencukupi.' }),
  );
}