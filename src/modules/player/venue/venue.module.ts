import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Venue } from "@entities/venues.entity";
import { MiddlewareS3Module } from "@modules/middleware/s3/middleware.s3.module";
import { Package } from "@entities/packages.entity";
import { PackagePricingVenue } from "@entities/package-pricing-venues.entity";
import { Court } from "@entities/courts.entity";
import { VenueCourtDetail } from "@entities/venue-court-details.entity";
import { VenueController } from "./venue.controller";
import { VenueService } from "./venue.service";

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Venue,
      Package,
      PackagePricingVenue,
      VenueCourtDetail,
      Court
    ]),
    MiddlewareS3Module,
  ],
  controllers: [VenueController],
  providers: [VenueService],
})
export class VenueModule {}
