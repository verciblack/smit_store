import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Check } from './check.enity';

@Injectable()
export class CheckRepository extends Repository<Check> {
    constructor(private dataSource: DataSource) {
        super(Check, dataSource.createEntityManager());
    }
}