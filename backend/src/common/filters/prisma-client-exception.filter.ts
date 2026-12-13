import { ArgumentsHost, Catch, HttpStatus } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import { Prisma } from '@prisma/client';
import { Request, Response } from 'express';

@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaClientExceptionFilter extends BaseExceptionFilter {
  catch(exception: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Terjadi kesalahan pada database.';
    let errorType = 'Internal Server Error';

    switch (exception.code) {
      // P2002: Unique Constraint Violation
      case 'P2002': {
        status = HttpStatus.CONFLICT;
        errorType = 'Conflict';
        const target = (exception.meta?.target as string[])?.join(', ') || 'field';
        message = `Data pada ${target} sudah terdaftar/digunakan.`;
        break;
      }

      // P2025: Record Not Found
      case 'P2025': {
        status = HttpStatus.NOT_FOUND;
        errorType = 'Not Found';
        message = (exception.meta?.cause as string) || 'Data tidak ditemukan.';
        break;
      }

      // P2003: Foreign Key Constraint Violation
      case 'P2003': {
        status = HttpStatus.BAD_REQUEST;
        errorType = 'Bad Request';
        const field = (exception.meta?.field_name as string) || 'relation';
        message = `Gagal memproses data karena relasi pada '${field}' tidak valid.`;
        break;
      }

      default:
        super.catch(exception, host);
        return;
    }

    response.status(status).json({
      statusCode: status,
      error: errorType,
      message,
      timestamp: new Date().toISOString(),
      path: request.url,
    });
  }
}