import {
    IsNotEmpty,
    IsOptional,
    IsString,
  } from "class-validator";
  
  export class UpdatePasswordDto {
    @IsString()
    @IsNotEmpty()
    password: string;
  }
  
  export class UpdateProfileDto {
    @IsString()
    @IsOptional()
    fullName: string;
  }