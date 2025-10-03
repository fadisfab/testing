import {
  BadRequestException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Account } from "@entities/accounts.entity";
import { Repository } from "typeorm";
import {
  ResponseInterface
} from "@common/interfaces/response.interface";
import { Player } from "@entities/players.entity";
import { UpdatePasswordDto, UpdateProfileDto } from "./dto/profile.dto";
import { splitFullName } from "@common/helper/string-convertion.helper";
import { AccountPlayerDetail } from "@entities/account-player-details.entity";

@Injectable()
export class ProfileService {
  constructor(
    @InjectRepository(Account)
    private readonly accountRespository: Repository<Account>,
    @InjectRepository(AccountPlayerDetail)
    private readonly accountPlayerDetailRespository: Repository<AccountPlayerDetail>,
    @InjectRepository(Player)
    private readonly playerRespository: Repository<Player>,
  ) { }

  async getDetailProfile(profileId: number): Promise<ResponseInterface> {
    try {
      console.log(`profile id : ${profileId}`)

      const accountPlayerDetail = await this.accountPlayerDetailRespository
        .createQueryBuilder('accountPlayerDetail')
        .innerJoinAndSelect('accountPlayerDetail.player', 'player')
        .innerJoinAndSelect('accountPlayerDetail.account', 'account')
        .where('player.id = :profileId', { profileId })
        .getOne();

      if (!accountPlayerDetail) {
        throw new NotFoundException({
          statusCode: HttpStatus.NOT_FOUND,
          message: "Akun tidak ditemukan",
          error: "Not Found",
        } as ResponseInterface);
      }

      return {
        statusCode: HttpStatus.OK,
        message: "Berhasil mengembalikan detail akun",
        data: {
          uuid: accountPlayerDetail.player?.uuid,
          fullName: `${accountPlayerDetail.player?.firstName} ${accountPlayerDetail.player?.lastName}`,
          gender: accountPlayerDetail.player?.gender,
          phoneNumber: accountPlayerDetail.player?.phoneNumber,
          address: accountPlayerDetail.player?.address,
          email: accountPlayerDetail.account?.email,
          profilePicture: accountPlayerDetail.player?.profilePicture
        },
      };
    } catch (error) {
      throw error;
    }
  }

  async updateProfile(updateProfileDto: UpdateProfileDto, profileId: number) {    
    try {
      const profile = await this.playerRespository
        .createQueryBuilder('player')
        .innerJoin('player.accountPlayerDetail', 'accountPlayerDetail')
        .innerJoin('accountPlayerDetail.account', 'account')
        .where('player.id = :profileId', { profileId })
        .getOne();

      const { fullName } = updateProfileDto

      await this.playerRespository.update(
        { uuid: profile.accountPlayerDetail?.account?.uuid },
        {
          firstName: splitFullName(fullName).firstname,
          lastName: splitFullName(fullName).lastname,
        }
      );

    } catch (error) {
      switch (error.errno) {
        case 1062:
          throw new BadRequestException({
            statusCode: HttpStatus.BAD_REQUEST,
            message: "Email atau nama pengguna sudah terdaftar",
            error: "Bad Request",
          } as ResponseInterface);
        default:
          throw error;
      }
    }
    return {
      statusCode: HttpStatus.OK,
      message: "Update akun berhasil",
    };
  }

  async updatePassword(updatePasswordDto: UpdatePasswordDto, profileId: number) {    
    try {
      const profile = await this.playerRespository
        .createQueryBuilder('player')
        .innerJoin('player.accountPlayerDetail', 'accountPlayerDetail')
        .innerJoin('accountPlayerDetail.account', 'account')
        .where('player.id = :profileId', { profileId })
        .getOne();

      const { password } = updatePasswordDto

      await this.accountRespository.update(
        { uuid: profile.accountPlayerDetail?.account?.uuid },
        {
          password,
        }
      );
    } catch (error) {
      switch (error.errno) {
        case 1062:
          throw new BadRequestException({
            statusCode: HttpStatus.BAD_REQUEST,
            message: "Email atau nama pengguna sudah terdaftar",
            error: "Bad Request",
          } as ResponseInterface);
        default:
          throw error;
      }
    }
    return {
      statusCode: HttpStatus.OK,
      message: "Update akun berhasil",
    };
  }
}
