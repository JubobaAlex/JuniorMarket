import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const existingUser = await this.usersService.findByEmail(dto.email);

    if (existingUser) {
      throw new BadRequestException('User already exists');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const user = await this.usersService.create({
      email: dto.email,
      password: hashedPassword,
      role: dto.role,
      ...(dto.name ? { name: dto.name } : {}),
    });

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      createdAt: user.createdAt,
    };
  }

  async login(dto: LoginDto) {
    const user = await this.usersService.findByEmail(dto.email);

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(dto.password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const accessToken = this.jwtService.sign({
      sub: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });

    return {
      access_token: accessToken,
    };
  }

  async deleteAccount(userId: number) {
    await this.usersService.delete(userId);

    return { message: 'Аккаунт успешно удалён' };
  }

  async updateProfile(userId: number, dto: UpdateProfileDto) {
    const user = await this.usersService.findById(userId);

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    const changes: {
      name?: string;
      email?: string;
      password?: string;
    } = {};

    if (dto.name !== undefined && dto.name !== user.name) {
      changes.name = dto.name;
    }

    if (dto.email !== undefined && dto.email !== user.email) {
      const existing = await this.usersService.findByEmail(dto.email);
      if (existing) {
        throw new BadRequestException('Email already in use');
      }
      changes.email = dto.email;
    }

    if (dto.password !== undefined) {
      if (!dto.currentPassword) {
        throw new BadRequestException('Current password is required');
      }
      const valid = await bcrypt.compare(dto.currentPassword, user.password);
      if (!valid) {
        throw new UnauthorizedException('Invalid current password');
      }
      changes.password = await bcrypt.hash(dto.password, 10);
    }

    if (Object.keys(changes).length === 0) {
      return {
        user: this.sanitize(user),
        access_token: this.jwtService.sign({
          sub: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        }),
        message: 'Нет изменений',
      };
    }

    const updated = await this.usersService.updateProfile(userId, changes);

    const accessToken = this.jwtService.sign({
      sub: updated.id,
      email: updated.email,
      name: updated.name,
      role: updated.role,
    });

    return {
      user: this.sanitize(updated),
      access_token: accessToken,
      message: 'Профиль обновлён',
    };
  }

  private sanitize(user: any) {
    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    };
  }
}