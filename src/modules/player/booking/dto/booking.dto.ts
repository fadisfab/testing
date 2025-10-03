import {
  IsDateString,
  IsEmail,
  IsMilitaryTime,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsUUID,
} from "class-validator";

export class GetListAvailableBookingDto {
  @IsNotEmpty()
  @IsUUID()
  courtId: string;

  @IsNotEmpty()
  @IsDateString()
  bookingDate: string;
}

export class CreateBookingDto {
  @IsUUID()
  @IsNotEmpty()
  venueId: string;

  @IsUUID()
  @IsNotEmpty()
  courtId: string;

  @IsDateString()
  @IsOptional()
  bookingDate: string;

  @IsMilitaryTime()
  @IsNotEmpty()
  bookingTime: string;

  @IsNumber()
  @IsNotEmpty()
  duration: number;

  @IsNumber()
  @IsOptional()
  voucherId: number;

  @IsNumber()
  @IsNotEmpty()
  amount: number;

  @IsEmail()
  @IsOptional()
  email: string;
}