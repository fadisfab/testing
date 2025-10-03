import { Roles } from "@common/decorators/role.decorator";
import { RoleEnum } from "@common/enums/role.enum";
import { JwtAuthGuard } from "@common/guards/jwt.guard";
import { RolesGuard } from "@common/guards/roles.guard";
import {
  Body,
  Controller,
  Request,
  Post,
  UseGuards,
  Get,
  Param,
  Query,
  ParseUUIDPipe,
} from "@nestjs/common";
import { BookingService } from "./booking.service";
import { GetListAvailableBookingDto, CreateBookingDto } from "./dto/booking.dto";

@Controller("booking")
export class BookingController {
  constructor(private readonly service: BookingService) { }

  @Get("check-available")
  checkAvailableBooking(
    @Query() getListAvailableBookingDto : GetListAvailableBookingDto,
  ) {
    return this.service.checkAvailableBooking(getListAvailableBookingDto);
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.PLAYER)
  getList(
    @Request() request: any,
    @Query("page") page = 1,
    @Query("limit") limit = 10,
    @Query("search") search: string,
  ) {
    const playerId = request.user.player.id;
    return this.service.getList(page, limit, search, playerId);
  }

  @Get(":id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.PLAYER)
  getDetail(
    @Param("id", new ParseUUIDPipe()) bookingUuid: string
  ) {
    return this.service.getDetail(bookingUuid);
  }

  @Post("create")
  @UseGuards(JwtAuthGuard, RolesGuard) // Add this line
  @Roles(RoleEnum.PLAYER) // Add this line
  createOrder(
    @Request() request: any,
    @Body() body: CreateBookingDto,
  ) {
    const playerId = request.user.player.id; // This should now work
    return this.service.createBooking(body, playerId);
  }
}