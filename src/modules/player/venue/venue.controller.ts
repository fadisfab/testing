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
import { VenueService } from "./venue.service";
import { GetVenueDto } from "./dto/venue.dto";

// @UseGuards(JwtAuthGuard, RolesGuard)
// @Roles(
//   RoleEnum.PLAYER,
// )
@Controller("venue")
export class VenueController {
  constructor(private readonly service: VenueService) { }

  @Get("")
  getList(
    @Query() getVenueDto : GetVenueDto,
  ) {
    return this.service.getList(getVenueDto);
  }

  @Get(":id")
  getDetail(
    @Param("id", new ParseUUIDPipe()) venueUuid: string
  ) {
    return this.service.getDetail(venueUuid);
  }
}
