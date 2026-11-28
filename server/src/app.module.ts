import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ProductModule } from './product/product.module';
import { CartModule } from './cart/cart.module';
import { ViewedModule } from './viewed/viewed.module';
@Module({
  imports: [
    PrismaModule,
    UsersModule,
    AuthModule,
    ProductModule,
    CartModule,
    ViewedModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}