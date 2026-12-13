import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { Public } from '@auth/decorators/public.decorator'; // Import Public
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { CreateUserDto, UpdateUserDto } from './dto/user.dto';
import { ApiProtectedAuth } from '@auth/decorators/api-auth.decorator';
import { CurrentUser } from '@auth/decorators/current-user.decorator';
import {
  UserCreateResponseDto,
  UserListResponseDto,
  UserDetailResponseDto,
  UserUpdateResponseDto,
  UserDeleteResponseDto,
} from '@common/dto/response.dto';

@ApiTags('Users')
@ApiProtectedAuth()
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) { }
  // @Public()
  @Post()
  @ApiOperation({ summary: 'Registrasi User baru' })
  @ApiResponse({ status: 201, description: 'User berhasil dibuat.' })
  create(
    @Body() createUserDto: CreateUserDto,
    @CurrentUser('id') currentUserId: bigint,
  ) {
    return this.usersService.create(createUserDto, currentUserId);
  }

  @Get()
  @ApiOperation({ summary: 'Dapatkan daftar semua user' })
  @ApiResponse({ status: 200, description: 'Daftar user berhasil diambil.', type: [UserListResponseDto] })
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Dapatkan detail user berdasarkan ID' })
  @ApiResponse({ status: 200, description: 'Detail user berhasil diambil.', type: UserDetailResponseDto })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.findOne(BigInt(id));
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update data profil user' })
  @ApiResponse({ status: 200, description: 'User berhasil diperbarui.', type: UserUpdateResponseDto })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserDto,
    @CurrentUser('id') currentUserId: bigint,
  ) {
    return this.usersService.update(BigInt(id), updateUserDto, currentUserId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Hapus user' })
  @ApiResponse({ status: 200, description: 'User berhasil dihapus.', type: UserDeleteResponseDto })
  remove(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser('id') currentUserId: bigint,
  ) {
    return this.usersService.remove(BigInt(id), currentUserId);
  }
}