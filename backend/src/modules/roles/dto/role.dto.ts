import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEnum, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

// Bisa disesuaikan dengan enum dari Prisma Client jika ada
export enum IsActiveEnum {
  Y = 'Y',
  N = 'N',
}

export class CreateRoleDto {
  @ApiProperty({ example: 'SUPER_ADMIN', description: 'Nama role unik (maksimal 50 karakter)' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  @Transform(({ value }) => value?.trim()) // Membersihkan spasi di awal/akhir input
  name: string;

  @ApiPropertyOptional({ example: 'Super Administrator dengan akses penuh', description: 'Deskripsi role' })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  @Transform(({ value }) => value?.trim()) // Membersihkan spasi di awal/akhir input
  description?: string;

  @ApiPropertyOptional({ enum: IsActiveEnum, default: IsActiveEnum.Y, example: IsActiveEnum.Y })
  @IsEnum(IsActiveEnum)
  @IsOptional()
  is_active?: IsActiveEnum;
}

export class UpdateRoleDto extends PartialType(CreateRoleDto) {}