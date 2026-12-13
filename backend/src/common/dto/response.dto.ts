import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsActiveEnum } from '@modules/roles/dto/role.dto';

// ============================================================================
// ─── 1. USER RESPONSE DTOs ──────────────────────────────────────────────────
// ============================================================================

export class UserRoleDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'SUPER_ADMIN' })
  name: string;
}

export class UserRoleDetailDto extends UserRoleDto {
  @ApiPropertyOptional({ type: String, example: 'Super Administrator dengan akses penuh' })
  description: string | null;
}

export class UserCreateResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'admin@arkhi.id' })
  email: string;

  @ApiProperty({ example: 'Admin Arkhi' })
  name: string;

  @ApiPropertyOptional({ type: String, example: '081234567890' })
  phone: string | null;

  @ApiProperty({ enum: IsActiveEnum, example: IsActiveEnum.Y })
  is_active: IsActiveEnum;

  @ApiProperty({ type: () => UserRoleDto })
  role: UserRoleDto;

  @ApiProperty({ example: '2025-01-01T00:00:00.000Z' })
  created_at: Date;
}

export class UserListResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'admin@arkhi.id' })
  email: string;

  @ApiProperty({ example: 'Admin Arkhi' })
  name: string;

  @ApiPropertyOptional({ type: String, example: '081234567890' })
  phone: string | null;

  @ApiProperty({ enum: IsActiveEnum, example: IsActiveEnum.Y })
  is_active: IsActiveEnum;

  @ApiPropertyOptional({ type: String, example: '2025-06-15T08:30:00.000Z' })
  last_login: Date | null;

  @ApiProperty({ type: () => UserRoleDto })
  role: UserRoleDto;

  @ApiProperty({ example: '2025-01-01T00:00:00.000Z' })
  created_at: Date;
}

export class UserDetailResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'admin@arkhi.id' })
  email: string;

  @ApiProperty({ example: 'Admin Arkhi' })
  name: string;

  @ApiPropertyOptional({ type: String, example: '081234567890' })
  phone: string | null;

  @ApiProperty({ enum: IsActiveEnum, example: IsActiveEnum.Y })
  is_active: IsActiveEnum;

  @ApiPropertyOptional({ type: String, example: '2025-06-15T08:30:00.000Z' })
  last_login: Date | null;

  @ApiProperty({ type: () => UserRoleDetailDto })
  role: UserRoleDetailDto;

  @ApiProperty({ example: '2025-01-01T00:00:00.000Z' })
  created_at: Date;

  @ApiPropertyOptional({ type: String, example: '2025-06-15T08:30:00.000Z' })
  updated_at: Date | null;
}

export class UserUpdateResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'admin@arkhi.id' })
  email: string;

  @ApiProperty({ example: 'Admin Arkhi' })
  name: string;

  @ApiPropertyOptional({ type: String, example: '081234567890' })
  phone: string | null;

  @ApiProperty({ enum: IsActiveEnum, example: IsActiveEnum.Y })
  is_active: IsActiveEnum;

  @ApiProperty({ type: () => UserRoleDto })
  role: UserRoleDto;

  @ApiPropertyOptional({ type: String, example: '2025-06-15T08:30:00.000Z' })
  updated_at: Date | null;
}

export class UserDeleteResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'admin@arkhi.id' })
  email: string;

  @ApiProperty({ example: 'Admin Arkhi' })
  name: string;

  @ApiPropertyOptional({ type: String, example: '081234567890' })
  phone: string | null;

  @ApiProperty({ enum: IsActiveEnum, example: IsActiveEnum.Y })
  is_active: IsActiveEnum;

  @ApiPropertyOptional({ type: String, example: '2025-06-15T08:30:00.000Z' })
  last_login: Date | null;

  @ApiProperty({ type: () => UserRoleDto })
  role: UserRoleDto;

  @ApiProperty({ example: '2025-01-01T00:00:00.000Z' })
  created_at: Date;

  @ApiPropertyOptional({ type: String, example: '2025-06-15T08:30:00.000Z' })
  updated_at: Date | null;
}

// ============================================================================
// ─── 2. ROLE RESPONSE DTOs ──────────────────────────────────────────────────
// ============================================================================

export class RoleResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'SUPER_ADMIN' })
  name: string;

  @ApiPropertyOptional({ type: String, example: 'Super Administrator dengan akses penuh' })
  description: string | null;

  @ApiProperty({ enum: IsActiveEnum, example: IsActiveEnum.Y })
  is_active: IsActiveEnum;

  @ApiProperty({ example: '2025-01-01T00:00:00.000Z' })
  created_at: Date;

  @ApiPropertyOptional({ type: String, example: '2025-06-15T08:30:00.000Z' })
  updated_at: Date | null;
}

export class RoleCountDto {
  @ApiProperty({ example: 5 })
  users: number;
}

export class RoleWithCountResponseDto extends RoleResponseDto {
  @ApiProperty({ type: () => RoleCountDto })
  _count: RoleCountDto;
}

// ============================================================================
// ─── 3. PROJECT CATEGORY RESPONSE DTOs ──────────────────────────────────────
// ============================================================================

export class ProjectCategoryUserDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Maulidul Bilhuda' })
  name: string;

  @ApiPropertyOptional({ type: String, example: 'admin@arkhi.id' })
  email: string | null;
}

