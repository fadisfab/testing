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

export class GetDetailVoucherDto {
    @IsString()
    @IsNotEmpty()
    code: string;
}