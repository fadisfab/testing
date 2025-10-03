import { FieldTypeEnum, SportTypeEnum } from "@common/enums/type.enum";
import {
    IsBoolean,
    IsIn,
    IsNotEmpty,
    IsNumber,
    IsOptional,
    IsString,
    IsUUID,
} from "class-validator";

export class CreateCourtDto {
    @IsNumber()
    @IsNotEmpty()
    venueId: number;

    @IsString()
    @IsNotEmpty()
    name: string;

    @IsNumber()
    @IsNotEmpty()
    width: number;

    @IsNumber()
    @IsNotEmpty()
    height: number;

    @IsNotEmpty()
    @IsIn(Object.values(SportTypeEnum).map((obj) => obj.toLowerCase()))
    sportType: SportTypeEnum;

    @IsNotEmpty()
    @IsIn(Object.values(FieldTypeEnum).map((obj) => obj.toLowerCase()))
    fieldType: FieldTypeEnum;

    @IsString()
    @IsOptional()
    description: string;

    @IsUUID()
    @IsOptional()
    cover: string;
}

export class UpdateCourtDto {
    @IsNumber()
    @IsOptional()
    venueId: number;
    
    @IsString()
    @IsOptional()
    name: string;

    @IsNumber()
    @IsOptional()
    width: number;

    @IsNumber()
    @IsOptional()
    height: number;

    @IsOptional()
    @IsIn(Object.values(SportTypeEnum).map((obj) => obj.toLowerCase()))
    sportType: SportTypeEnum;

    @IsOptional()
    @IsIn(Object.values(FieldTypeEnum).map((obj) => obj.toLowerCase()))
    fieldType: FieldTypeEnum;

    @IsString()
    @IsOptional()
    description: string;

    @IsUUID()
    @IsOptional()
    cover: string;

    @IsBoolean()
    @IsOptional()
    activeStatus: boolean;
}