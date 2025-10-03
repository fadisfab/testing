import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UserManagementController } from "./controllers/user-management.controller";
import { UserManagementService } from "./services/user-management.service";
import { Attachments } from "@entities/attachments.entity";
import { Account } from '@entities/accounts.entity';
import { MiddlewareS3Module } from "@modules/middleware/s3/middleware.s3.module";
import { VenueController } from "./controllers/venue.controller";
import { CourtController } from "./controllers/court.controller";
import { VenueService } from "./services/venue.service";
import { CourtService } from "./services/court.service";
import { Venue } from "@entities/venues.entity";
import { Court } from "@entities/courts.entity";
import { VenueCourtDetail } from "@entities/venue-court-details.entity";
import { OwnerVenueDetail } from "@entities/owner-venue-details.entity";
import { Owner } from "@entities/owners.entity";
import { OwnerController } from "./controllers/owner.controller";
import { OwnerService } from "./services/owner.service";
import { AccountOwnerDetail } from "@entities/account-owner-details.entity";
import { Package } from "@entities/packages.entity";
import { PackagePricingVenue } from "@entities/package-pricing-venues.entity";
import { PackagePricingVenueController } from "./controllers/package-pricing-venue.controller";
import { PackagePricingVenueService } from "./services/package-pricing-venue.service";
import { Voucher } from "@entities/vouchers.entity";
import { VoucherController } from "./controllers/voucher.controller";
import { VoucherService } from "./services/voucher.service";
import { ClipController } from "./controllers/clip.controller";
import { ClipService } from "./services/clip.service";
import { Clip } from "@entities/clips.entity";
import { BookingClipDetail } from "@entities/booking-clip-details.entity";
import { Booking } from "@entities/bookings.entity";

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Account,
      Attachments,
      Venue,
      Court,
      Package,
      PackagePricingVenue,
      AccountOwnerDetail,
      VenueCourtDetail,
      OwnerVenueDetail,
      Owner,
      Voucher,
      Clip,
      BookingClipDetail,
      Booking,
    ]),
    MiddlewareS3Module,
  ],
  controllers: [
    OwnerController,
    VenueController,
    CourtController,
    UserManagementController,
    PackagePricingVenueController,
    VoucherController,
    ClipController,
  ],
  providers: [
    OwnerService,
    VenueService,
    CourtService,
    UserManagementService,
    PackagePricingVenueService,
    VoucherService,
    ClipService,
  ],
})
export class DataMasterModule {}
