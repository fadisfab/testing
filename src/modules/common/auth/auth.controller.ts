import {
  Get,
  Put,
  Post,
  Body,
  Request,
  Req,
  HttpCode,
  UseGuards,
  Controller,
  HttpStatus,
  Res,
} from "@nestjs/common";
import { SigninDto, ChangeProfileDto, ChangePasswordDto, SignupDto } from "./dto";
import { AuthService } from "./auth.service";
import { JwtAuthGuard } from "@common/guards/jwt.guard";
import { GoogleOauthGuard } from "@common/guards/google-oauth.guard";
import { SignInGoogleDto } from "./dto/signin.dto";

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @HttpCode(HttpStatus.OK)
  @Post("sign-in")
  signIn(@Body() signInDto: SigninDto) {
    return this.authService.signIn(signInDto);
  }

  @Post("sign-up")
  signUp(@Body() signupDto: SignupDto) {
    return this.authService.signUp(signupDto);
  }

  @UseGuards(GoogleOauthGuard)
  @Get('google')
  async googleAuth() {}

  @UseGuards(GoogleOauthGuard)
  @Get('google/callback')
  async googleAuthCallback(
    @Req() req: any,
    @Res() res: any,
  )  {
    const signInGoogleDto: SignInGoogleDto = new SignInGoogleDto()
    
    signInGoogleDto.providerId = req.user.provideId;
    signInGoogleDto.email = req.user.email;
    signInGoogleDto.fullName = req.user.name;
    signInGoogleDto.profilePicture = req.user.picture;

    const link = await this.authService.signInByGoogle(signInGoogleDto);

    res.redirect(link)
  }

  @UseGuards(JwtAuthGuard)
  @Get("profile")
  getProfile(@Request() request: any) {
    return this.authService.getProfile(request.user);
  }

  @UseGuards(JwtAuthGuard)
  @Put("profile")
  changeProfile(
    @Request() request: any,
    @Body() changeProfileDto: ChangeProfileDto
  ) {
    return this.authService.changeProfile(request.user, changeProfileDto);
  }

  @UseGuards(JwtAuthGuard)
  @Put("profile/password")
  changePassword(
    @Request() request: any,
    @Body() changePasswordDto: ChangePasswordDto
  ) {
    return this.authService.changePassword(request.user, changePasswordDto);
  }
}
