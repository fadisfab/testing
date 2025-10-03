import {
    ResponseInterface,
    ResponsePaginationInterface,
} from "@common/interfaces/response.interface";
import { HttpStatus, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { use } from "passport";
import { Brackets, DataSource, Repository } from "typeorm";
import { Venue } from "@entities/venues.entity";
import { PackagePricingVenue } from "@entities/package-pricing-venues.entity";
import { CreatePackagePricingVenueDto, UpdatePackagePricingVenueDto } from "../dto/package-pricing-venue.dto";
import { Package } from "@entities/packages.entity";

@Injectable()
export class PackagePricingVenueService {
    constructor(
        @InjectRepository(Venue)
        private readonly venueRepository: Repository<Venue>,
        @InjectRepository(Package)
        private readonly packageRepository: Repository<Package>,
        @InjectRepository(PackagePricingVenue)
        private readonly packagePricingVenueRepository: Repository<PackagePricingVenue>,
        private readonly dataSource: DataSource
    ) { }

    async getList(page: number, limit: number, search: string) {
        try {
            search = search?.trim();
            const skip = (page - 1) * limit;

            const query = this.packagePricingVenueRepository
                .createQueryBuilder("packagePricingVenue");

            // if (search) {
            //     query.andWhere(
            //         new Brackets((q) => {
            //             q.orWhere("venue.name LIKE :search", {
            //                 search: `%${search}%`,
            //             });
            //         })
            //     );
            // }

            query.orderBy("packagePricingVenue.id", "DESC");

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

    async getDetail(packagePricingVenueId: number) {
        try {
            const getDetail = await this.packagePricingVenueRepository
                .createQueryBuilder("packagePricingVenue")
                .innerJoinAndSelect('packagePricingVenue.venue', 'venue')
                .innerJoinAndSelect('packagePricingVenue.package', 'package')
                .where("packagePricingVenue.id = :packagePricingVenueId", { packagePricingVenueId })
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

    async createPackageVenuePricing(
        createPackagePricingVenueDto: CreatePackagePricingVenueDto,
    ): Promise<ResponseInterface> {
        const queryRunner = this.dataSource.createQueryRunner();

        await queryRunner.connect();
        await queryRunner.startTransaction();

        try {
            const { packageId, price, venueId, sportType } = createPackagePricingVenueDto

            const getPackage = await this.packageRepository.findOne({
                where: {
                    uuid: packageId
                }
            })

            if (!getPackage) {
                throw new NotFoundException({
                    statusCode: HttpStatus.NOT_FOUND,
                    message: "Data package tidak ditemukan",
                    error: "Not Found",
                } as ResponseInterface);
            }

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

            await this.packagePricingVenueRepository.save({
                venueId: getVenue.id,
                packageId: getPackage.id,
                price,
                sportType,
            })

            await queryRunner.commitTransaction();

            const responseData: ResponseInterface = {
                statusCode: HttpStatus.CREATED,
                message: "Berhasil menambahkan venue pricing",
            };

            return responseData;
        } catch (error) {
            await queryRunner.rollbackTransaction();
            throw error;
        } finally {
            await queryRunner.release();
        }
    }

    async updatePackagePricingVenue(
        updatePackagePricingVenueDto: UpdatePackagePricingVenueDto,
        packagePricingVenueId: number,
    ): Promise<ResponseInterface> {
        {
            await this.getDetail(packagePricingVenueId);
        }

        const { packageId, price, venueId, sportType } = updatePackagePricingVenueDto

        const getPackage = await this.packageRepository.findOne({
            where: {
                uuid: packageId
            }
        })

        if (!getPackage) {
            throw new NotFoundException({
                statusCode: HttpStatus.NOT_FOUND,
                message: "Data package tidak ditemukan",
                error: "Not Found",
            } as ResponseInterface);
        }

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

        try {
            await this.packagePricingVenueRepository.update(
                {
                    id: packagePricingVenueId
                },
                {
                    venueId: getVenue.id,
                    packageId: getPackage.id,
                    price,
                    sportType,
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

    async deletePackagePricingVenue(packagePricingVenueId: number): Promise<ResponseInterface> {
        try {
            const getPackagePricingVenue = await this.packagePricingVenueRepository.findOne({
                where: {
                    id: packagePricingVenueId
                }
            })

            if (!getPackagePricingVenue) {
                throw new NotFoundException({
                    statusCode: HttpStatus.NOT_FOUND,
                    message: "Data tidak ditemukan",
                    error: "Not Found",
                } as ResponseInterface);
            }

            await this.packagePricingVenueRepository.softDelete({ id: packagePricingVenueId });
        } catch (error) {
            throw error;
        }

        return {
            statusCode: HttpStatus.CREATED,
            message: "Data berhasil dihapus",
        };
    }
}
