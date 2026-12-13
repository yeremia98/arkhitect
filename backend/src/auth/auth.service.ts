import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '@prisma/prisma.service';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async login(loginDto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: loginDto.email },
      include: {
        role: { select: { id: true, name: true } },
      },
    });

    if (!user) {
      throw new UnauthorizedException('Kombinasi email dan password tidak cocok.');
    }

    if (user.is_active !== 'Y') {
      throw new UnauthorizedException('Akun Anda dalam status nonaktif.');
    }

    const isPasswordValid = await bcrypt.compare(loginDto.password, user.password_hash);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Kombinasi email dan password tidak cocok.');
    }

    await this.prisma.user.update({
      where: { id: user.id },
      data: { last_login: new Date() },
    });

    const payload = {
      sub: user.id.toString(),
      email: user.email,
      role_id: user.role_id.toString(),
    };

    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id.toString(),
        email: user.email,
        name: user.name,
        role: user.role.name,
      },
    };
  }
}