import {
    ResponseInterface,
    ResponsePaginationInterface,
} from "@common/interfaces/response.interface";
import { HttpStatus, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { use } from "passport";
import { Brackets, DataSource, Repository } from "typeorm";
import { CreateVenueDto, UpdateVenueDto } from "../dto/venue.dto";
import { Venue } from "@entities/venues.entity";
import { VenueCourtDetail } from "@entities/venue-court-details.entity";
import { OwnerVenueDetail } from "@entities/owner-venue-details.entity";
import { Attachments } from "@entities/attachments.entity";

@Injectable()
export class VenueService {
    constructor(
        @InjectRepository(Venue)
        private readonly venueRepository: Repository<Venue>,
        @InjectRepository(OwnerVenueDetail)
        private readonly ownerVenueDetailRepository: Repository<OwnerVenueDetail>,
        @InjectRepository(VenueCourtDetail)
        private readonly venueCourtDetailRepository: Repository<VenueCourtDetail>,
        @InjectRepository(Attachments)
        private readonly attachmentsRepository: Repository<Attachments>,
        private readonly dataSource: DataSource
    ) { }

    async getList(page: number, limit: number, search: string) {
        try {
            search = search?.trim();
            const skip = (page - 1) * limit;

            const query = this.venueRepository
                .createQueryBuilder("venue");

            if (search) {
                query.andWhere(
                    new Brackets((q) => {
                        q.orWhere("venue.name LIKE :search", {
                            search: `%${search}%`,
                        });
                    })
                );
            }

            query.orderBy("venue.id", "DESC");

            const [row, count] = await query.skip(skip).take(limit).getManyAndCount();
            const totalPages = Math.ceil(count / limit);

            const responseData: ResponsePaginationInterface = {
                statusCode: HttpStatus.OK,
                message: "Sukses get data",
                data: row,
                // data: row.map((obj) => ({
                //   id: obj.uuid,
                //   orderCode: obj.orderCode,
                //   fullname: `${obj.medicalCheck.patient.firstName} ${obj.medicalCheck.patient.lastName}`,
                //   orderDate: obj.createdAt,
                //   status: obj.status,
                //   package: obj.medicalCheck.packageMedicalCheck.name,
                //   expiryDate: obj.medicalCheck.medicalCheckResult
                //     ? moment(obj.medicalCheck.medicalCheckResult?.dateOfIssue)
                //         .tz("Asia/Jakarta")
                //         .add(3, "months")
                //         .format("DD-MM-YYYY")
                //     : null,
                //   clinicName: obj.medicalCheck.clinic.name,
                //   clinicAddress: obj.medicalCheck.clinic.address,
                //   clinicProvince: obj.medicalCheck.clinic.province.name,
                //   clinicRegency: obj.medicalCheck.clinic.regency.name,
                // })),
                count,
                currentPage: Number(page),
                totalPages,
            };

            return responseData;
        } catch (error) {
            throw error;
        }
    }

    async getDetail(venueUuid: string) {
        try {
            const getDetail = await this.venueRepository
                .createQueryBuilder("venue")
                .where("venue.uuid = :venueUuid", { venueUuid })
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

    async createVenue(
        createVenueDto: CreateVenueDto,
    ): Promise<ResponseInterface> {
        const queryRunner = this.dataSource.createQueryRunner();

        await queryRunner.connect();
        await queryRunner.startTransaction();

        try {
            const { name, address, description, phoneNumber, banner, cover, regencyId, website } = createVenueDto

            let getBanner = null;
            let getCover = null;

            if (banner) {
                getBanner = await this.attachmentsRepository.findOne({
                    where: {
                        uuid: banner
                    }
                })

                if (!getBanner) {
                    throw new NotFoundException({
                        statusCode: HttpStatus.NOT_FOUND,
                        message: "Data attachment tidak ditemukan",
                        error: "Not Found",
                    } as ResponseInterface);
                }
            }

            if (cover) {
                getCover = await this.attachmentsRepository.findOne({
                    where: {
                        uuid: banner
                    }
                })

                if (!getCover) {
                    throw new NotFoundException({
                        statusCode: HttpStatus.NOT_FOUND,
                        message: "Data attachment tidak ditemukan",
                        error: "Not Found",
                    } as ResponseInterface);
                }
            }

            await this.venueRepository.save({
                name,
                address,
                description,
                phoneNumber,
                bannerId: getBanner ? getBanner.id : getBanner,
                coverId: getCover ? getCover.id : getCover,
                regencyId,
                website
            })

            await queryRunner.commitTransaction();

            const responseData: ResponseInterface = {
                statusCode: HttpStatus.CREATED,
                message: "Berhasil menambahkan venue",
            };

            return responseData;
        } catch (error) {
            await queryRunner.rollbackTransaction();
            throw error;
        } finally {
            await queryRunner.release();
        }
    }

    async updateVenue(
        updateVenueDto: UpdateVenueDto,
        venueUuid: string,
    ): Promise<ResponseInterface> {
        {
            await this.getDetail(venueUuid);
        }

        const { address, banner, cover, description, name, phoneNumber, regencyId, website } = updateVenueDto

        let getBanner = null;
        let getCover = null;

        if (banner) {
            getBanner = await this.attachmentsRepository.findOne({
                where: {
                    uuid: banner
                }
            })

            if (!getBanner) {
                throw new NotFoundException({
                    statusCode: HttpStatus.NOT_FOUND,
                    message: "Data attachment tidak ditemukan",
                    error: "Not Found",
                } as ResponseInterface);
            }
        }

        if (cover) {
            getCover = await this.attachmentsRepository.findOne({
                where: {
                    uuid: banner
                }
            })

            if (!getCover) {
                throw new NotFoundException({
                    statusCode: HttpStatus.NOT_FOUND,
                    message: "Data attachment tidak ditemukan",
                    error: "Not Found",
                } as ResponseInterface);
            }
        }

        try {
            await this.venueRepository.update(
                {
                    uuid: venueUuid
                },
                {
                    name,
                    address,
                    description,
                    phoneNumber,
                    regencyId,
                    bannerId: getBanner ? getBanner.id : getBanner,
                    coverId: getCover ? getCover.id : getCover,
                    website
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

    async deleteVenue(venueUuid: string): Promise<ResponseInterface> {
        {
            await this.getDetail(venueUuid);
        }

        try {
            const getVenue = await this.venueRepository.findOne({
                where: {
                    uuid: venueUuid
                }
            })

            if (!getVenue) {
                throw new NotFoundException({
                    statusCode: HttpStatus.NOT_FOUND,
                    message: "Data tidak ditemukan",
                    error: "Not Found",
                } as ResponseInterface);
            }

            const getVenueCourtDetail = await this.venueCourtDetailRepository.find({
                where: {
                    venueId: getVenue.id
                }
            })

            if (getVenueCourtDetail.length > 0) {
                throw new NotFoundException({
                    statusCode: HttpStatus.NOT_FOUND,
                    message: "Data tidak ditemukan",
                    error: "Not Found",
                } as ResponseInterface);
            }

            await this.venueRepository.softDelete({ uuid: venueUuid });
            await this.ownerVenueDetailRepository.softDelete({ venueId: getVenue.id })
        } catch (error) {
            throw error;
        }

        return {
            statusCode: HttpStatus.CREATED,
            message: "Data berhasil dihapus",
        };
    }
}
