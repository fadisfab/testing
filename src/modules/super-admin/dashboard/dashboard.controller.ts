import { Controller, Get, Query, UseGuards } from "@nestjs/common";
import { DashboardService } from "./dashboard.service";
import { JwtAuthGuard } from "@common/guards/jwt.guard";
import { RolesGuard } from "@common/guards/roles.guard";
import { Roles } from "@common/decorators/role.decorator";
import { RoleEnum } from "@common/enums/role.enum";
import { GetDashboardDataDto } from "./dto/get-dashboard-data.dto";

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(
  RoleEnum.SUPER_ADMIN,
)
@Controller("/super-admin/dashboard")
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  // @Get("general")
  // async getGeneralDashboardData(
  //   @Query() getDashboardDataDto: GetDashboardDataDto
  // ) {
  //   return this.dashboardService.getGeneralDashboardData(getDashboardDataDto);
  // }

  // @Get("recap-certificate-progress")
  // async getRecapCertificateProgress(@Query() getDashboardDataDto: GetDashboardDataDto) {
  //   return this.dashboardService.getRecapCertificateProgress(getDashboardDataDto);
  // }

  // @Get("visualize-certificate-progress")
  // async visualizeCertificateProgress(@Query() getDashboardDataDto: GetDashboardDataDto) {
  //   return this.dashboardService.visualizeCertificateProgress(getDashboardDataDto);
  // }
}
