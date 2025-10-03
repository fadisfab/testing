import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { MiddlewareS3Module } from "@modules/middleware/s3/middleware.s3.module";
import { Court } from "@entities/courts.entity";
import { BookingController } from "./booking.controller";
import { BookingService } from "./booking.service";
import { Booking } from "@entities/bookings.entity";
import { Voucher } from "@entities/vouchers.entity";
import { Account } from "@entities/accounts.entity";
import { AccountPlayerDetail } from "@entities/account-player-details.entity";
import { Player } from "@entities/players.entity";
import { PackagePricingVenue } from "@entities/package-pricing-venues.entity";
import { Venue } from "@entities/venues.entity";

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Venue,
      Court,
      Booking,
      Voucher,
      Account,
      AccountPlayerDetail,
      PackagePricingVenue,
      Player,
    ]),
    MiddlewareS3Module,
  ],
  controllers: [BookingController],
  providers: [BookingService],
})
export class BookingModule {}
