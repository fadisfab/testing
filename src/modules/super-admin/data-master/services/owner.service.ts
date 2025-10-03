import {
    ResponseInterface,
    ResponsePaginationInterface,
} from "@common/interfaces/response.interface";
import { HttpStatus, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { use } from "passport";
import { Brackets, DataSource, Repository } from "typeorm";
import { CreateOwnerDto, UpdateOwnerDto } from "../dto/owner.dto";
import { Owner } from "@entities/owners.entity";
import { OwnerVenueDetail } from "@entities/owner-venue-details.entity";
import { splitFullName } from "@common/helper/string-convertion.helper";

@Injectable()
export class OwnerService {
    constructor(
        @InjectRepository(Owner)
        private readonly ownerRepository: Repository<Owner>,
        @InjectRepository(OwnerVenueDetail)
        private readonly ownerVenueDetailRepository: Repository<OwnerVenueDetail>,
        private readonly dataSource: DataSource
    ) { }

    async getList(page: number, limit: number, search: string) {
        try {
            search = search?.trim();
            const skip = (page - 1) * limit;

            const query = this.ownerRepository
                .createQueryBuilder("owner");

            if (search) {
                query.andWhere(
                    new Brackets((q) => {
                        q.orWhere("owner.name LIKE :search", {
                            search: `%${search}%`,
                        });
                    })
                );
            }

            query.orderBy("owner.id", "DESC");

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

    async getDetail(ownerUuid: string) {
        try {
            const getDetail = await this.ownerRepository
                .createQueryBuilder("owner")
                .where("owner.uuid = :ownerUuid", { ownerUuid })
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

    async createOwner(
        createOwnerDto: CreateOwnerDto,
    ): Promise<ResponseInterface> {
        const queryRunner = this.dataSource.createQueryRunner();

        await queryRunner.connect();
        await queryRunner.startTransaction();

        try {
            await this.ownerRepository.save(createOwnerDto.intoOwner());

            await queryRunner.commitTransaction();

            const responseData: ResponseInterface = {
                statusCode: HttpStatus.CREATED,
                message: "Berhasil menambahkan owner",
            };

            return responseData;
        } catch (error) {
            await queryRunner.rollbackTransaction();
            throw error;
        } finally {
            await queryRunner.release();
        }
    }

    async updateOwner(
        updateOwnerDto: UpdateOwnerDto,
        ownerUuid: string,
    ): Promise<ResponseInterface> {
        {
            await this.getDetail(ownerUuid);
        }

        const { fullName, gender, address, phoneNumber } = updateOwnerDto

        try {
            await this.ownerRepository.update(
                {
                    uuid: ownerUuid
                },
                {
                    firstName: splitFullName(fullName).firstname,
                    lastName: splitFullName(fullName).lastname,
                    gender,
                    address,
                    phoneNumber,
                }
            );
        } catch (error) {
            throw error;
        }

        return {
            statusCode: HttpStatus.CREATED,
            message: "Data berhasil diubah",
        };
    }

    async deleteOwner(ownerUuid: string): Promise<ResponseInterface> {
        try {
            const getOwner = await this.ownerRepository.findOne({
                where: {
                    uuid: ownerUuid
                }
            });

            if (!getOwner) {
                throw new NotFoundException({
                    statusCode: HttpStatus.NOT_FOUND,
                    message: "Data tidak ditemukan",
                    error: "Not Found",
                } as ResponseInterface);
            }

            const getVenue = await this.ownerVenueDetailRepository.find({
                where: {
                    ownerId: getOwner.id
                }
            })

            if (getVenue.length > 0) {
                throw new NotFoundException({
                    statusCode: HttpStatus.NOT_FOUND,
                    message: "Data tidak ditemukan",
                    error: "Not Found",
                } as ResponseInterface);
            }

            await this.ownerRepository.softDelete({ uuid: ownerUuid });
        } catch (error) {
            throw error;
        }

        return {
            statusCode: HttpStatus.CREATED,
            message: "Data berhasil dihapus",
        };
    }
}
