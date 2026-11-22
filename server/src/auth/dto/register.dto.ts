import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsString, MinLength, IsOptional } from 'class-validator';
import { Role } from '@prisma/client';

export class RegisterDto {
  @ApiProperty({
    example: 'user@mail.com',
  })
  @IsEmail()
  email!: string;

  @ApiProperty({
    example: '123456',
  })
  @IsString()
  @MinLength(6)
  password!: string;

  @ApiPropertyOptional({
    example: 'Иван',
    description: 'Необязательно. По умолчанию "Пользователь"',
  })
  @IsOptional()
  @IsString()
  @MinLength(2)
  name!: string;

  @ApiProperty({
    enum: Role,
    example: Role.BUYER,
  })
  @IsEnum(Role)
  role!: Role;
}