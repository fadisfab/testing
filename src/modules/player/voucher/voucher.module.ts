import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Venue } from "@entities/venues.entity";
import { MiddlewareS3Module } from "@modules/middleware/s3/middleware.s3.module";
import { Voucher } from "@entities/vouchers.entity";
import { VoucherController } from "./voucher.controller";
import { VoucherService } from "./voucher.service";

@Module({
    imports: [
        TypeOrmModule.forFeature([
            Voucher
        ]),
        MiddlewareS3Module,
    ],
    controllers: [VoucherController],
    providers: [VoucherService],
})

export class VoucherModule {}