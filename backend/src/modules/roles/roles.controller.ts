import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { Public } from '@auth/decorators/public.decorator'; // Import Public
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { RolesService } from './roles.service';
import { CreateRoleDto, UpdateRoleDto } from './dto/role.dto';
import { ApiProtectedAuth } from '@auth/decorators/api-auth.decorator';
import { CurrentUser } from '@auth/decorators/current-user.decorator';
import {
  RoleResponseDto,
  RoleWithCountResponseDto,
} from '@common/dto/response.dto';


@ApiTags('Roles')
@ApiProtectedAuth()
@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}
  // @Public()
  @Post()
  @ApiOperation({ summary: 'Buat role baru' })
  @ApiResponse({ status: 201, description: 'Role berhasil dibuat.' })
  create(
    @Body() createRoleDto: CreateRoleDto,
    @CurrentUser('id') currentUserId: bigint,
  ) {
    return this.rolesService.create(createRoleDto, currentUserId);
  }

  @Get()
  @ApiOperation({ summary: 'Ambil semua data role' })
  @ApiResponse({ status: 200, description: 'Daftar role berhasil diambil.', type: [RoleWithCountResponseDto] })
  findAll() {
    return this.rolesService.findAll();
  } 

  @Get(':id')
  @ApiOperation({ summary: 'Ambil detail role berdasarkan ID' })
  @ApiResponse({ status: 200, description: 'Detail role berhasil diambil.', type: RoleWithCountResponseDto })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.rolesService.findOne(BigInt(id));
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update data role' })
  @ApiResponse({ status: 200, description: 'Role berhasil diperbarui.', type: RoleResponseDto })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateRoleDto: UpdateRoleDto,
    @CurrentUser('id') currentUserId: bigint,
  ) {
    return this.rolesService.update(BigInt(id), updateRoleDto, currentUserId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Hapus role' })
  @ApiResponse({ status: 200, description: 'Role berhasil dihapus.', type: RoleResponseDto })
  remove(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser('id') currentUserId: bigint,
  ) {
    return this.rolesService.remove(BigInt(id), currentUserId);
  }
}