import { Controller, Get, Post, Body, Patch, Param, Delete, Put } from '@nestjs/common';
import { ChecksService } from './checks.service';

import { CreateCheckDto } from './dto/create-check.dto';

@Controller('checks')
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

//   @Get()
//   findAll() {
//     return this.checksService.findAll();
//   }

//   @Get(':id')
//   findOne(@Param('id') id: string) {
//     return this.checksService.findOne(+id);
//   }

//   @Patch(':id')
//   update(@Param('id') id: string, @Body() updateCheckDto: UpdateCheckDto) {
//     return this.checksService.update(+id, updateCheckDto);
//   }

//   @Delete(':id')
//   remove(@Param('id') id: string) {
//     return this.checksService.remove(+id);
//   }
// }
