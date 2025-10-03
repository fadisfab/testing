import {
    ResponseInterface,
    ResponsePaginationInterface,
} from "@common/interfaces/response.interface";
import { HttpStatus, Injectable, InternalServerErrorException, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { use } from "passport";
import { Brackets, DataSource, Repository } from "typeorm";
import { Voucher } from "@entities/vouchers.entity";
import * as moment from 'moment';

@Injectable()
export class VoucherService {
    constructor(
        @InjectRepository(Voucher)
        private readonly voucherRepository: Repository<Voucher>,
        private readonly dataSource: DataSource
    ) { }

async getDetail(voucherCode: string) {
    try {
        const now = moment();
        const getDetail = await this.voucherRepository
            .createQueryBuilder("voucher")
            .where("voucher.code = :voucherCode", { voucherCode })
            .getOne();

        if (!getDetail) {
            throw new NotFoundException({
                statusCode: HttpStatus.NOT_FOUND,
                message: "Voucher tidak ditemukan",
                error: "Not Found",
            } as ResponseInterface);
        }

        const validations = [
            {
                condition: getDetail.expiredAt && moment(getDetail.expiredAt).isBefore(now),
                message: "Voucher sudah expired",
                error: "Voucher Expired"
            },
            {
                condition: (getDetail.usedQuota || 0) >= (getDetail.quota || 0),
                message: "Kuota voucher sudah habis",
                error: "Quota Exceeded"
            }
        ];

        const failedValidation = validations.find(validation => validation.condition);
        if (failedValidation) {
            return {
                statusCode: HttpStatus.OK,
                message: failedValidation.message,
                error: failedValidation.error,
            } as ResponseInterface;
        }

        return {
            statusCode: HttpStatus.OK,
            message: "Sukses get data",
            data: getDetail,
        } as ResponseInterface;

    } catch (error) {
        switch (error.name) {
            case "EntityNotFoundError":
                throw new NotFoundException({
                    statusCode: HttpStatus.NOT_FOUND,
                    message: "Data tidak ditemukan",
                    error: "Not Found",
                } as ResponseInterface);
            default:
                console.error('Error in getDetail:', error);
                throw new InternalServerErrorException({
                    statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
                    message: "Terjadi kesalahan internal server",
                    error: "Internal Server Error",
                } as ResponseInterface);
        }
    }
}
}
