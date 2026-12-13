import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseInterceptors,
} from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CacheInterceptor, CacheTTL } from '@nestjs/cache-manager';
import { ApiProtectedAuth } from '@auth/decorators/api-auth.decorator';
import { CurrentUser } from '@auth/decorators/current-user.decorator';
import { InvalidateCache } from '@common/decorators/invalidate-cache.decorator';
import { CustomersService } from './customers.service';
import { CreateCustomerDto, QueryCustomerDto, UpdateCustomerDto } from './dto/customer.dto';
import { CUSTOMER_CACHE_PATTERN } from './constants/customers-cache.constant';

@ApiTags('Customers')
@ApiProtectedAuth()
@Controller('customers')
export class CustomersController {
  constructor(private readonly customersService: CustomersService) {}

  @Post()
  @ApiOperation({ summary: 'Buat customer baru' })
  @ApiResponse({ status: 201, description: 'Customer berhasil dibuat.' })
  @InvalidateCache(CUSTOMER_CACHE_PATTERN)
  create(
    @Body() createCustomerDto: CreateCustomerDto,
    @CurrentUser('id') currentUserId: bigint,
  ) {
    return this.customersService.create(createCustomerDto, currentUserId);
  }

  @Get()
  @ApiOperation({ summary: 'Dapatkan daftar customer (Paginated & Filterable)' })
  @ApiResponse({ status: 200, description: 'Daftar customer berhasil diambil.' })
  @UseInterceptors(CacheInterceptor)
  @CacheTTL(300) // Cache berlaku 5 menit (300 detik)
  findAll(@Query() query: QueryCustomerDto) {
    return this.customersService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Dapatkan detail customer berdasarkan ID' })
  @ApiResponse({ status: 200, description: 'Detail customer berhasil diambil.' })
  @UseInterceptors(CacheInterceptor)
  @CacheTTL(300)
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.customersService.findOne(BigInt(id));
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update data customer' })
  @ApiResponse({ status: 200, description: 'Customer berhasil diperbarui.' })
  @InvalidateCache(CUSTOMER_CACHE_PATTERN)
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCustomerDto: UpdateCustomerDto,
    @CurrentUser('id') currentUserId: bigint,
  ) {
    return this.customersService.update(BigInt(id), updateCustomerDto, currentUserId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Hapus customer (Soft Delete)' })
  @ApiResponse({ status: 200, description: 'Customer berhasil dihapus.' })
  @InvalidateCache(CUSTOMER_CACHE_PATTERN)
  remove(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser('id') currentUserId: bigint,
  ) {
    return this.customersService.remove(BigInt(id), currentUserId);
  }
}