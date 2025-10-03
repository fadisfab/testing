import { Provinces } from "@entities/provinces.entity";
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UtilsRegionController } from "./controllers/region.controller";
import { UtilsRegionService } from "./services/region.service";
import { Regencies } from "@entities/regencies.entity";
import { Countries } from "@entities/countries.entity";
import { UtilsCountriesController } from "./controllers/countries.controller";
import { UtilsCountriesService } from "./services/countries.service";
import { RegencyController } from "./controllers/regency.controller";
import { RegencyService } from "./services/regency.service";

@Module({
  imports: [TypeOrmModule.forFeature([Provinces, Regencies, Countries])],
  controllers: [UtilsRegionController, UtilsCountriesController, RegencyController,],
  providers: [UtilsRegionService, UtilsCountriesService, RegencyService,],
})
export class UtilsModule {}
