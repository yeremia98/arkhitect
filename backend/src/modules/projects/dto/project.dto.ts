import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsDateString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateProjectDto {
  @ApiProperty({ example: 'PRJ-2026-001', description: 'Kode unik proyek' })
  @IsString()
  @IsNotEmpty({ message: 'Kode proyek tidak boleh kosong' })
  @MaxLength(50)
  @Transform(({ value }) => value?.trim().toUpperCase())
  project_code: string;

  @ApiProperty({ example: 'Pembangunan Stand Exhibition A', description: 'Nama proyek' })
  @IsString()
  @IsNotEmpty({ message: 'Nama proyek tidak boleh kosong' })
  @MaxLength(200)
  @Transform(({ value }) => value?.trim())
  project_name: string;

  @ApiProperty({ example: 1, description: 'ID Customer' })
  @IsNumber()
  @IsNotEmpty()
  customer_id: number;

  @ApiProperty({ example: 1, description: 'ID Kategori Proyek' })
  @IsNumber()
  @IsNotEmpty()
  category_id: number;

  @ApiPropertyOptional({ example: 1, description: 'ID Induk Proyek (jika sub-proyek)' })
  @IsNumber()
  @IsOptional()
  parent_project_id?: number;

  @ApiPropertyOptional({ example: 'EXHIBITION', description: 'Tipe proyek' })
  @IsString()
  @IsOptional()
  @MaxLength(50)
  @Transform(({ value }) => value?.trim())
  project_type?: string;

  @ApiPropertyOptional({ example: 'DRAFT', default: 'DRAFT', description: 'Status proyek' })
  @IsString()
  @IsOptional()
  @MaxLength(30)
  @Transform(({ value }) => value?.trim().toUpperCase())
  status?: string;

  @ApiPropertyOptional({ example: '081234567890', description: 'Nomor telepon kontak proyek' })
  @IsString()
  @IsOptional()
  @MaxLength(30)
  @Transform(({ value }) => value?.trim())
  phone?: string;

  @ApiPropertyOptional({ example: 150.5, description: 'Luas tanah (m2)' })
  @IsNumber()
  @Min(0)
  @IsOptional()
  land_area?: number;

  @ApiPropertyOptional({ example: 120.0, description: 'Luas bangunan (m2)' })
  @IsNumber()
  @Min(0)
  @IsOptional()
  building_area?: number;

  @ApiPropertyOptional({ example: 'Deskripsi detail proyek', description: 'Deskripsi proyek' })
  @IsString()
  @IsOptional()
  @Transform(({ value }) => value?.trim())
  description?: string;

  @ApiPropertyOptional({ example: 'PROJECT', default: 'PROJECT', description: 'Basis kontrol kuantitas' })
  @IsString()
  @IsOptional()
  @MaxLength(20)
  @Transform(({ value }) => value?.trim())
  quantity_control_basis?: string;

  @ApiPropertyOptional({ example: '31', description: 'Kode Provinsi' })
  @IsString()
  @IsOptional()
  @MaxLength(20)
  province_code?: string;

  @ApiPropertyOptional({ example: '3174', description: 'Kode Kota/Kabupaten' })
  @IsString()
  @IsOptional()
  @MaxLength(20)
  city_code?: string;

  @ApiPropertyOptional({ example: '317401', description: 'Kode Kecamatan' })
  @IsString()
  @IsOptional()
  @MaxLength(20)
  district_code?: string;

  @ApiPropertyOptional({ example: '3174011001', description: 'Kode Kelurahan' })
  @IsString()
  @IsOptional()
  @MaxLength(20)
  subdistrict_code?: string;

  @ApiProperty({ example: 'Jl. Jendral Sudirman No. 123, Jakarta Selatan', description: 'Alamat lengkap lokasi proyek' })
  @IsString()
  @IsNotEmpty({ message: 'Alamat proyek tidak boleh kosong' })
  @Transform(({ value }) => value?.trim())
  address: string;

  @ApiPropertyOptional({ example: -6.2088, description: 'Garis lintang (Latitude)' })
  @IsNumber()
  @IsOptional()
  latitude?: number;

  @ApiPropertyOptional({ example: 106.8456, description: 'Garis bujur (Longitude)' })
  @IsNumber()
  @IsOptional()
  longitude?: number;

  @ApiPropertyOptional({ example: 500.0, description: 'Radius area lokasi (meter)' })
  @IsNumber()
  @Min(0)
  @IsOptional()
  site_radius_m?: number;

  @ApiPropertyOptional({ example: '2026-09-01', description: 'Rencana tanggal mulai' })
  @IsDateString()
  @IsOptional()
  planned_start_date?: string;

  @ApiPropertyOptional({ example: '2026-12-31', description: 'Rencana tanggal selesai' })
  @IsDateString()
  @IsOptional()
  planned_end_date?: string;

  @ApiPropertyOptional({ example: '2026-09-05', description: 'Realisasi tanggal mulai' })
  @IsDateString()
  @IsOptional()
  actual_start_date?: string;

  @ApiPropertyOptional({ example: '2026-12-28', description: 'Realisasi tanggal selesai' })
  @IsDateString()
  @IsOptional()
  actual_end_date?: string;
}

export class UpdateProjectDto extends PartialType(CreateProjectDto) {}