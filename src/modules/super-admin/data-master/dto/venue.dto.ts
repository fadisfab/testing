import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
} from "class-validator";

export class CreateVenueDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsOptional()
  description: string;

  @IsString()
  @IsOptional()
  phoneNumber: string;

  @IsNumber()
  @IsNotEmpty()
  regencyId: number;

  @IsString()
  @IsNotEmpty()
  address: string;

  @IsString()
  @IsOptional()
  website: string;

  @IsUUID()
  @IsOptional()
  banner: string;

  @IsUUID()
  @IsOptional()
  cover: string;
}

export class UpdateVenueDto {
  @IsString()
  @IsOptional()
  name: string;

  @IsString()
  @IsOptional()
  description: string;

  @IsString()
  @IsOptional()
  phoneNumber: string;

  @IsNumber()
  @IsOptional()
  regencyId: number;

  @IsString()
  @IsOptional()
  address: string;

  @IsString()
  @IsOptional()
  website: string;

  @IsUUID()
  @IsOptional()
  banner: string;

  @IsUUID()
  @IsOptional()
  cover: string;
}