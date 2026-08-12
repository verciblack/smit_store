import { Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { AuthCredentialsDto } from './dto/auth.credetials.dto';
import { SignInDto } from './dto/signin.dto';
import { User } from './user.enity';
import { JwtPayload } from './jwt.strategy';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

export interface SignInResponse {
  user: Omit<User, 'password'>;
  accessToken: string;
  refreshToken: string;
}



@Injectable()
export class AuthService {
  constructor(private usersRepository: UsersRepository,
      private jwtService:JwtService,
    private configService: ConfigService,



  ) {}

  async signUp(authCredentialsDto: AuthCredentialsDto): Promise<void> {
    return this.usersRepository.createUser(authCredentialsDto);
  }


   async signIn(signInDto: SignInDto): Promise<SignInResponse> {
    const user = await this.usersRepository.validateUserPassword(signInDto);
    const payload: JwtPayload = { id: user.id, email: user.email, phone: user.phone };

    const secret = this.configService.get<string>('JWT_SECRET', 'superSecretKey123');
    const refreshSecret = this.configService.get<string>('JWT_REFRESH_SECRET', 'refreshSecretKey123');

    const accessToken = await this.jwtService.signAsync(payload, {
      secret,
      expiresIn: '3h',
    });

    const refreshToken = await this.jwtService.signAsync(payload, {
      secret: refreshSecret,
      expiresIn: '3h',
    });

    return {
      user,
      accessToken,
      refreshToken,
    };
  }



 async getUserById(id: string): Promise<User> {
    return this.usersRepository.findUserById(id);
  }
}













