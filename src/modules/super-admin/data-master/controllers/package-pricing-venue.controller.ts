import { Roles } from "@common/decorators/role.decorator";
import { RoleEnum } from "@common/enums/role.enum";
import { JwtAuthGuard } from "@common/guards/jwt.guard";
import { RolesGuard } from "@common/guards/roles.guard";
import {
  Body,
  Controller,
  Request,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  Query,
  UseGuards,
} from "@nestjs/common";
import { CreatePackagePricingVenueDto, UpdatePackagePricingVenueDto } from "../dto/package-pricing-venue.dto";
import { PackagePricingVenueService } from "../services/package-pricing-venue.service";

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(
  RoleEnum.SUPER_ADMIN,
)
@Controller("master-data/package-pricing-venue")
export class PackagePricingVenueController {
    constructor(private readonly service: PackagePricingVenueService) {}

  @Get("")
  getList(
    @Query("page") page = 1,
    @Query("limit") limit = 10,
    @Query("search") search: string,
  ) {
    return this.service.getList(page, limit, search);
  }

  @Get(":id")
  getDetail(
    @Param("id") packagePricingVenueId: number
  ) {
    return this.service.getDetail(packagePricingVenueId);
  }

  @Post("create")
  create(
    @Request() request: any,
    @Body() body: CreatePackagePricingVenueDto,
  ) {
    return this.service.createPackageVenuePricing(body);
  }

  @Put(":id")
  update(
    @Request() request: any,
    @Body() body: UpdatePackagePricingVenueDto,
    @Param("id") packagePricingVenueId: number
  ) {
    return this.service.updatePackagePricingVenue(body, packagePricingVenueId);
  }

  @Delete(":id")
  delete(
    @Request() request: any,
    @Param("id") packagePricingVenueId: number,
  ) {
    return this.service.deletePackagePricingVenue(packagePricingVenueId);
  }
}
