import { SportTypeEnum } from "@common/enums/type.enum";
import {
  IsNotEmpty,
  IsOptional,
  IsUUID,
  IsNumber,
  IsEnum,
} from "class-validator";

export class CreatePackagePricingVenueDto {
  @IsNotEmpty()
  @IsUUID()
  packageId: string;
  
  @IsUUID()
  @IsNotEmpty()
  venueId: string;
  
  @IsNumber()
  @IsNotEmpty()
  price: number;

  @IsNotEmpty()
  @IsEnum(SportTypeEnum)
  sportType: string;
}

export class UpdatePackagePricingVenueDto {
  @IsUUID()
  @IsOptional()
  packageId: string;
  
  @IsUUID()
  @IsOptional()
  venueId: string;
  
  @IsNumber()
  @IsOptional()
  price: number;

  @IsOptional()
  @IsEnum(SportTypeEnum)
  sportType: string;
}