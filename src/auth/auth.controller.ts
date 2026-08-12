import { Controller, Get, Post, Body, Patch, Param, Delete, Put } from '@nestjs/common';

import { AuthService, SignInResponse } from './auth.service';
import { AuthCredentialsDto } from './dto/auth.credetials.dto';
import { SignInDto } from './dto/signin.dto';
import { User } from './user.enity';
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('/signup')
  createCheck(@Body() authcredentailsDto: AuthCredentialsDto){
    return this.authService.signUp(authcredentailsDto);
  }
 @Post('/signin')
  signIn(@Body() signInDto: SignInDto): Promise<SignInResponse> {
    return this.authService.signIn(signInDto);
  }
  
@Get('/:id')
  getUserById(@Param('id') id: string): Promise<User> {
    return this.authService.getUserById(id);
  }


}
