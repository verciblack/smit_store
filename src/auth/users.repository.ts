import { ConflictException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { AuthCredentialsDto } from './dto/auth.credetials.dto';
import { User } from './user.enity';


@Injectable()
export class UsersRepository extends Repository<User> {
  constructor(private dataSource: DataSource) {
    super(User, dataSource.createEntityManager());
  }

  async createUser(authCredentialsDto:AuthCredentialsDto): Promise<void> {
    const { email, phone, password } = authCredentialsDto;

    const user = this.create({
      email,
      phone,
      password,
    });

   try {
  await this.save(user);
} catch (error:any) {
  if (error.code === 'ER_DUP_ENTRY' || error.errno === 1062 || error.code === '23505') {
    const message: string = error.sqlMessage || error.message || '';
    if (message.includes('email')) {
      throw new ConflictException('Email đã tồn tại trong hệ thống');
    }
    if (message.includes('phone')) {
      throw new ConflictException('Số điện thoại đã tồn tại trong hệ thống');
    }
    throw new ConflictException('Email hoặc số điện thoại đã tồn tại trong hệ thống');
  } else {
    throw new InternalServerErrorException('Lỗi hệ thống khi tạo người dùng');
  }
}

  }
}
