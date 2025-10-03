import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Put,
  Param,
  Request,
  Delete,
  UseGuards,
  Query,
  ParseUUIDPipe,
} from "@nestjs/common";
import { ProfileService } from "./profile.service";
import { RolesGuard } from "@common/guards/roles.guard";
import { JwtAuthGuard } from "@common/guards/jwt.guard";
import { Roles } from "@common/decorators/role.decorator";
import { RoleEnum } from "@common/enums/role.enum";
import { UpdatePasswordDto, UpdateProfileDto } from "./dto/profile.dto";

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(
  RoleEnum.PLAYER,
)
@Controller("profile")
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Get('')
  getDetailAccount(
    @Request() request: any,
  ) {
    const profileId = request.user.player.id;
    return this.profileService.getDetailProfile(profileId);
  }

  @Put('')
  updateProfile(
    @Request() request: any,
    @Body() body: UpdateProfileDto,
  ) {
    const profileId = request.user.player.id;
    return this.profileService.updateProfile(body, profileId);
  }

  @Put('change-password')
  changePassword(
    @Request() request: any,
    @Body() body: UpdatePasswordDto,
  ) {
    const profileId = request.user.player.id;
    return this.profileService.updatePassword(body, profileId);
  }
}
