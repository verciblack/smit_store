import { Controller, Get, Post, Body, Patch, Param, Delete, Put, UseGuards } from '@nestjs/common';
import { ChecksService } from './checks.service';

import { CreateCheckDto } from './dto/create-check.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('checks')
@UseGuards(AuthGuard())
export class ChecksController {
  constructor(private readonly checksService: ChecksService) {}

  @Post()
  createCheck(@Body() createCheckDto: CreateCheckDto){
    return this.checksService.createCheck(createCheckDto);
  }

  @Get()
  getAllCheck(){
    return this.checksService.getAllCheck()
  }

  @Get(':id')
  getCheckByIf(@Param('id') id:string){
    return this.checksService.getCheckById(id)
  }


 
  @Put(':id')
  updateCheckPut(@Param('id') id: string, @Body() updateCheckDto: CreateCheckDto) {
    return this.checksService.updateCheck(id, updateCheckDto);
  }

  @Delete(':id')
  removeCheck(@Param('id') id: string) {
    return this.checksService.removeCheck(id);
  }






}

