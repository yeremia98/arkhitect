import { Injectable, NotFoundException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '@prisma/prisma.service';
import { CreateUserDto, UpdateUserDto } from './dto/user.dto';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Registrasi user baru.
   * Duplicate email (P2002) & Invalid role_id (P2003) ditangani terpusat oleh Exception Filter.
   */
  async create(createUserDto: CreateUserDto, currentUserId: bigint) {
    const password_hash = await bcrypt.hash(createUserDto.password, 10);
    const pin_hash = await bcrypt.hash(createUserDto.pin, 10);

    const { password, pin, role_id, ...userData } = createUserDto;

    return this.prisma.extended.user.create({
      data: {
        ...userData,
        password_hash,
        pin: pin_hash,
        role_id: BigInt(role_id),
        created_by: currentUserId,
      },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        is_active: true,
        role: { select: { id: true, name: true } },
        created_at: true,
      },
    });
  }

  /**
   * Ambil semua user aktif.
   */
  async findAll() {
    return this.prisma.extended.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        is_active: true,
        last_login: true,
        role: { select: { id: true, name: true } },
        created_at: true,
      },
      orderBy: { id: 'asc' },
    });
  }

  /**
   * Ambil detail user aktif berdasarkan ID.
   */
  async findOne(id: bigint) {
    const user = await this.prisma.extended.user.findFirst({
      where: { id },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        is_active: true,
        last_login: true,
        role: { select: { id: true, name: true, description: true } },
        created_at: true,
        updated_at: true,
      },
    });

    if (!user) {
      throw new NotFoundException(`User dengan ID ${id} tidak ditemukan.`);
    }

    return user;
  }

  /**
   * Update data user (1 Query DB Atomic).
   * P2025 (Not Found), P2002 (Email Duplikat), P2003 (Role ID Invalid) ditangani Exception Filter.
   */
  async update(id: bigint, updateUserDto: UpdateUserDto, currentUserId: bigint) {
    const { role_id, ...data } = updateUserDto;

    return this.prisma.extended.user.update({
      where: { id },
      data: {
        ...data,
        ...(role_id ? { role_id: BigInt(role_id) } : {}),
        updated_by: currentUserId,
      },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        is_active: true,
        role: { select: { id: true, name: true } },
        updated_at: true,
      },
    });
  }

  /**
   * Soft delete user secara Type-Safe (1 Query DB).
   */
  async remove(id: bigint, currentUserId: bigint) {
    return this.prisma.extended.user.update({
      where: { id },
      data: {
        deleted_by: currentUserId,
        deleted_at: new Date(),
      },
    });
  }
}