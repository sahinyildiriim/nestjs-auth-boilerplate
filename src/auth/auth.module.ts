// src/auth/auth.module.ts
import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { PrismaService } from '../prisma/prisma.service';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport'; // <-- EKLENDİ
import { JwtStrategy } from './jwt.strategy'; // <-- EKLENDİ

@Module({
  imports: [
    PassportModule, // <-- EKLENDİ: Passport kütüphanesini aktif ettik
    JwtModule.register({
      secret: 'GIZLI_KELIME', // Burası strategy dosyasıyla AYNI olmalı
      signOptions: { expiresIn: '1d' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, PrismaService, JwtStrategy], // <-- EKLENDİ: Strategy'yi tanıttık
})
export class AuthModule {}
