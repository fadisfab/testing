import { GenderEnum } from "@common/enums/gender.enum";
import { splitFullName } from "@common/helper/string-convertion.helper";
import { Owner } from "@entities/owners.entity";
import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
} from "class-validator";

export class CreateOwnerDto implements Partial<Owner> {
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @IsEnum(GenderEnum)
  @IsNotEmpty()
  gender: string;

  @IsString()
  @IsNotEmpty()
  phoneNumber: string;

  @IsString()
  @IsNotEmpty()
  address: string;

  intoOwner(): Owner {
    const owner = new Owner();
    owner.firstName = splitFullName(this.fullName).firstname;
    owner.lastName = splitFullName(this.fullName).lastname;
    owner.gender = this.gender;
    owner.phoneNumber = this.phoneNumber;
    owner.gender = GenderEnum[this.gender];
    owner.address = this.address;
    return owner;
  }
}

export class UpdateOwnerDto {
  @IsString()
  @IsOptional()
  fullName: string;

  @IsEnum(GenderEnum)
  @IsOptional()
  gender: string;

  @IsString()
  @IsOptional()
  phoneNumber: string;

  @IsString()
  @IsOptional()
  address: string;
}