import { Injectable, NotFoundException } from '@nestjs/common';
import { CheckRepository } from './dto/checks.repository';
import { Check } from './dto/check.enity';
import { CreateCheckDto } from './dto/create-check.dto';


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

    
   async getAllCheck(): Promise<Check[]> {
        return this.checkRepository.find();
    }
    async getCheckById(id:string): Promise<Check> {
      const found= await this.checkRepository.findOneBy({id})
        if(!found){
          throw new NotFoundException(`Check with ID "${id}" not found`);
        
      }
        return found;
    }

  async updateCheck(id: string, updateCheckDto: CreateCheckDto): Promise<Check> {
        const check = await this.getCheckById(id);
        const { title, description } = updateCheckDto;

        if (title !== undefined) {
            check.title = title;
        }
        if (description !== undefined) {
            check.description = description;
        }

        return this.checkRepository.save(check);
    }

    
    async removeCheck(id: string): Promise<{ message: string }> {
        const result = await this.checkRepository.delete(id);
        if (result.affected === 0) {
            throw new NotFoundException(`Check with ID "${id}" not found`);
        }
        return { message: `Check with ID "${id}" deleted successfully` };
    }



}


