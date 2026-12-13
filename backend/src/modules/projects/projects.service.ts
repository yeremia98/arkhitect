import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@prisma/prisma.service';
import { CreateProjectDto, UpdateProjectDto } from './dto/project.dto';

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Buat proyek baru.
   * Duplikasi project_code (P2002) & Foreign Key Invalid (P2003) ditangani terpusat oleh Exception Filter.
   */
  async create(createDto: CreateProjectDto, currentUserId: bigint) {
    const {
      customer_id,
      category_id,
      parent_project_id,
      planned_start_date,
      planned_end_date,
      actual_start_date,
      actual_end_date,
      ...restData
    } = createDto;

    return this.prisma.extended.project.create({
      data: {
        ...restData,
        customer_id: BigInt(customer_id),
        category_id: BigInt(category_id),
        ...(parent_project_id ? { parent_project_id: BigInt(parent_project_id) } : {}),
        ...(planned_start_date ? { planned_start_date: new Date(planned_start_date) } : {}),
        ...(planned_end_date ? { planned_end_date: new Date(planned_end_date) } : {}),
        ...(actual_start_date ? { actual_start_date: new Date(actual_start_date) } : {}),
        ...(actual_end_date ? { actual_end_date: new Date(actual_end_date) } : {}),
        created_by: currentUserId,
      },
      select: {
        id: true,
        project_code: true,
        project_name: true,
        status: true,
        customer: { select: { id: true, legal_name: true, display_name: true } },
        category: { select: { id: true, code: true, name: true } },
        created_at: true,
      },
    });
  }

  /**
   * Ambil semua proyek aktif.
   */
  async findAll() {
    return this.prisma.extended.project.findMany({
      select: {
        id: true,
        project_code: true,
        project_name: true,
        project_type: true,
        status: true,
        customer: { select: { id: true, legal_name: true, display_name: true } },
        category: { select: { id: true, code: true, name: true } },
        creator: { select: { id: true, name: true } },
        created_at: true,
      },
      orderBy: { id: 'desc' },
    });
  }

  /**
   * Ambil detail proyek aktif berdasarkan ID.
   */
  async findOne(id: bigint) {
    const project = await this.prisma.extended.project.findFirst({
      where: { id },
      select: {
        id: true,
        project_code: true,
        project_name: true,
        project_type: true,
        status: true,
        phone: true,
        land_area: true,
        building_area: true,
        description: true,
        quantity_control_basis: true,
        province_code: true,
        city_code: true,
        district_code: true,
        subdistrict_code: true,
        address: true,
        latitude: true,
        longitude: true,
        site_radius_m: true,
        planned_start_date: true,
        planned_end_date: true,
        actual_start_date: true,
        actual_end_date: true,
        customer: { select: { id: true, legal_name: true, display_name: true } },
        category: { select: { id: true, code: true, name: true } },
        parent: { select: { id: true, project_code: true, project_name: true } },
        creator: { select: { id: true, name: true } },
        updater: { select: { id: true, name: true } },
        created_at: true,
        updated_at: true,
      },
    });

    if (!project) {
      throw new NotFoundException(`Proyek dengan ID ${id} tidak ditemukan.`);
    }

    return project;
  }

  /**
   * Update data proyek (1 Query DB Atomic).
   * P2025 (Not Found), P2002 (Code Duplikat), P2003 (Foreign Key Invalid) ditangani Exception Filter.
   */
  async update(id: bigint, updateDto: UpdateProjectDto, currentUserId: bigint) {
    const {
      customer_id,
      category_id,
      parent_project_id,
      planned_start_date,
      planned_end_date,
      actual_start_date,
      actual_end_date,
      ...data
    } = updateDto;

    return this.prisma.extended.project.update({
      where: { id },
      data: {
        ...data,
        ...(customer_id ? { customer_id: BigInt(customer_id) } : {}),
        ...(category_id ? { category_id: BigInt(category_id) } : {}),
        ...(parent_project_id ? { parent_project_id: BigInt(parent_project_id) } : {}),
        ...(planned_start_date ? { planned_start_date: new Date(planned_start_date) } : {}),
        ...(planned_end_date ? { planned_end_date: new Date(planned_end_date) } : {}),
        ...(actual_start_date ? { actual_start_date: new Date(actual_start_date) } : {}),
        ...(actual_end_date ? { actual_end_date: new Date(actual_end_date) } : {}),
        updated_by: currentUserId,
      },
      select: {
        id: true,
        project_code: true,
        project_name: true,
        status: true,
        updated_at: true,
      },
    });
  }

  /**
   * Soft delete proyek secara Type-Safe (1 Query DB).
   */
  async remove(id: bigint, currentUserId: bigint) {
    return this.prisma.extended.project.update({
      where: { id },
      data: {
        deleted_by: currentUserId,
        deleted_at: new Date(),
      },
    });
  }
}