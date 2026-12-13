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
  import { ProjectsService } from './projects.service';
  import { CreateProjectDto, UpdateProjectDto } from './dto/project.dto';
  import {
    ProjectCreateResponseDto,
    ProjectListResponseDto,
    ProjectDetailResponseDto,
    ProjectUpdateResponseDto,
    ProjectDeleteResponseDto,
  } from '@common/dto/response.dto';
  
  @ApiTags('Projects')
  @ApiProtectedAuth()
  @Controller('projects')
  export class ProjectsController {
    constructor(private readonly projectsService: ProjectsService) {}
  
    @Post()
    @ApiOperation({ summary: 'Buat proyek baru' })
    @ApiResponse({
      status: 201,
      description: 'Proyek berhasil dibuat.',
      type: ProjectCreateResponseDto,
    })
    create(
      @Body() createDto: CreateProjectDto,
      @CurrentUser('id') currentUserId: bigint,
    ) {
      return this.projectsService.create(createDto, currentUserId);
    }
  
    @Get()
    @ApiOperation({ summary: 'Dapatkan daftar semua proyek' })
    @ApiResponse({
      status: 200,
      description: 'Daftar proyek berhasil diambil.',
      type: [ProjectListResponseDto],
    })
    findAll() {
      return this.projectsService.findAll();
    }
  
    @Get(':id')
    @ApiOperation({ summary: 'Dapatkan detail proyek berdasarkan ID' })
    @ApiResponse({
      status: 200,
      description: 'Detail proyek berhasil diambil.',
      type: ProjectDetailResponseDto,
    })
    findOne(@Param('id', ParseIntPipe) id: number) {
      return this.projectsService.findOne(BigInt(id));
    }
  
    @Patch(':id')
    @ApiOperation({ summary: 'Update data proyek' })
    @ApiResponse({
      status: 200,
      description: 'Proyek berhasil diperbarui.',
      type: ProjectUpdateResponseDto,
    })
    update(
      @Param('id', ParseIntPipe) id: number,
      @Body() updateDto: UpdateProjectDto,
      @CurrentUser('id') currentUserId: bigint,
    ) {
      return this.projectsService.update(
        BigInt(id),
        updateDto,
        currentUserId,
      );
    }
  
    @Delete(':id')
    @ApiOperation({ summary: 'Hapus proyek' })
    @ApiResponse({
      status: 200,
      description: 'Proyek berhasil dihapus.',
      type: ProjectDeleteResponseDto,
    })
    remove(
      @Param('id', ParseIntPipe) id: number,
      @CurrentUser('id') currentUserId: bigint,
    ) {
      return this.projectsService.remove(BigInt(id), currentUserId);
    }
  }