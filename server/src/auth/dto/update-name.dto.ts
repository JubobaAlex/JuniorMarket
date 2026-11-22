import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength } from 'class-validator';

export class UpdateNameDto {
  @ApiProperty({ example: 'Иван' })
  @IsString()
  @MinLength(2)
  name!: string;
}