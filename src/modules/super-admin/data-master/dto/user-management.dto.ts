import { GenderEnum } from "@common/enums/gender.enum";
import { RoleEnum } from "@common/enums/role.enum";
import { Account } from "@entities/accounts.entity";
import {
  IsBoolean,
  IsEnum,
  IsIn,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  ValidateIf,
} from "class-validator";

export class CreateAccountDto {
  @IsString()
  @IsOptional()
  email: string;

  @IsString()
  @IsOptional()
  username: string;

  @IsString()
  @IsNotEmpty()
  password: string;

  @IsNotEmpty()
  @IsEnum(RoleEnum)
  role: RoleEnum;

  @IsNotEmpty()
  @IsBoolean()
  status: boolean;

  @ValidateIf(o => o.role === RoleEnum.OWNER)
  @IsNotEmpty()
  @IsUUID()
  venueId: string;

  @ValidateIf(o => o.role === RoleEnum.OWNER)
  @IsString()
  @IsNotEmpty()
  fullName: string;
  
  @ValidateIf(o => o.role === RoleEnum.OWNER)
  @IsEnum(GenderEnum)
  @IsNotEmpty()
  gender: string;
  
  @ValidateIf(o => o.role === RoleEnum.OWNER)
  @IsString()
  @IsNotEmpty()
  phoneNumber: string;
  
  @ValidateIf(o => o.role === RoleEnum.OWNER)
  @IsString()
  @IsNotEmpty()
  address: string;

  intoAccount(): Account {
    const account = new Account();
    account.email = this.email;
    account.username = this.username;
    account.password = this.password;
    account.role = this.role;
    account.activeStatus = this.status;
    return account;
  }
}

export class UpdateAccountDto {
  @IsString()
  @IsOptional()
  email: string;

  @IsString()
  @IsOptional()
  username: string;

  @IsString()
  @IsOptional()
  password?: string;

  @IsOptional()
  @IsIn(Object.values(RoleEnum).map((obj) => obj.toLowerCase()))
  role: RoleEnum;

  @IsOptional()
  @IsBoolean()
  status: boolean;

  @ValidateIf(o => o.role === RoleEnum.OWNER)
  @IsOptional()
  @IsNumber()
  venueId: number;
}

export class UpdateAccountPasswordDto {
  @IsString()
  @IsNotEmpty()
  password?: string;
}