export class ProjectCategoryCreateResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'EXH' })
  code: string;

  @ApiProperty({ example: 'Exhibition Stand' })
  name: string;

  @ApiPropertyOptional({ type: String, example: 'Kategori pengerjaan stand pameran' })
  description: string | null;

  @ApiProperty({ enum: IsActiveEnum, example: IsActiveEnum.Y })
  status: IsActiveEnum;

  @ApiProperty({ example: 0 })
  sort_order: number;

  @ApiProperty({ type: () => ProjectCategoryUserDto })
  creator: ProjectCategoryUserDto;

  @ApiProperty({ example: '2025-01-01T00:00:00.000Z' })
  created_at: Date;
}

export class ProjectCategoryListResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'EXH' })
  code: string;

  @ApiProperty({ example: 'Exhibition Stand' })
  name: string;

  @ApiPropertyOptional({ type: String, example: 'Kategori pengerjaan stand pameran' })
  description: string | null;

  @ApiProperty({ enum: IsActiveEnum, example: IsActiveEnum.Y })
  status: IsActiveEnum;

  @ApiProperty({ example: 0 })
  sort_order: number;

  @ApiProperty({ type: () => ProjectCategoryUserDto })
  creator: ProjectCategoryUserDto;

  @ApiPropertyOptional({ type: () => ProjectCategoryUserDto })
  updater: ProjectCategoryUserDto | null;

  @ApiProperty({ example: '2025-01-01T00:00:00.000Z' })
  created_at: Date;

  @ApiPropertyOptional({ type: String, example: '2025-06-15T08:30:00.000Z' })
  updated_at: Date | null;
}

export class ProjectCategoryDetailResponseDto extends ProjectCategoryListResponseDto {}

export class ProjectCategoryUpdateResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'EXH' })
  code: string;

  @ApiProperty({ example: 'Exhibition Stand' })
  name: string;

  @ApiPropertyOptional({ type: String, example: 'Kategori pengerjaan stand pameran' })
  description: string | null;

  @ApiProperty({ enum: IsActiveEnum, example: IsActiveEnum.Y })
  status: IsActiveEnum;

  @ApiProperty({ example: 0 })
  sort_order: number;

  @ApiPropertyOptional({ type: String, example: '2025-06-15T08:30:00.000Z' })
  updated_at: Date | null;
}

export class ProjectCategoryDeleteResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Kategori proyek dengan ID 1 berhasil dihapus.' })
  message: string;
}

// ─── Project nested shapes ───────────────────────────────────────────

export class ProjectCustomerDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'PT Medco Energi' })
  name: string;
}

export class ProjectCategoryRelationDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'EXH' })
  code: string;

  @ApiProperty({ example: 'Exhibition Stand' })
  name: string;
}

export class ProjectUserDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Maulidul Bilhuda' })
  name: string;
}

// ─── Project response DTOs ───────────────────────────────────────────

export class ProjectCreateResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'PRJ-2026-001' })
  project_code: string;

  @ApiProperty({ example: 'Pembangunan Stand Exhibition A' })
  project_name: string;

  @ApiProperty({ example: 'DRAFT' })
  status: string;

  @ApiProperty({ type: () => ProjectCustomerDto })
  customer: ProjectCustomerDto;

  @ApiProperty({ type: () => ProjectCategoryRelationDto })
  category: ProjectCategoryRelationDto;

  @ApiProperty({ example: '2026-01-01T00:00:00.000Z' })
  created_at: Date;
}

export class ProjectListResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'PRJ-2026-001' })
  project_code: string;

  @ApiProperty({ example: 'Pembangunan Stand Exhibition A' })
  project_name: string;

  @ApiPropertyOptional({ type: String, example: 'EXHIBITION' })
  project_type: string | null;

  @ApiProperty({ example: 'DRAFT' })
  status: string;

  @ApiProperty({ type: () => ProjectCustomerDto })
  customer: ProjectCustomerDto;

  @ApiProperty({ type: () => ProjectCategoryRelationDto })
  category: ProjectCategoryRelationDto;

  @ApiPropertyOptional({ type: () => ProjectUserDto })
  creator: ProjectUserDto | null;

  @ApiProperty({ example: '2026-01-01T00:00:00.000Z' })
  created_at: Date;
}

export class ProjectDetailResponseDto extends ProjectListResponseDto {
  @ApiPropertyOptional({ type: String, example: '081234567890' })
  phone: string | null;

  @ApiPropertyOptional({ example: 150.5 })
  land_area: number | null;

  @ApiPropertyOptional({ example: 120.0 })
  building_area: number | null;

  @ApiPropertyOptional({ type: String, example: 'Deskripsi proyek' })
  description: string | null;

  @ApiProperty({ example: 'Jl. Jendral Sudirman No. 123, Jakarta Selatan' })
  address: string;

  @ApiPropertyOptional({ type: () => ProjectUserDto })
  updater: ProjectUserDto | null;

  @ApiPropertyOptional({ type: String, example: '2026-06-15T08:30:00.000Z' })
  updated_at: Date | null;
}

export class ProjectUpdateResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'PRJ-2026-001' })
  project_code: string;

  @ApiProperty({ example: 'Pembangunan Stand Exhibition A' })
  project_name: string;

  @ApiProperty({ example: 'DRAFT' })
  status: string;

  @ApiPropertyOptional({ type: String, example: '2026-06-15T08:30:00.000Z' })
  updated_at: Date | null;
}

export class ProjectDeleteResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Proyek dengan ID 1 berhasil dihapus.' })
  message: string;
}