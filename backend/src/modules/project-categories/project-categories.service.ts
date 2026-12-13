import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@prisma/prisma.service';
import {
  CreateProjectCategoryDto,
  UpdateProjectCategoryDto,
} from './dto/project-category.dto';

@Injectable()
export class ProjectCategoriesService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Buat kategori proyek baru.
   * Duplicate code (P2002) ditangani terpusat oleh Exception Filter.
   */
  async create(createDto: CreateProjectCategoryDto, currentUserId: bigint) {
    return this.prisma.extended.projectCategory.create({
      data: {
        ...createDto,
        created_by: currentUserId,
      },
      select: {
        id: true,
        code: true,
        name: true,
        description: true,
        status: true,
        sort_order: true,
        creator: { select: { id: true, name: true, email: true } },
        created_at: true,
      },
    });
  }

  /**
   * Ambil semua kategori proyek aktif.
   */
  async findAll() {
    return this.prisma.extended.projectCategory.findMany({
      select: {
        id: true,
        code: true,
        name: true,
        description: true,
        status: true,
        sort_order: true,
        creator: { select: { id: true, name: true, email: true } },
        updater: { select: { id: true, name: true, email: true } },
        created_at: true,
        updated_at: true,
      },
      orderBy: [{ sort_order: 'asc' }, { id: 'desc' }],
    });
  }

  /**
   * Ambil detail kategori proyek aktif berdasarkan ID.
   */
  async findOne(id: bigint) {
    const category = await this.prisma.extended.projectCategory.findFirst({
      where: { id },
      select: {
        id: true,
        code: true,
        name: true,
        description: true,
        status: true,
        sort_order: true,
        creator: { select: { id: true, name: true, email: true } },
        updater: { select: { id: true, name: true, email: true } },
        created_at: true,
        updated_at: true,
      },
    });

    if (!category) {
      throw new NotFoundException(
        `Kategori proyek dengan ID ${id} tidak ditemukan.`,
      );
    }

    return category;
  }

  /**
   * Update data kategori proyek (1 Query DB Atomic).
   * P2025 (Not Found) & P2002 (Code Duplikat) ditangani Exception Filter.
   */
  async update(
    id: bigint,
    updateDto: UpdateProjectCategoryDto,
    currentUserId: bigint,
  ) {
    return this.prisma.extended.projectCategory.update({
      where: { id },
      data: {
        ...updateDto,
        updated_by: currentUserId,
      },
      select: {
        id: true,
        code: true,
        name: true,
        description: true,
        status: true,
        sort_order: true,
        updated_at: true,
      },
    });
  }

  /**
   * Soft delete kategori proyek secara Type-Safe (1 Query DB).
   */
  async remove(id: bigint, currentUserId: bigint) {
    return this.prisma.extended.projectCategory.update({
      where: { id },
      data: {
        deleted_by: currentUserId,
        deleted_at: new Date(),
      },
    });
  }
}