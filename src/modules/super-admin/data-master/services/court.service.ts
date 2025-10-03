import * as QRCode from "qrcode";
import {
    ResponseInterface,
    ResponsePaginationInterface,
} from "@common/interfaces/response.interface";
import { HttpStatus, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Brackets, DataSource, Repository } from "typeorm";
import { CreateCourtDto, UpdateCourtDto } from "../dto/court.dto";
import { Court } from "@entities/courts.entity";
import { VenueCourtDetail } from "@entities/venue-court-details.entity";
import { Venue } from "@entities/venues.entity";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class CourtService {
    constructor(
        @InjectRepository(Court)
        private readonly courtRepository: Repository<Court>,
        @InjectRepository(Venue)
        private readonly venueRepository: Repository<Venue>,
        @InjectRepository(VenueCourtDetail)
        private readonly venueCourtDetailRepository: Repository<VenueCourtDetail>,
        private readonly configService: ConfigService,
        private readonly dataSource: DataSource
    ) { }

    async getList(page: number, limit: number, search: string) {
        try {
            search = search?.trim();
            const skip = (page - 1) * limit;

            const query = this.courtRepository
                .createQueryBuilder("court");

            if (search) {
                query.andWhere(
                    new Brackets((q) => {
                        q.orWhere("court.name LIKE :search", {
                            search: `%${search}%`,
                        });
                    })
                );
            }

            query.orderBy("court.id", "DESC");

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

    async getDetail(courtUuid: string) {
        try {
            const getDetail = await this.courtRepository
                .createQueryBuilder("court")
                .where("court.uuid = :courtUuid", { courtUuid })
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
                data: {
                    ...getDetail,
                    qr_code: await QRCode.toDataURL(
                        `${this.configService.get<string>("QR_URL")}/${getDetail.uuid}`
                    )
                }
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

    async createCourt(
        createCourtDto: CreateCourtDto
    ): Promise<ResponseInterface> {
        const queryRunner = this.dataSource.createQueryRunner();

        await queryRunner.connect();
        await queryRunner.startTransaction();

        try {
            const { name, fieldType, height, sportType, width, description, cover, venueId } = createCourtDto
            
            
            await this.dataSource.transaction(async manager => {
                const court = new Court();

                court.name = name;
                court.fieldType = fieldType;
                court.height = height;
                court.width = width;
                court.sportType = sportType;
                court.description = description;
                court.cover = cover;

                const createdCourt = await manager.save(court);

                let newVenueCourtDetail = new VenueCourtDetail();

                newVenueCourtDetail.venueId = venueId;
                newVenueCourtDetail.courtId = createdCourt.id;

                await manager.save(newVenueCourtDetail);
            })

            await queryRunner.commitTransaction();

            const responseData: ResponseInterface = {
                statusCode: HttpStatus.CREATED,
                message: "Berhasil menambahkan court",
            };

            return responseData;
        } catch (error) {
            await queryRunner.rollbackTransaction();
            throw error;
        } finally {
            await queryRunner.release();
        }
    }

    async updateCourt(
        updateCourtDto: UpdateCourtDto,
        courtUuid: string,
    ): Promise<ResponseInterface> {
        {
            await this.getDetail(courtUuid);
        }

        const { cover, description, fieldType, height, name, sportType, width, activeStatus } = updateCourtDto

        try {
            await this.courtRepository.update(
                {
                    uuid: courtUuid
                },
                {
                    name,
                    description,
                    fieldType,
                    height,
                    sportType,
                    width,
                    cover,
                    activeStatus,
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

    async deleteCourt(courtUuid: string): Promise<ResponseInterface> {
        {
            await this.getDetail(courtUuid);
        }

        try {
            const getCourt = await this.courtRepository.findOne({
                where: {
                    uuid: courtUuid
                }
            })

            if (!getCourt) {
                throw new NotFoundException({
                    statusCode: HttpStatus.NOT_FOUND,
                    message: "Data tidak ditemukan",
                    error: "Not Found",
                } as ResponseInterface);
            }

            await this.courtRepository.softDelete({ uuid: courtUuid });
            await this.venueCourtDetailRepository.softDelete({ courtId: getCourt.id })
        } catch (error) {
            throw error;
        }

        return {
            statusCode: HttpStatus.CREATED,
            message: "Data berhasil dihapus",
        };
    }
}
