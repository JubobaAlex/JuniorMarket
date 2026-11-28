import { ApiProperty } from '@nestjs/swagger';
import {
  ArrayMaxSize,
  ArrayNotEmpty,
  IsArray,
  IsInt,
} from 'class-validator';

export class BatchViewedDto {
  @ApiProperty({
    example: [1, 2, 3],
    type: [Number],
    description: 'ID товаров, которые пользователь просмотрел (1–20)',
  })
  @IsArray()
  @ArrayNotEmpty()
  @ArrayMaxSize(20)
  @IsInt({ each: true })
  productIds!: number[];
}