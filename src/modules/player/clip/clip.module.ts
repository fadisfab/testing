import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Venue } from "@entities/venues.entity";
import { MiddlewareS3Module } from "@modules/middleware/s3/middleware.s3.module";
import { Package } from "@entities/packages.entity";
import { PackagePricingVenue } from "@entities/package-pricing-venues.entity";
import { Court } from "@entities/courts.entity";
import { ClipController } from "./clip.controller";
import { ClipService } from "./clip.service";
import { Clip } from "@entities/clips.entity";
import { Booking } from "@entities/bookings.entity";
import { BookingClipDetail } from "@entities/booking-clip-details.entity";
import { Order } from "@entities/orders.entity";
import { Player } from "@entities/players.entity";
import { AccountPlayerDetail } from "@entities/account-player-details.entity";

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Clip,
      Booking,
      BookingClipDetail,
      Order,
      Player,
      AccountPlayerDetail,
    ]),
    MiddlewareS3Module,
  ],
  controllers: [ClipController],
  providers: [ClipService],
})
export class ClipModule {}
