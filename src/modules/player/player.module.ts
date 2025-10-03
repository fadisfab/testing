import { Module } from "@nestjs/common";
import { DashboardModule } from './dashboard/dashboard.module';
import { ProfileModule } from './profile/profile.module';
import { VenueModule } from "./venue/venue.module";
import { BookingModule } from "./booking/booking.module";
import { ClipModule } from "./clip/clip.module";
import { VoucherModule } from "./voucher/voucher.module";

@Module({
  imports: [
    VenueModule,
    DashboardModule,
    ProfileModule,
    BookingModule,
    ClipModule,
    VoucherModule,
  ],
})
export class PlayerModule {}
