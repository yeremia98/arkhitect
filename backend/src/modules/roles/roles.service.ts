import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@prisma/prisma.service';
import { CreateRoleDto, UpdateRoleDto } from './dto/role.dto';

@Injectable()
export class RolesService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Membuat Role baru.
   * Cek duplikasi di-handle DB Unique Index -> Global Exception Filter (P2002).
   */
  async create(createRoleDto: CreateRoleDto, currentUserId: bigint) {
    return this.prisma.extended.role.create({
      data: {
        ...createRoleDto,
        created_by: currentUserId,
      },
    });
  }

  /**
   * Mengambil daftar seluruh role aktif beserta jumlah user terikat.
   */
  async findAll() {
    return this.prisma.extended.role.findMany({
      include: {
        _count: {
          select: { users: true },
        },
      },
      orderBy: { id: 'asc' },
    });
  }

  /**
   * Mengambil detail role aktif berdasarkan ID.
   */
  async findOne(id: bigint) {
    const role = await this.prisma.extended.role.findFirst({
      where: { id },
      include: {
        _count: {
          select: { users: true },
        },
      },
    });

    if (!role) {
      throw new NotFoundException(`Role dengan ID ${id} tidak ditemukan.`);
    }

    return role;
  }

  /**
   * Memperbarui data role (1 Query Atomic).
   * P2025 (Not Found) & P2002 (Conflict Name) di-handle oleh Global Exception Filter.
   */
  async update(id: bigint, updateRoleDto: UpdateRoleDto, currentUserId: bigint) {
    return this.prisma.extended.role.update({
      where: { id },
      data: {
        ...updateRoleDto,
        updated_by: currentUserId,
      },
    });
  }

  /**
   * Soft Delete role (2 Query DB).
   * Menjaga relasi user agar data tidak orphan.
   */
  async remove(id: bigint, currentUserId: bigint) {
    const role = await this.findOne(id);

    if (role._count.users > 0) {
      throw new ConflictException(
        `Tidak dapat menghapus role ini karena masih terikat dengan ${role._count.users} user aktif.`,
      );
    }

    return this.prisma.extended.role.update({
      where: { id },
      data: {
        deleted_by: currentUserId,
        deleted_at: new Date(),
      },
    });
  }
}