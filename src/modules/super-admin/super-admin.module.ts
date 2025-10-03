import { Module } from "@nestjs/common";
import { DataMasterModule } from "./data-master/data-master.module";
import { DashboardModule } from './dashboard/dashboard.module';
import { AccountModule } from './account/account.module';

@Module({
  imports: [
    DataMasterModule,
    DashboardModule,
    AccountModule,
  ],
})
export class SuperAdminModule {}
