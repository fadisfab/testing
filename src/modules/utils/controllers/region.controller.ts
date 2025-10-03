import { JwtAuthGuard } from "@common/guards/jwt.guard";
import { RolesGuard } from "@common/guards/roles.guard";
import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  ParseUUIDPipe,
  UseGuards,
} from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { UtilsRegionService } from "../services/region.service";
import { RoleEnum } from "@common/enums/role.enum";
import { Roles } from "@common/decorators/role.decorator";

@ApiBearerAuth("JwtAuth")
@ApiTags("Utils|Region")
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller("region")
export class UtilsRegionController {
  constructor(private readonly regionService: UtilsRegionService) {}

  @Roles(
    RoleEnum.SUPER_ADMIN,
    RoleEnum.OWNER,
  )
  @Get("province")
  getProvince() {
    return this.regionService.getProvince();
  }

  @Roles(
    RoleEnum.SUPER_ADMIN,
    RoleEnum.OWNER,
  )
  @Get(":provinceId/regency")
  getRegency(@Param("provinceId", new ParseIntPipe()) provinceId: number) {
    return this.regionService.getRegency(provinceId);
  }
}
