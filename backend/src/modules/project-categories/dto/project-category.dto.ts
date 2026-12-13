import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';
import { IsActive } from '@prisma/client';

export class CreateProjectCategoryDto {
  @ApiProperty({ example: 'EXH', description: 'Kode unik kategori proyek' })
  @IsString()
  @IsNotEmpty({ message: 'Kode kategori proyek tidak boleh kosong' })
  @MaxLength(30)
  @Transform(({ value }) => value?.trim().toUpperCase())
  code: string;

  @ApiProperty({ example: 'Exhibition Stand', description: 'Nama kategori proyek' })
  @IsString()
  @IsNotEmpty({ message: 'Nama kategori proyek tidak boleh kosong' })
  @MaxLength(100)
  @Transform(({ value }) => value?.trim())
  name: string;

  @ApiPropertyOptional({
    example: 'Kategori untuk pengerjaan booth dan stand pameran',
    description: 'Deskripsi kategori proyek',
  })
  @IsString()
  @IsOptional()
  @Transform(({ value }) => value?.trim())
  description?: string;

  @ApiPropertyOptional({ enum: IsActive, default: IsActive.Y, description: 'Status aktif' })
  @IsEnum(IsActive, { message: 'Status harus bernilai Y atau N' })
  @IsOptional()
  status?: IsActive;

  @ApiPropertyOptional({ example: 1, default: 0, description: 'Urutan tampilan' })
  @Type(() => Number)
  @IsInt()
  @Min(0)
  @IsOptional()
  sort_order?: number;
}

export class UpdateProjectCategoryDto extends PartialType(CreateProjectCategoryDto) {}