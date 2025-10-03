import { JwtAuthGuard } from "@common/guards/jwt.guard";
import {
  Controller,
  Get,
  UseGuards,
} from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { RegencyService } from "../services/regency.service";

@ApiTags("Utils|Regencies")
@Controller("regency")
export class RegencyController {
  constructor(private readonly regencyService: RegencyService) {}

  @Get()
  getRegencies() {
    return this.regencyService.getRegencies();
  }
}
