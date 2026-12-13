import 'dotenv/config'; // Memastikan variabel .env terbaca dengan aman
import { defineConfig, env } from 'prisma/config';

export default defineConfig({
  // Tentukan folder skema kamu di sini secara eksplisit sebagai string
  schema: './prisma/schemas', 
  
  // Konfigurasi internal migrasi
  migrations: {
    path: './prisma/migrations',
  },
  
  // Menggunakan helper env() bawaan Prisma 7, bukan process.env
  datasource: {
    url: env('DATABASE_URL'),
  },
});