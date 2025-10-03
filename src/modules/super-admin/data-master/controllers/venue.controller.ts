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
import { CreateVenueDto, UpdateVenueDto } from "../dto/venue.dto";
import { VenueService } from "../services/venue.service";

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(
  RoleEnum.SUPER_ADMIN,
)
@Controller("master-data/venue")
export class VenueController {
  constructor(private readonly service: VenueService) { }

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
  createVenue(
    @Request() request: any,
    @Body() body: CreateVenueDto,
  ) {
    return this.service.createVenue(body);
  }

  @Put(":id")
  update(
    @Request() request: any,
    @Body() body: UpdateVenueDto,
    @Param("id", new ParseUUIDPipe()) venueUuid: string
  ) {
    return this.service.updateVenue(body, venueUuid);
  }

  @Delete(":id")
  delete(
    @Request() request: any,
    @Param("id", new ParseUUIDPipe()) venueUuid: string,
  ) {
    return this.service.deleteVenue(venueUuid);
  }
}
