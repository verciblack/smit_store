import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ChecksModule } from './checks/checks.module';
import { AuthsModule } from './auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',      // đổi nếu cần
      password: '77621176@',          // đổi nếu có mật khẩu
      database: 'smit',

      autoLoadEntities: true,
      synchronize: true,
    }),
    ChecksModule,
  AuthsModule
  ],
  controllers: [AppController,],
  providers: [AppService,],
})
export class AppModule {}