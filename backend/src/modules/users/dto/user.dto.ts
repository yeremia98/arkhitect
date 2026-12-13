import { ApiProperty, ApiPropertyOptional, PartialType, OmitType } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Length,
  Matches,
  MaxLength,
} from 'class-validator';
import { IsActiveEnum } from '../../roles/dto/role.dto';

export class CreateUserDto {
  @ApiProperty({ example: 1, description: 'ID Role' })
  @IsNumber()
  @IsNotEmpty()
  role_id: number;

  
  @ApiProperty({ example: 'admin@arkhi.id', description: 'Email unik user' })
  @IsEmail({}, { message: 'Format email tidak valid' })
  @IsNotEmpty()
  @MaxLength(100)
  @Transform(({ value }) => value?.trim().toLowerCase()) // Normalisasi email ke lowercase & hapus spasi
  email: string;

  @ApiProperty({ example: 'Password123!', description: 'Password user minimal 8 karakter' })
  @IsString()
  @IsNotEmpty()
  @Length(8, 100, { message: 'Password minimal 8 dan maksimal 100 karakter' })
  password: string;

  @ApiProperty({ example: '123456', description: 'PIN 6 digit angka' })
  @IsString()
  @IsNotEmpty()
  @Matches(/^\d{6}$/, { message: 'PIN harus berupa 6 digit angka' }) // Memastikan hanya karakter angka 0-9
  pin: string;

  @ApiProperty({ example: 'Maulidul Bilhuda', description: 'Nama lengkap' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  @Transform(({ value }) => value?.trim()) // Membersihkan spasi di awal & akhir
  name: string;

  @ApiPropertyOptional({ example: '081234567890', description: 'Nomor telepon' })
  @IsString()
  @IsOptional()
  @MaxLength(20)
  @Transform(({ value }) => value?.trim())
  phone?: string;

  @ApiPropertyOptional({ enum: IsActiveEnum, default: IsActiveEnum.Y })
  @IsEnum(IsActiveEnum)
  @IsOptional()
  is_active?: IsActiveEnum;
}

export class UpdateUserDto extends PartialType(
  OmitType(CreateUserDto, ['password', 'pin'] as const),
) {}