import { Roles } from "@common/decorators/role.decorator";
import { RoleEnum } from "@common/enums/role.enum";
import { JwtAuthGuard } from "@common/guards/jwt.guard";
import { RolesGuard } from "@common/guards/roles.guard";
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  Query,
  UseGuards,
} from "@nestjs/common";
import { CreateCourtDto, UpdateCourtDto } from "../dto/court.dto";
import { CourtService } from "../services/court.service";

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(
  RoleEnum.SUPER_ADMIN,
)
@Controller("master-data/court")
export class CourtController {
    constructor(private readonly service: CourtService) {}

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
    @Param("id", new ParseUUIDPipe()) courtUuid: string
  ) {
    return this.service.getDetail(courtUuid);
  }

  @Post("create")
  createCourt(
    @Body() body: CreateCourtDto,
  ) {
    return this.service.createCourt(body);
  }

  @Put(":id")
  update(
    @Body() body: UpdateCourtDto,
    @Param("id", new ParseUUIDPipe()) courtUuid: string
  ) {
    return this.service.updateCourt(body, courtUuid);
  }

  @Delete(":id")
  delete(
    @Param("id", new ParseUUIDPipe()) courtUuid: string
  ) {
    return this.service.deleteCourt(courtUuid);
  }
}
