import { IsNotEmpty } from "class-validator";
export class  CreateCheckDto{
    @IsNotEmpty()
    title:string
    @IsNotEmpty()
    description:string
    
}

