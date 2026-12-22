import { ApiProperty } from '@nestjs/swagger'
import { IsEmail, IsNotEmpty, IsString } from 'class-validator'
export class LoginDto {
  @ApiProperty({ format: 'email' }) @IsEmail() email: string
  @ApiProperty({ format: 'password', writeOnly: true }) @IsString() @IsNotEmpty() password: string
}
