import {
  SigninDto,
  SignupDto,
  ChangeProfileDto,
  ChangePasswordDto,
} from "./dto";
import * as fs from "fs";
import { JwtService, JwtSignOptions } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
import { hash, compare, genSalt } from "bcrypt";
import { DataSource, Raw, Repository } from "typeorm";
import { Account } from "@entities/accounts.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { RoleEnum } from "@common/enums/role.enum";
import { GenderEnum } from "@common/enums/gender.enum";
import { UserInterface } from "@common/interfaces/user.interface";
import { UnauthorizedException } from "@nestjs/common/exceptions";
import ChangePhotoProfileDto from "./dto/change-photo-profile.dto";
import { ResponseInterface } from "@common/interfaces/response.interface";
import { HttpStatus, Injectable, BadRequestException } from "@nestjs/common";
import { Owner } from "@entities/owners.entity";
import { Token } from "@common/type/token.type";
import { Player } from "@entities/players.entity";
import { splitFullName } from "@common/helper/string-convertion.helper";
import { AccountOwnerDetail } from "@entities/account-owner-details.entity";
import { AccountPlayerDetail } from "@entities/account-player-details.entity";
import { SignInGoogleDto } from "./dto/signin.dto";
import { SignInEnum } from "@common/enums/general.enum";
import { Attachments } from "@entities/attachments.entity";

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Account)
    private readonly accountRepository: Repository<Account>,
    @InjectRepository(AccountOwnerDetail)
    private readonly accountOwnerDetailRepository: Repository<AccountOwnerDetail>,
    @InjectRepository(AccountPlayerDetail)
    private readonly accountPlayerDetailRepository: Repository<AccountPlayerDetail>,
    @InjectRepository(Owner)
    private readonly ownerRepository: Repository<Owner>,
    private readonly jwtService: JwtService,
    private readonly dataSource: DataSource,
    private readonly configService: ConfigService
  ) {}

  async signIn(signInDto: SigninDto) {
    try {
      const account = await this.accountRepository.findOneOrFail({
        select: ["id", "username", "role", "password", "activeStatus", 'firstPassword'],
        where: [
          {
            email: Raw((alias) => `BINARY ${alias} = :username`, {
              username: signInDto.email,
            }),
          },
        ],
      });

      const isMatch = await compare(signInDto.password, account.password);

      if (!isMatch) {
        throw new UnauthorizedException({
          statusCode: HttpStatus.UNAUTHORIZED,
          message: "Username atau kata sandi tidak valid",
        } as ResponseInterface);
      }

      if (!account.activeStatus) {
        throw new UnauthorizedException({
          statusCode: HttpStatus.UNAUTHORIZED,
          message: "Akun Anda dinonaktifkan",
          error: "Unauthorized",
        } as ResponseInterface);
      }

      let user;
      let isFirstLogin: boolean = false;
      switch (account.role) {
        case RoleEnum.OWNER:
          user = await this.ownerRepository.findOne({
            select: ["firstName", "lastName"],
            where: { id: account.id },
          });
          break;
        case RoleEnum.PLAYER:
          user = await this.accountPlayerDetailRepository
          .createQueryBuilder('accountPlayerDetail')
          .innerJoinAndSelect('accountPlayerDetail.account', 'account')
          .innerJoinAndSelect('accountPlayerDetail.player', 'player')
          .where('account.id = :accountId', {
            accountId: account.id
          })
          .getOne();
          
          console.log(account.firstPassword)

          if (account.firstPassword && signInDto.password == account.firstPassword) {
            isFirstLogin = true;
          }

          break;
        default:
          break;
      }

      const userPayload = {
        ...user,
        id: account.id,
        username: account.username,
        role: account.role,
      };

      const token = this.jwtService.sign(userPayload);

      const responseData: ResponseInterface = {
        statusCode: HttpStatus.OK,
        message: "Berhasil masuk",
        data: {
          token,
          role: userPayload.role.toLocaleLowerCase(),
          isFirstLogin
        },
      };

      return responseData;
    } catch (error) {
      switch (error.name) {
        case "EntityNotFoundError":
          throw new UnauthorizedException({
            statusCode: HttpStatus.UNAUTHORIZED,
            message: "Username atau kata sandi tidak valid",
            error: "Unauthorized",
          } as ResponseInterface);
        default:
          throw error;
      }
    }
  }

  async signUp(signUpDto: SignupDto) {
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      await this.dataSource.transaction(async (manager) => {
        const account = new Account();
        account.email = signUpDto.email;
        account.role = RoleEnum.PLAYER;
        account.password = signUpDto.password;
        const createdAccount = await manager.save(account);

        const player = new Player();
        player.id = createdAccount.id;
        player.firstName = splitFullName(signUpDto.fullName).firstname;
        player.lastName = splitFullName(signUpDto.fullName).lastname;
        const createdPlayer = await manager.save(player);

        const accountPlayerDetail = new AccountPlayerDetail();
        accountPlayerDetail.accountId = createdAccount.id;
        accountPlayerDetail.playerId = createdPlayer.id;

        await manager.save(accountPlayerDetail)
      });

      await queryRunner.commitTransaction();

      const responseData: ResponseInterface = {
        statusCode: HttpStatus.CREATED,
        message: "Berhasil daftar",
      };

      return responseData;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      if (error.code === "ER_DUP_ENTRY") {
        throw new BadRequestException({
          statusCode: HttpStatus.BAD_REQUEST,
          message: "Email sudah ada",
          error: "Bad Request",
        } as ResponseInterface);
      }

      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async signInByGoogle(signInGoogleDto: SignInGoogleDto) {
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      const account = await this.accountRepository.findOne({
        select: ["id", "username", "role", "password", "activeStatus"],
        where: {
          email: Raw((alias) => `BINARY ${alias} = :username`, {
            username: signInGoogleDto.email,
          }),
        },
      });

      if (!account) {
        const { email, fullName, profilePicture, provider, providerId } = signInGoogleDto

        await this.dataSource.transaction(async (manager) => {
          const account = new Account();
          account.email = email;
          account.role = RoleEnum.PLAYER;
          account.signupBy = SignInEnum.GMAIL;
          const createdAccount = await manager.save(account);
  
          const player = new Player();
          player.id = createdAccount.id;
          player.firstName = splitFullName(fullName).firstname;
          player.lastName = splitFullName(fullName).lastname ? splitFullName(fullName).lastname : null;
          player.profilePicture = profilePicture;
          const createdPlayer = await manager.save(player);
  
          const accountPlayerDetail = new AccountPlayerDetail();
          accountPlayerDetail.accountId = createdAccount.id;
          accountPlayerDetail.playerId = createdPlayer.id;
  
          await manager.save(accountPlayerDetail)
        });
      }

      await queryRunner.commitTransaction();

      return this.configService.get<string>('GOOGLE_AFTER_CALLBACK_URL');

      // const responseData: ResponseInterface = {
      //   statusCode: HttpStatus.CREATED,
      //   message: "Berhasil daftar",
      // };

      // return responseData;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      if (error.code === "ER_DUP_ENTRY") {
        throw new BadRequestException({
          statusCode: HttpStatus.BAD_REQUEST,
          message: "Email sudah ada",
          error: "Bad Request",
        } as ResponseInterface);
      }

      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async getProfile(user: UserInterface) {
    try {
      delete user.iat;
      delete user.exp;

      const account = await this.accountRepository.findOne({
        select: ["email"],
        where: { id: user.id },
      });

      let profile: Record<string, any> = {
        ...user,
        ...account,
        role: user.role.toLocaleLowerCase(),
      };
      switch (user.role) {
        case RoleEnum.OWNER:
          const accountOwnerDetail =
            await this.accountOwnerDetailRepository
              .createQueryBuilder("accountOwnerDetail")
              .where("accountOwnerDetail.accountId = :accountId", {
                accountId: user.id,
              })
              .getOne();
          profile = {
            ...profile,
            id: undefined,
            owner: `${accountOwnerDetail?.owner?.firstName} ${accountOwnerDetail?.owner?.lastName}`,
          };
          break;
        case RoleEnum.PLAYER:
          const accountPlayerDetail =
            await this.accountPlayerDetailRepository
              .createQueryBuilder("accountPlayerDetail")
              .where("accountPlayerDetail.accountId = :accountId", {
                accountId: user.id,
              })
              .getOne();
          profile = {
            ...profile,
            id: undefined,
            player: `${accountPlayerDetail?.player?.firstName} ${accountPlayerDetail?.player?.lastName}`,
          };
          break;
        default:
          profile = {
            name: user.username,
          };
          break;
      }

      const responseData: ResponseInterface = {
        statusCode: HttpStatus.OK,
        message: "Sukses get data",
        data: profile,
      };

      return responseData;
    } catch (error) {
      throw error;
    }
  }

  async changeProfile(user: UserInterface, changeProfileDto: ChangeProfileDto) {
    try {
      const updateAccount = this.accountRepository.update(
        { id: user.id },
        {
          email: changeProfileDto.email,
        }
      );
      delete changeProfileDto.phone_number;
      delete changeProfileDto.email;
      const updatePatient = this.ownerRepository.update(
        { id: user.id },
        {
          gender: changeProfileDto.gender.toUpperCase(),
          address: changeProfileDto.address,
        }
      );
      await Promise.all([updateAccount, updatePatient]);

      const responseData: ResponseInterface = {
        statusCode: HttpStatus.OK,
        message: "Ubah data profile berhasil",
      };

      return responseData;
    } catch (error) {
      throw error;
    }
  }

  async changePassword(
    user: UserInterface,
    changePasswordDto: ChangePasswordDto
  ) {
    try {
      if (
        changePasswordDto.new_password !== changePasswordDto.confirm_password
      ) {
        throw new BadRequestException({
          statusCode: HttpStatus.BAD_REQUEST,
          message: "Konfirmasi kata sandi tidak cocok dengan kata sandi baru",
          error: "Bad Request",
        } as ResponseInterface);
      }

      const account = await this.accountRepository.findOne({
        select: ["password"],
        where: { id: user.id },
      });

      const matchOldPassword = await compare(
        changePasswordDto.old_password,
        account.password
      );
      if (!matchOldPassword) {
        throw new BadRequestException({
          statusCode: HttpStatus.BAD_REQUEST,
          message: "Password lama tidak sesuai",
          error: "Bad Request",
        } as ResponseInterface);
      }

      const salt = await genSalt(10);
      const newPassword = await hash(changePasswordDto.new_password, salt);
      await this.accountRepository.update(
        { id: user.id },
        {
          password: newPassword,
        }
      );

      const responseData: ResponseInterface = {
        statusCode: HttpStatus.OK,
        message: "Ubah password berhasil",
      };

      return responseData;
    } catch (error) {
      throw error;
    }
  }

  async generateJwtToken(payload: any, options?: JwtSignOptions) {
    const token = this.jwtService.sign(payload, options);
    return token;
  }

  async verifyJwtToken(token: string): Promise<Token> {
    const payload = this.jwtService.decode(token) as Token;
    return payload;
  }
}
