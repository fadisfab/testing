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
import { VoucherService } from "./voucher.service";

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(
    RoleEnum.PLAYER,
)
@Controller("voucher")
export class VoucherController {
    constructor(private readonly service: VoucherService) { }

  @Get(":code")
  getDetail(
    @Param("code") voucherCode: string
  ) {
    return this.service.getDetail(voucherCode);
  }
}
