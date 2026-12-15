import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsOptional,
  IsString,
  MinLength,
  MaxLength,
} from 'class-validator';

export class UpdateProfileDto {
  @ApiPropertyOptional({ example: 'Иван', description: 'Новое имя' })
  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(24)
  name?: string;

  @ApiPropertyOptional({ example: 'new@mail.com', description: 'Новый email' })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiPropertyOptional({ example: 'newPassword123', description: 'Новый пароль' })
  @IsOptional()
  @IsString()
  @MinLength(8)
  password?: string;

  @ApiPropertyOptional({ example: 'oldPassword123', description: 'Текущий пароль (нужен для смены пароля или email)' })
  @IsOptional()
  @IsString()
  currentPassword?: string;
}