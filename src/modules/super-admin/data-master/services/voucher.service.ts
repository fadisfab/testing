import {
    ResponseInterface,
    ResponsePaginationInterface,
} from "@common/interfaces/response.interface";
import { HttpStatus, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { use } from "passport";
import { Brackets, DataSource, Repository } from "typeorm";
import { CreateVoucherDto, UpdateVoucherDto } from "../dto/voucher.dto";
import { Voucher } from "@entities/vouchers.entity";

@Injectable()
export class VoucherService {
    constructor(
        @InjectRepository(Voucher)
        private readonly voucherRepository: Repository<Voucher>,
        private readonly dataSource: DataSource
    ) { }

    async getList(page: number, limit: number, search: string) {
        try {
            search = search?.trim();
            const skip = (page - 1) * limit;

            const query = this.voucherRepository
                .createQueryBuilder("voucher");

            if (search) {
                query.andWhere(
                    new Brackets((q) => {
                        q.orWhere("voucher.name LIKE :search", {
                            search: `%${search}%`,
                        });
                    })
                );
            }

            query.orderBy("voucher.id", "DESC");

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

    async getDetail(voucherUuid: string) {
        try {
            const getDetail = await this.voucherRepository
                .createQueryBuilder("voucher")
                .where("voucher.uuid = :voucherUuid", { voucherUuid })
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

    async createVoucher(
        createVoucherDto: CreateVoucherDto,
    ): Promise<ResponseInterface> {
        const queryRunner = this.dataSource.createQueryRunner();

        await queryRunner.connect();
        await queryRunner.startTransaction();

        try {
            const { name, code, discountPrice, description, discountPercentage, discountPercentagePriceLimit, expiredAt, quota } = createVoucherDto
            let usedQuota = null;
            if (quota) usedQuota = quota;

            await this.voucherRepository.save({
                name,
                code,
                description,
                discountPercentage,
                discountPercentagePriceLimit,
                discountPrice,
                quota,
                usedQuota,
                expiredAt,
            })

            await queryRunner.commitTransaction();

            const responseData: ResponseInterface = {
                statusCode: HttpStatus.CREATED,
                message: "Berhasil menambahkan voucher",
            };

            return responseData;
        } catch (error) {
            await queryRunner.rollbackTransaction();
            throw error;
        } finally {
            await queryRunner.release();
        }
    }

    async updateVoucher(
        updateVoucherDto: UpdateVoucherDto,
        voucherUuid: string,
    ): Promise<ResponseInterface> {
        {
            await this.getDetail(voucherUuid);
        }

        const { name, code, description, discountPercentage, discountPercentagePriceLimit, discountPrice, expiredAt, quota } = updateVoucherDto

        try {
            await this.voucherRepository.update(
                {
                    uuid: voucherUuid
                },
                {
                    name,
                    code,
                    description,
                    discountPercentage,
                    discountPercentagePriceLimit,
                    discountPrice,
                    quota,
                    expiredAt,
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

    async deleteVoucher(voucherUuid: string): Promise<ResponseInterface> {
        {
            await this.getDetail(voucherUuid);
        }

        try {
            const getVoucher = await this.voucherRepository.findOne({
                where: {
                    uuid: voucherUuid
                }
            })

            if (!getVoucher) {
                throw new NotFoundException({
                    statusCode: HttpStatus.NOT_FOUND,
                    message: "Data tidak ditemukan",
                    error: "Not Found",
                } as ResponseInterface);
            }

            await this.voucherRepository.softDelete({ uuid: voucherUuid });
        } catch (error) {
            throw error;
        }

        return {
            statusCode: HttpStatus.CREATED,
            message: "Data berhasil dihapus",
        };
    }
}
