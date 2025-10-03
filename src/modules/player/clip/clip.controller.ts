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
import { ClipService } from "./clip.service";
import { GetClipDto, GetMyClipDto } from "./dto/clip.dto";

@Controller("clip")
export class ClipController {
  constructor(private readonly service: ClipService) { }

  @Get("")
  getListClip(
    @Request() request: any,
    @Query() getClipDto: GetClipDto
  ) {
    return this.service.getList(getClipDto);
  }

  @Get(":id")
  getDetailClip(
    @Param("id", new ParseUUIDPipe()) clipUuid: string
  ) {
    return this.service.getDetailClip(clipUuid);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(
    RoleEnum.PLAYER,
  )
  @Get("my-clip")
  getListMyClip(
    @Request() request: any,
    @Query() getMyClipDto: GetMyClipDto
  ) {
    getMyClipDto.playerId = request.user.playerId;
    // return getMyClipDto.playerId;
    return this.service.getListMyClip(getMyClipDto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(
    RoleEnum.PLAYER,
  )
  @Get("my-clip/detail/:id")
  getDetailMyClip(
    @Param("id", new ParseUUIDPipe()) clipUuid: string
  ) {
    return this.service.getDetailMyClip(clipUuid);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(
    RoleEnum.PLAYER,
  )
  @Get("booking/:bookingid")
  getDetailByBooking(
    @Param("id", new ParseUUIDPipe()) bookingid: string
  ) {
    return this.service.getDetailByBooking(bookingid);
  }
}
