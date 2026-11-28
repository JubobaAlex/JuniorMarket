import { Module } from '@nestjs/common';
import { ViewedController } from './viewed.controller';
import { ViewedService } from './viewed.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [ViewedController],
  providers: [ViewedService],
})
export class ViewedModule {}