import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';

import { ViewedService } from './viewed.service';
import { BatchViewedDto } from './dto/batch-viewed.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('Viewed')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard)
@Controller('viewed')
export class ViewedController {
  constructor(private readonly viewedService: ViewedService) {}

  @ApiOperation({ summary: 'Добавить просмотренные товары пачкой' })
  @Post('batch')
  @HttpCode(204)
  async addBatch(
    @CurrentUser() user: { id: number },
    @Body() dto: BatchViewedDto,
  ): Promise<void> {
    await this.viewedService.addBatch(user.id, dto.productIds);
  }

  @ApiOperation({ summary: 'Недавно просмотренные товары' })
  @Get()
  list(
    @CurrentUser() user: { id: number },
    @Query('limit') limit?: string,
  ) {
    const parsed = limit ? Math.min(Number(limit), 50) : 20;
    return this.viewedService.list(user.id, Number.isFinite(parsed) ? parsed : 20);
  }
}