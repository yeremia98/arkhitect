import { Body, Controller, Get, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { Public } from './decorators/public.decorator';
import { CurrentUser } from './decorators/current-user.decorator';
import { ApiProtectedAuth } from './decorators/api-auth.decorator';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Login pengguna dan dapatkan Access Token JWT' })
  @ApiResponse({ status: 200, description: 'Login berhasil, token berhasil diterbitkan.' })
  @ApiResponse({ status: 401, description: 'Email atau password salah / akun nonaktif.' })
  @Post('login')
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @ApiProtectedAuth()
  @ApiOperation({ summary: 'Mendapatkan profil pengguna yang sedang login' })
  @ApiResponse({ status: 200, description: 'Data profil berhasil diambil.' })
  @Get('profile')
  getProfile(@CurrentUser() user: any) {
    return user;
  }
}