import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsString } from "class-validator";

export default class SigninDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  email: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  password: string;
}

export class SignInGoogleDto {
  @IsString()
  @IsNotEmpty()
  provider: string = 'google';

  @IsString()
  @IsNotEmpty()
  providerId: string;

  @IsNotEmpty()
  @IsEmail()
  @IsString()
  email: string;
  
  @IsNotEmpty()
  @IsString()
  fullName: string;

  @IsNotEmpty()
  @IsString()
  profilePicture: string;
}