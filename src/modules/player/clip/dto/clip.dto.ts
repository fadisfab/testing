import { Transform } from "class-transformer";
import {
  IsNotEmpty,
  IsNumber,
  IsNumberString,
  IsOptional,
  IsString,
  IsUUID,
} from "class-validator";

export class GetClipDto {
  @IsOptional()
  @IsNumber()
  @Transform(({ value }) => Number(value))
  page = 1;

  @IsOptional()
  @IsNumber()
  @Transform(({ value }) => Number(value))
  limit = 10;
}

export class GetMyClipDto {
  @IsOptional()
  @IsNumber()
  @Transform(({ value }) => Number(value))
  page = 1;

  @IsOptional()
  @IsNumber()
  @Transform(({ value }) => Number(value))
  limit = 10;

  @IsNumber()
  @IsNotEmpty()
  @Transform(({ value }) => Number(value))
  playerId: number;
}

export class CreateVenueDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsOptional()
  description: string;

  @IsString()
  @IsNotEmpty()
  phoneNumber: string;

  @IsNumber()
  @IsNotEmpty()
  regencyId: number;

  @IsString()
  @IsNotEmpty()
  address: string;

  @IsUUID()
  @IsNotEmpty()
  banner: string;

  @IsUUID()
  @IsNotEmpty()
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

  @IsUUID()
  @IsOptional()
  banner: string;

  @IsUUID()
  @IsOptional()
  cover: string;
}