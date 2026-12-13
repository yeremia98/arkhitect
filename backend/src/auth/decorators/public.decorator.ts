import { SetMetadata } from '@nestjs/common';

export const IS_PUBLIC_KEY = 'isPublic';

// Menandai endpoint bebas token (Public)
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);