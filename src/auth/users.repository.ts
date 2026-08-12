import { ConflictException, Injectable, InternalServerErrorException, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { AuthCredentialsDto } from './dto/auth.credetials.dto';
import { User } from './user.enity';
import * as bcrypt from 'bcrypt';
import { SignInDto } from './dto/signin.dto';


@Injectable()
export class UsersRepository extends Repository<User> {
  constructor(private dataSource: DataSource) {
    super(User, dataSource.createEntityManager());
  }


async validateUserPassword(signInDto: SignInDto): Promise<Omit<User, 'password'>> {
    const { account, password } = signInDto;

    const user = await this.findOne({
      where: [{ email: account }, { phone: account }],
    });

    if (user && (await bcrypt.compare(password, user.password))) {
      const { password, ...result } = user;
      return result;
    } else {
      throw new UnauthorizedException('Email, số điện thoại hoặc mật khẩu không chính xác');
    }
  }

  async findUserById(id: string): Promise<User> {
    const user = await this.findOneBy({ id });
    if (!user) {
      throw new NotFoundException(`User với ID "${id}" không tồn tại`);
    }
    return user;
  }


  async createUser(authCredentialsDto: AuthCredentialsDto): Promise<void> {
    const { email, phone, password } = authCredentialsDto;

    const existingEmail = await this.findOneBy({ email });
    if (existingEmail) {
      throw new ConflictException('Email đã tồn tại trong hệ thống');
    }

    const existingPhone = await this.findOneBy({ phone });
    if (existingPhone) {
      throw new ConflictException('Số điện thoại đã tồn tại trong hệ thống');
    }
   
    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = this.create({
      email,
      phone,
      password:hashedPassword,
    });

    try {
      await this.save(user);
    } catch (error: any) {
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
