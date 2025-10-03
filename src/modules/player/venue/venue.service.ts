import {
    ResponseInterface,
    ResponsePaginationInterface,
} from "@common/interfaces/response.interface";
import { HttpStatus, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { use } from "passport";
import { Brackets, DataSource, Repository } from "typeorm";
import { Venue } from "@entities/venues.entity";
import { VenueCourtDetail } from "@entities/venue-court-details.entity";
import { OwnerVenueDetail } from "@entities/owner-venue-details.entity";
import { GetVenueDto } from "./dto/venue.dto";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class VenueService {
    constructor(
        @InjectRepository(Venue)
        private readonly venueRepository: Repository<Venue>,
        @InjectRepository(VenueCourtDetail)
        private readonly venueCourtDetailRepository: Repository<VenueCourtDetail>,
        private readonly dataSource: DataSource,
        private readonly configService: ConfigService,
    ) { }

    async getList(getVenueDto: GetVenueDto) {
        try {
            let { limit, page, search, venueId, regencyId, sportType } = getVenueDto

            search = search?.trim();
            const skip = (page - 1) * limit;

            const query = this.venueRepository
                .createQueryBuilder("venue")
                .innerJoinAndSelect('venue.regency', 'regency')
                .innerJoin('venue.venueCourtDetail', 'venueCourtDetail')
                .innerJoin('venueCourtDetail.court', 'court')
                .leftJoinAndSelect('venue.banner', 'banner')
                .leftJoinAndSelect('venue.cover', 'cover');

            if (search) {
                query.andWhere(
                    new Brackets((q) => {
                        q.orWhere("venue.name LIKE :search", {
                            search: `%${search}%`,
                        });
                    })
                );
            }

            if (venueId) {
                const venueIds = venueId.split(',');

                query.where('venue.id IN (:...venueIds)', {
                    venueIds
                })
            }

            if (regencyId) {
                const regenciesIds = regencyId.split(',').map(obj => Number(obj))

                query.where('venue.regencyId IN (:...regenciesIds)', {
                    regenciesIds
                })
            }

            if (sportType) {
                query.where('court.sportType = :sportType', {
                    sportType
                })
            }

            query.orderBy("venue.id", "DESC");

            const [row, count] = await query.skip(skip).take(limit).getManyAndCount();
            const totalPages = Math.ceil(count / limit);

            const responseData: ResponsePaginationInterface = {
                statusCode: HttpStatus.OK,
                message: "Sukses get data",
                data: row.map(obj => ({
                    id: obj.id,
                    uuid: obj.uuid,
                    name: obj.name,
                    description: obj.description,
                    phoneNumber: obj.phoneNumber,
                    regency: obj.regency,
                    address: obj.address,
                    website: obj.website,
                    banner: obj.banner ? `${this.configService.get<string>('PUBLIC_DIRECTORY_HOST')}/${obj.banner?.path}/${obj.banner?.fileKey}` : null,
                    cover: obj.cover ? `${this.configService.get<string>('PUBLIC_DIRECTORY_HOST')}/${obj.cover?.path}/${obj.cover?.fileKey}` : null
                })),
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
                .leftJoinAndSelect('venue.venueCourtDetail', 'venueCourtDetail')
                .leftJoinAndSelect('venueCourtDetail.court', 'court')
                .leftJoinAndSelect('venue.packagePricingVenue', 'packagePricingVenue')
                .leftJoinAndSelect('packagePricingVenue.package', 'package')
                .leftJoinAndSelect('venue.banner', 'banner')
                .leftJoinAndSelect('venue.cover', 'cover')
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
                data: {
                    id: getDetail.id,
                    uuid: getDetail.uuid,
                    name: getDetail.name,
                    description: getDetail.description,
                    phoneNumber: getDetail.phoneNumber,
                    regency: getDetail.regency,
                    address: getDetail.address,
                    website: getDetail.website,
                    banner: getDetail.banner ? `${this.configService.get<string>('PUBLIC_DIRECTORY_HOST')}/${getDetail.banner?.path}/${getDetail.banner?.fileKey}` : null,
                    cover: getDetail.cover ? `${this.configService.get<string>('PUBLIC_DIRECTORY_HOST')}/${getDetail.cover?.path}/${getDetail.cover?.fileKey}` : null,
                    courts: getDetail.venueCourtDetail.map(object => {
                        return object.court
                    }),
                    packagePricing: getDetail.packagePricingVenue ? getDetail.packagePricingVenue.map(object => ({
                        sportType: object.sportType,
                        price: object.price,
                        timePeriod: object.package.timePeriod
                    })) : null
                },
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
}
