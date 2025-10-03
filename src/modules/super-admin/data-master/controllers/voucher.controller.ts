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
import { CreateVoucherDto, UpdateVoucherDto } from "../dto/voucher.dto";
import { VoucherService } from "../services/voucher.service";

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(
  RoleEnum.SUPER_ADMIN,
)
@Controller("master-data/voucher")
export class VoucherController {
    constructor(private readonly service: VoucherService) {}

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
    @Param("id", new ParseUUIDPipe()) voucherUuid: string
  ) {
    return this.service.getDetail(voucherUuid);
  }

  @Post("create")
  createVoucher(
    @Request() request: any,
    @Body() body: CreateVoucherDto,
  ) {
    return this.service.createVoucher(body);
  }

  @Put(":id")
  update(
    @Request() request: any,
    @Body() body: UpdateVoucherDto,
    @Param("id", new ParseUUIDPipe()) voucherUuid: string
  ) {
    return this.service.updateVoucher(body, voucherUuid);
  }

  @Delete(":id")
  delete(
    @Request() request: any,
    @Param("id", new ParseUUIDPipe()) voucherUuid: string,
  ) {
    return this.service.deleteVoucher(voucherUuid);
  }
}
