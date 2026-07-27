import { Injectable } from '@nestjs/common';
import { CheckRepository } from './dto/checks.repository';
import { CreateCheckDto } from './dto/create-check.dto';
import { ChecksModule } from './checks.module';
import { Check } from './dto/check.enity';
import { title } from 'process';
// import { CreateCheckDto } from './dto/create-check.dto';
// import { UpdateCheckDto } from './dto/update-check.dto';

@Injectable()
export class ChecksService {
  constructor(private checkRepository:CheckRepository ){}






    async createCheck(createCheckDto: CreateCheckDto): Promise<Check> {
        const { title ,description} = createCheckDto;
        const task = this.checkRepository.create({
            title,
            description,
        });
        return this.checkRepository.save(task);
    }


}


