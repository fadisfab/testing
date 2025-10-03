import { RoleEnum } from "@common/enums/role.enum";
import {
  ResponseInterface,
  ResponsePaginationInterface,
} from "@common/interfaces/response.interface";
import { Account } from "@entities/accounts.entity";
import { HttpStatus, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { use } from "passport";
import { Brackets, DataSource, Repository } from "typeorm";
import { CreateAccountDto, UpdateAccountDto, UpdateAccountPasswordDto } from "../dto/user-management.dto";
import { Owner } from "@entities/owners.entity";
import { splitFullName } from "@common/helper/string-convertion.helper";
import { OwnerVenueDetail } from "@entities/owner-venue-details.entity";
import { AccountOwnerDetail } from "@entities/account-owner-details.entity";
import { Venue } from "@entities/venues.entity";

@Injectable()
export class UserManagementService {
  constructor(
    @InjectRepository(Account)
    private readonly accountRepository: Repository<Account>,
    @InjectRepository(AccountOwnerDetail)
    private readonly accountOwnerDetailRepository: Repository<AccountOwnerDetail>,
    @InjectRepository(OwnerVenueDetail)
    private readonly ownerVenueDetailRepository: Repository<OwnerVenueDetail>,
    @InjectRepository(Venue)
    private readonly venueRepository: Repository<Venue>,
    private readonly dataSource: DataSource
  ) { }

  async getList(page: number, limit: number, search: string) {
    try {
      search = search?.trim();
      const skip = (page - 1) * limit;

      const query = this.accountRepository
        .createQueryBuilder("account");

      if (search) {
        query.andWhere(
          new Brackets((q) => {
            q.orWhere("account.username LIKE :search", {
              search: `%${search}%`,
            })
            .orWhere('account.email LIKE :search', {
              search: `%${search}%`,
            });
          })
        );
      }

      query.orderBy("account.id", "DESC");

      const [row, count] = await query.skip(skip).take(limit).getManyAndCount();
      const totalPages = Math.ceil(count / limit);

      const responseData: ResponsePaginationInterface = {
        statusCode: HttpStatus.OK,
        message: "Sukses get data",
        data: row,
        count,
        currentPage: Number(page),
        totalPages,
      };

      return responseData;
    } catch (error) {
      throw error;
    }
  }

  async getDetail(accountUuid: string) {
    try {
      const getDetail = await this.accountRepository
        .createQueryBuilder("account")
        .where("account.uuid = :accountUuid", { accountUuid })
        .getOne();

      if (!getDetail) {
        throw new NotFoundException({
          statusCode: HttpStatus.NOT_FOUND,
          message: "Data tidak ditemukan",
          error: "Not Found",
        } as ResponseInterface);
      }

      const responseData: ResponseInterface = {
        statusCode: HttpStatus.OK,
        message: "Sukses get data",
        data: getDetail,
      };

      return responseData;
    } catch (error) {
      switch (error.name) {
        case "EntityNotFoundError":
          throw new NotFoundException({
            statusCode: HttpStatus.NOT_FOUND,
            message: "Data tidak ditemukan",
            error: "Not Found",
          } as ResponseInterface);
        default:
          throw error;
      }
    }
  }

  async createAccount(
    createAccountDto: CreateAccountDto,
  ): Promise<ResponseInterface> {
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    const { role, venueId, fullName, gender, phoneNumber, address } = createAccountDto

    try {
      await this.dataSource.transaction(async manager => {
        const createdAccount = await manager.save(createAccountDto.intoAccount());
  
        if (role == RoleEnum.OWNER) {
          const getVenue = await this.venueRepository.findOne({
            where: {
              uuid: venueId
            }
          })
  
          if (!getVenue) {
            throw new NotFoundException({
              statusCode: HttpStatus.NOT_FOUND,
              message: "Data venue tidak ditemukan",
              error: "Not Found",
            } as ResponseInterface);
          }
  
          const owner = new Owner();
  
          owner.firstName = splitFullName(fullName).firstname;
          owner.lastName = splitFullName(fullName).lastname;
          owner.gender = gender;
          owner.phoneNumber = phoneNumber;
          owner.address = address;

          const createdOwner = await manager.save(owner);

          const accountOwnerDetail = new AccountOwnerDetail();

          accountOwnerDetail.accountId = createdAccount.id;
          accountOwnerDetail.ownerId = createdOwner.id;

          await manager.save(accountOwnerDetail);

          const ownerVenueDetail = new OwnerVenueDetail();

          ownerVenueDetail.ownerId = createdOwner.id;
          ownerVenueDetail.venueId = getVenue.id;

          await manager.save(ownerVenueDetail);
        }
      })

      await queryRunner.commitTransaction();

      const responseData: ResponseInterface = {
        statusCode: HttpStatus.CREATED,
        message: "Berhasil menambahkan account",
      };

      return responseData;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async updateAccount(
    updateAccountDto: UpdateAccountDto,
    accountUuid: string,
  ): Promise<ResponseInterface> {
    const { email, role, status, username, venueId, password } = updateAccountDto

    try {
      await this.accountRepository.update(
        {
          uuid: accountUuid
        },
        {
          email,
          role,
          activeStatus: status,
          username,
          password,
        }
      );

      if (venueId) {
        const getAccount = await this.accountRepository.findOne({
          where: {
            uuid: accountUuid
          }
        })

        const getAccountOwnerDetail = await this.accountOwnerDetailRepository.findOne({
          where: {
            accountId: getAccount.id
          }
        })

        await this.ownerVenueDetailRepository.update(
          {
            ownerId: getAccountOwnerDetail.ownerId
          },
          {
            venueId
          }
        )
      }
    } catch (error) {
      throw error;
    }

    return {
      statusCode: HttpStatus.CREATED,
      message: "Data berhasil diubah",
    };
  }

  async updateAccountPassword(
    updateAccountPasswordDto: UpdateAccountPasswordDto,
    accountUuid: string,
  ): Promise<ResponseInterface> {
    const { password } = updateAccountPasswordDto

    try {
      await this.accountRepository.update(
        {
          uuid: accountUuid
        },
        {
          password,
        }
      );
    } catch (error) {
      throw error;
    }

    return {
      statusCode: HttpStatus.CREATED,
      message: "Password berhasil diubah",
    };
  }

  async deleteAccount(userId: string): Promise<ResponseInterface> {
    try {
      const getAccount = await this.accountRepository.findOne({
        where: {
          uuid: userId
        }
      });

      if (!getAccount) {
        throw new NotFoundException({
          statusCode: HttpStatus.NOT_FOUND,
          message: "Data tidak ditemukan",
          error: "Not Found",
        } as ResponseInterface);
      }

      const getAccountOwnerDetail = await this.accountOwnerDetailRepository.findOne({
        where: {
          accountId: getAccount.id
        }
      });

      if (!getAccountOwnerDetail) {
        throw new NotFoundException({
          statusCode: HttpStatus.NOT_FOUND,
          message: "Data tidak ditemukan",
          error: "Not Found",
        } as ResponseInterface);
      }

      await this.ownerVenueDetailRepository.softDelete({ ownerId: getAccountOwnerDetail.ownerId })
      await this.accountOwnerDetailRepository.softDelete({ accountId: getAccount.id });
      await this.accountRepository.softDelete({ uuid: userId });
    } catch (error) {
      throw error;
    }

    return {
      statusCode: HttpStatus.CREATED,
      message: "Data berhasil dihapus",
    };
  }
}
