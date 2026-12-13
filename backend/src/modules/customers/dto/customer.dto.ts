import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsEmail,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

export enum IsActiveEnum {
  Y = 'Y',
  N = 'N',
}

export class CreateCustomerDto {
  @ApiProperty({ example: 'CUST-2026-001', description: 'Kode unik customer' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  @Transform(({ value }) => value?.trim().toUpperCase())
  customer_code: string;

  @ApiProperty({ example: 'PT Wijaya Karya (Persero) Tbk', description: 'Nama legal perusahaan / individu' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  @Transform(({ value }) => value?.trim())
  legal_name: string;

  @ApiPropertyOptional({ example: 'WIKA', description: 'Nama komersial' })
  @IsString()
  @IsOptional()
  @MaxLength(200)
  @Transform(({ value }) => value?.trim())
  display_name?: string;

  @ApiProperty({
    example: 'CORPORATE',
    description: 'Tipe kategori customer (bebas, maks 30 karakter)',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  @Transform(({ value }) => value?.trim().toUpperCase())
  customer_type: string;

  @ApiPropertyOptional({ example: '01.234.567.8-901.000', description: 'NPWP / Tax ID' })
  @IsString()
  @IsOptional()
  @MaxLength(50)
  @Transform(({ value }) => value?.trim())
  tax_id?: string;

  @ApiPropertyOptional({ example: 'AHU-0012345.AH.01.01', description: 'Nomor NIB / SIUP / KTP' })
  @IsString()
  @IsOptional()
  @MaxLength(100)
  @Transform(({ value }) => value?.trim())
  registration_no?: string;

  @ApiPropertyOptional({ example: 'procurement@wika.co.id', description: 'Email resmi customer' })
  @IsEmail({}, { message: 'Format email tidak valid' })
  @IsOptional()
  @MaxLength(150)
  @Transform(({ value }) => value?.trim().toLowerCase())
  email?: string;

  @ApiPropertyOptional({ example: '0218570100', description: 'Nomor telepon kantor / seluler' })
  @IsString()
  @IsOptional()
  @MaxLength(30)
  @Transform(({ value }) => value?.trim())
  phone?: string;

  @ApiPropertyOptional({ example: 'ID', default: 'ID', description: 'Kode Negara (ISO 2-digit)' })
  @IsString()
  @IsOptional()
  @MaxLength(20)
  @Transform(({ value }) => value?.trim().toUpperCase())
  country_code?: string;

  @ApiPropertyOptional({ example: '31', description: 'Kode Wilayah Provinsi' })
  @IsString()
  @IsOptional()
  @MaxLength(20)
  @Transform(({ value }) => value?.trim())
  province_code?: string;

  @ApiPropertyOptional({ example: '3171', description: 'Kode Wilayah Kota/Kabupaten' })
  @IsString()
  @IsOptional()
  @MaxLength(20)
  @Transform(({ value }) => value?.trim())
  city_code?: string;

  @ApiPropertyOptional({ example: '3171010', description: 'Kode Wilayah Kelurahan/Kecamatan' })
  @IsString()
  @IsOptional()
  @MaxLength(20)
  @Transform(({ value }) => value?.trim())
  village_code?: string;

  @ApiPropertyOptional({ example: 'Jl. D.I. Panjaitan Kav. 9-10, Jakarta Timur', description: 'Alamat domisili' })
  @IsString()
  @IsOptional()
  @Transform(({ value }) => value?.trim())
  address?: string;

  @ApiPropertyOptional({ example: 'Gedung WIKA Tower 1 Lt. 3, Jakarta Timur', description: 'Alamat penagihan' })
  @IsString()
  @IsOptional()
  @Transform(({ value }) => value?.trim())
  billing_address?: string;

  @ApiPropertyOptional({ enum: IsActiveEnum, default: IsActiveEnum.Y, description: 'Status aktif customer' })
  @IsEnum(IsActiveEnum)
  @IsOptional()
  status?: IsActiveEnum;
}

export class UpdateCustomerDto extends PartialType(CreateCustomerDto) {}

export class QueryCustomerDto {
  @ApiPropertyOptional({ default: 1, minimum: 1 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  page?: number = 1;

  @ApiPropertyOptional({ default: 10, minimum: 1, maximum: 100 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  @IsOptional()
  limit?: number = 10;

  @ApiPropertyOptional({ description: 'Pencarian nama, kode, email, atau phone' })
  @IsString()
  @IsOptional()
  @Transform(({ value }) => value?.trim())
  search?: string;

  @ApiPropertyOptional({ description: 'Filter berdasarkan customer_type' })
  @IsString()
  @IsOptional()
  @Transform(({ value }) => value?.trim().toUpperCase())
  customer_type?: string;

  @ApiPropertyOptional({ enum: IsActiveEnum })
  @IsEnum(IsActiveEnum)
  @IsOptional()
  status?: IsActiveEnum;
}