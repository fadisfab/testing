import { JwtModule } from "@nestjs/jwt";
import { Module } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Account } from "@entities/accounts.entity";
import { AuthController } from "./auth.controller";
import { JwtStrategy } from "./stategy/jwt.strategy";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { Owner } from "@entities/owners.entity";
import { Player } from "@entities/players.entity";
import { AccountOwnerDetail } from "@entities/account-owner-details.entity";
import { AccountPlayerDetail } from "@entities/account-player-details.entity";
import { GoogleStrategy } from "./stategy/google.strategy";

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Account,
      AccountOwnerDetail,
      AccountPlayerDetail,
      Owner,
      Player,
    ]),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>("JWT_SECRET_KEY"),
        signOptions: {
          expiresIn: "7d",
          algorithm: "HS256",
        },
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy, GoogleStrategy],
  exports: [AuthService],
})
export class AuthModule {}
