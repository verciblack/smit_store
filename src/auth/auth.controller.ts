import { Controller, Get, Post, Body, Patch, Param, Delete, Put } from '@nestjs/common';

import { AuthService } from './auth.service';
import { AuthCredentialsDto } from './dto/auth.credetials.dto';
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('/signup')
  createCheck(@Body() authcredentailsDto: AuthCredentialsDto){
    return this.authService.signUp(authcredentailsDto);
  }

  



}

