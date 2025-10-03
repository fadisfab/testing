import { Module } from "@nestjs/common";
import { ProfileService } from "./profile.service";
import { ProfileController } from "./profile.controller";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Account } from "@entities/accounts.entity";
import { Player } from "@entities/players.entity";
import { AccountPlayerDetail } from "@entities/account-player-details.entity";

@Module({
  imports: [TypeOrmModule.forFeature([
    Account,
    Player,
    AccountPlayerDetail,
  ])],
  controllers: [ProfileController],
  providers: [ProfileService],
})
export class ProfileModule {}
