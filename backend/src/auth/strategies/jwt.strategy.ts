import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PrismaService } from '../../prisma/prisma.service';

export interface JwtPayload {
  sub: string;
  email: string;
  role_id: string;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly prisma: PrismaService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'secretKey',
    });
  }

  // validate() dipanggil otomatis saat token JWT valid
  async validate(payload: JwtPayload) {
    const user = await this.prisma.user.findUnique({
      where: { id: BigInt(payload.sub) },
      select: {
        id: true,
        email: true,
        name: true,
        role_id: true,
        is_active: true,
        role: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    if (!user || user.is_active !== 'Y') {
      throw new UnauthorizedException('Akses ditolak: User tidak ditemukan atau nonaktif.');
    }

    // Return nilai ini ditempelkan ke req.user
    return user;
  }
}