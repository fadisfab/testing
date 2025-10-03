import { Transform } from "class-transformer";
import {
  IsDateString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  ValidateIf,
} from "class-validator";
import * as moment from 'moment';

export class CreateVoucherDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsOptional()
  code: string;

  @IsString()
  @IsOptional()
  description: string;

  @IsNumber()
  @IsOptional()
  discountPrice: number;

  @IsNumber()
  @IsOptional()
  discountPercentage: number;

  @IsNumber()
  @IsOptional()
  discountPercentagePriceLimit: number;

  @IsNumber()
  @IsOptional()
  quota: number;

  @IsOptional()
  @Transform(({ value }) => moment(value).toDate())
  expiredAt: Date;
}

export class UpdateVoucherDto {
  @IsString()
  @IsOptional()
  name: string;

  @IsString()
  @IsOptional()
  code: string;

  @IsString()
  @IsOptional()
  description: string;

  @IsNumber()
  @IsOptional()
  discountPrice: number;

  @IsNumber()
  @IsOptional()
  discountPercentage: number;

  @IsNumber()
  @IsOptional()
  discountPercentagePriceLimit: number;

  @IsNumber()
  @IsOptional()
  quota: number;

  @IsOptional()
  @Transform(({ value }) => moment(value).toDate())
  expiredAt: Date;
}