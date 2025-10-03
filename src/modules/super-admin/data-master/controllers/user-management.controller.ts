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
import { UserManagementService } from "../services/user-management.service";
import { CreateAccountDto, UpdateAccountDto, UpdateAccountPasswordDto } from "../dto/user-management.dto";

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(
  RoleEnum.SUPER_ADMIN,
)
@Controller("master-data/user-management")
export class UserManagementController {
  constructor(private readonly service: UserManagementService) {}

  @Get("")
  getOwners(
    @Query("page") page = 1,
    @Query("limit") limit = 10,
    @Query("search") search: string,
  ) {
    return this.service.getList(page, limit, search);
  }

  @Get(":id")
  getDetail(@Param("id", new ParseUUIDPipe()) userId: string) {
    return this.service.getDetail(userId);
  }

  @Post("create")
  create(
    @Body() body: CreateAccountDto,
  ) {
    return this.service.createAccount(body);
  }

  @Put(":id")
  update(
    @Body() body: UpdateAccountDto,
    @Param("id", new ParseUUIDPipe()) userId: string
  ) {
    return this.service.updateAccount(body, userId);
  }

  @Put("password/:id")
  updatePassword(
    @Body() body: UpdateAccountPasswordDto,
    @Param("id", new ParseUUIDPipe()) userId: string
  ) {
    return this.service.updateAccountPassword(body, userId);
  }

  @Delete(":id")
  delete(@Param("id", new ParseUUIDPipe()) userId: string) {
    return this.service.deleteAccount(userId);
  }
}
