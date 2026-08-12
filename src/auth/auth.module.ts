import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.enity';
import { AuthController } from './auth.controller';
import { UsersRepository } from './users.repository';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtStrategy } from './jwt.strategy';

@Module({
  imports: [
      PassportModule.register({ defaultStrategy: 'jwt' }),
      JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET', 'superSecretKey123'),
        signOptions: {
          expiresIn: '3h',
        },
      }),
    }), 
  TypeOrmModule.forFeature([User])],

  
  controllers: [AuthController],
  providers: [AuthService,UsersRepository,JwtStrategy],
  exports:[JwtStrategy,PassportModule]
})
export class AuthsModule {}
