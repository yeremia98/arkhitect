import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ApiProtectedAuth } from '@auth/decorators/api-auth.decorator';
import { CurrentUser } from '@auth/decorators/current-user.decorator';
import { ProjectCategoriesService } from './project-categories.service';
import {
  CreateProjectCategoryDto,
  UpdateProjectCategoryDto,
} from './dto/project-category.dto';
import {
  ProjectCategoryCreateResponseDto,
  ProjectCategoryListResponseDto,
  ProjectCategoryDetailResponseDto,
  ProjectCategoryUpdateResponseDto,
  ProjectCategoryDeleteResponseDto,
} from '@common/dto/response.dto';

@ApiTags('Project Categories')
@ApiProtectedAuth()
@Controller('project-categories')
export class ProjectCategoriesController {
  constructor(
    private readonly projectCategoriesService: ProjectCategoriesService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Buat kategori proyek baru' })
  @ApiResponse({
    status: 201,
    description: 'Kategori proyek berhasil dibuat.',
    type: ProjectCategoryCreateResponseDto,
  })
  create(
    @Body() createDto: CreateProjectCategoryDto,
    @CurrentUser('id') currentUserId: bigint,
  ) {
    return this.projectCategoriesService.create(createDto, currentUserId);
  }

  @Get()
  @ApiOperation({ summary: 'Dapatkan daftar semua kategori proyek' })
  @ApiResponse({
    status: 200,
    description: 'Daftar kategori proyek berhasil diambil.',
    type: [ProjectCategoryListResponseDto],
  })
  findAll() {
    return this.projectCategoriesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Dapatkan detail kategori proyek berdasarkan ID' })
  @ApiResponse({
    status: 200,
    description: 'Detail kategori proyek berhasil diambil.',
    type: ProjectCategoryDetailResponseDto,
  })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.projectCategoriesService.findOne(BigInt(id));
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update data kategori proyek' })
  @ApiResponse({
    status: 200,
    description: 'Kategori proyek berhasil diperbarui.',
    type: ProjectCategoryUpdateResponseDto,
  })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateProjectCategoryDto,
    @CurrentUser('id') currentUserId: bigint,
  ) {
    return this.projectCategoriesService.update(
      BigInt(id),
      updateDto,
      currentUserId,
    );
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Hapus kategori proyek' })
  @ApiResponse({
    status: 200,
    description: 'Kategori proyek berhasil dihapus.',
    type: ProjectCategoryDeleteResponseDto,
  })
  remove(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser('id') currentUserId: bigint,
  ) {
    return this.projectCategoriesService.remove(BigInt(id), currentUserId);
  }
}