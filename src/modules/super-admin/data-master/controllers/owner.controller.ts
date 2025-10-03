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
import { CreateOwnerDto, UpdateOwnerDto } from "../dto/owner.dto";
import { OwnerService } from "../services/owner.service";

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(
  RoleEnum.SUPER_ADMIN,
)
@Controller("master-data/owner")
export class OwnerController {
  constructor(private readonly service: OwnerService) { }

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
    @Param("id", new ParseUUIDPipe()) venueUuid: string
  ) {
    return this.service.getDetail(venueUuid);
  }

  @Post("create")
  create(
    @Request() request: any,
    @Body() body: CreateOwnerDto,
  ) {
    return this.service.createOwner(body);
  }

  @Put(":id")
  update(
    @Body() body: UpdateOwnerDto,
    @Param("id", new ParseUUIDPipe()) ownerUuid: string
  ) {
    return this.service.updateOwner(body, ownerUuid);
  }

  @Delete(":id")
  delete(
    @Param("id", new ParseUUIDPipe()) ownerUuid: string,
  ) {
    return this.service.deleteOwner(ownerUuid);
  }
}
