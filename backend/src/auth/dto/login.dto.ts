import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({
    example: 'admin@example.com',
    description: 'Email pengguna yang terdaftar',
  })
  @IsEmail({}, { message: 'Format email tidak valid.' })
  @IsNotEmpty({ message: 'Email tidak boleh kosong.' })
  email: string;

  @ApiProperty({
    example: 'Password123!',
    description: 'Password pengguna',
  })
  @IsString({ message: 'Password harus berupa string.' })
  @IsNotEmpty({ message: 'Password tidak boleh kosong.' })
  password: string;
}