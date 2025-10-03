import { Transform } from "class-transformer";
import {
    IsNotEmpty,
    IsNumber,
    IsNumberString,
    IsOptional,
    IsString,
    IsUUID,
} from "class-validator";

export class VideoUploaderRequest {
    @IsNotEmpty()
    @IsUUID()
    bookingId: string;

    @IsNotEmpty()
    @IsNumberString()
    courtId: number;

    @IsNotEmpty()
    @IsNumber()
    @Transform(({ value }) => Number(value))
    videoDuration: number;
}