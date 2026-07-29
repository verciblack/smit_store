import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Check {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    title: string;

    @Column()
    description: string;

    

 


}