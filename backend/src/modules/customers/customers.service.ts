import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '@prisma/prisma.service';
import { CreateCustomerDto, QueryCustomerDto, UpdateCustomerDto } from './dto/customer.dto';

@Injectable()
export class CustomersService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Buat Customer baru (1 Query DB Atomic).
   * P2002 (Duplicate customer_code) ditangani oleh Prisma Exception Filter.
   */
  async create(createCustomerDto: CreateCustomerDto, currentUserId: bigint) {
    return this.prisma.extended.customer.create({
      data: {
        ...createCustomerDto,
        created_by: currentUserId,
      },
    });
  }

  /**
   * Ambil daftar customer dengan pagination, search, dan filter.
   */
  async findAll(query: QueryCustomerDto) {
    const { page = 1, limit = 10, search, customer_type, status } = query;
    const skip = (page - 1) * limit;

    const where: Prisma.CustomerWhereInput = {
      deleted_at: null,
      ...(status && { status }),
      ...(customer_type && { customer_type }),
      ...(search && {
        OR: [
          { customer_code: { contains: search, mode: 'insensitive' } },
          { legal_name: { contains: search, mode: 'insensitive' } },
          { display_name: { contains: search, mode: 'insensitive' } },
          { email: { contains: search, mode: 'insensitive' } },
          { phone: { contains: search, mode: 'insensitive' } },
        ],
      }),
    };

    const [data, total] = await Promise.all([
      this.prisma.extended.customer.findMany({
        where,
        skip,
        take: limit,
        select: {
          id: true,
          customer_code: true,
          legal_name: true,
          display_name: true,
          customer_type: true,
          email: true,
          phone: true,
          status: true,
          created_at: true,
        },
        orderBy: { id: 'desc' },
      }),
      this.prisma.extended.customer.count({ where }),
    ]);

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  /**
   * Ambil detail customer berdasarkan ID.
   */
  async findOne(id: bigint) {
    const customer = await this.prisma.extended.customer.findFirst({
      where: {
        id,
        deleted_at: null,
      },
      include: {
        creator: { select: { id: true, name: true, email: true } },
        updater: { select: { id: true, name: true, email: true } },
      },
    });

    if (!customer) {
      throw new NotFoundException(`Customer dengan ID ${id} tidak ditemukan.`);
    }

    return customer;
  }

  /**
   * Update data customer (1 Query DB Atomic).
   */
  async update(id: bigint, updateCustomerDto: UpdateCustomerDto, currentUserId: bigint) {
    return this.prisma.extended.customer.update({
      where: { id },
      data: {
        ...updateCustomerDto,
        updated_by: currentUserId,
      },
    });
  }

  /**
   * Soft delete customer (1 Query DB Atomic).
   */
  async remove(id: bigint, currentUserId: bigint) {
    return this.prisma.extended.customer.update({
      where: { id },
      data: {
        deleted_by: currentUserId,
        deleted_at: new Date(),
      },
    });
  }
}