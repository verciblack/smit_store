import { Module } from '@nestjs/common';
import { ChecksService } from './checks.service';
import { ChecksController } from './checks.controller';
import { CheckRepository } from './dto/checks.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Check } from './dto/check.enity';
import { AuthsModule } from 'src/auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([Check]),AuthsModule],
  controllers: [ChecksController],
  providers: [CheckRepository,ChecksService],
})
export class ChecksModule {}
