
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

  async updateName(userId: number, name: string) {
  const user = await this.usersService.updateName(userId, name);

  const accessToken = this.jwtService.sign({
    sub: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
  });

  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    },
    access_token: accessToken,
  };
}
}


