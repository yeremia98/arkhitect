import { SetMetadata } from '@nestjs/common';

export const CACHE_INVALIDATE_PATTERNS = 'CACHE_INVALIDATE_PATTERNS';
export const InvalidateCache = (...patterns: string[]) =>
  SetMetadata(CACHE_INVALIDATE_PATTERNS, patterns);