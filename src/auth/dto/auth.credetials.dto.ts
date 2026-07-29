import { IsEmail, IsNotEmpty, IsString, Matches, MinLength } from "class-validator";
export class  AuthCredentialsDto{
    @IsNotEmpty()
    @IsEmail({}, { message: 'Email không hợp lệ' })
    email:string
    
    @IsString()
    @IsNotEmpty()
    @Matches(/(84|0[3|5|7|8|9])+([0-9]{8})\b/, { message: 'Số điện thoại không hợp lệ' })
    phone: string;

    @IsString()
    @MinLength(6, { message: 'Mật khẩu phải có ít nhất 6 ký tự' })
    password:string
    
}
