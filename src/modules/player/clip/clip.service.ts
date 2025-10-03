import {
    ResponseInterface,
    ResponsePaginationInterface,
} from "@common/interfaces/response.interface";
import { HttpStatus, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { DataSource, Repository } from "typeorm";
import { BookingClipDetail } from "@entities/booking-clip-details.entity";
import { Player } from "@entities/players.entity";
import { AccountPlayerDetail } from "@entities/account-player-details.entity";
import { ConfigService } from "@nestjs/config";
import { GetClipDto, GetMyClipDto } from "./dto/clip.dto";

@Injectable()
export class ClipService {
    constructor(
        @InjectRepository(BookingClipDetail)
        private readonly bookingClipDetailRepository: Repository<BookingClipDetail>,
        @InjectRepository(AccountPlayerDetail)
        private readonly accountPlayerDetailRepository: Repository<AccountPlayerDetail>,
        private readonly dataSource: DataSource,
        private readonly configService: ConfigService,
    ) { }

    async getList(getListDto: GetClipDto) {
        try {
            const { limit, page } = getListDto
            const skip = (page - 1) * limit;

            const query = this.bookingClipDetailRepository
                .createQueryBuilder("bookingClipDetail")
                .innerJoinAndSelect('bookingClipDetail.clip', 'clip')
                .innerJoinAndSelect('bookingClipDetail.booking', 'booking')
                .orderBy("clip.createdAt", "DESC");

            const [row, count] = await query.skip(skip).take(limit).getManyAndCount();
            const totalPages = Math.ceil(count / limit);

            const clipsWithOwners = await Promise.all(
                row.map(async (clipDetail) => {
                    const ownerDetail = await this.accountPlayerDetailRepository
                        .createQueryBuilder('accountPlayerDetail')
                        .innerJoinAndSelect('accountPlayerDetail.player', 'player')
                        .innerJoinAndSelect('accountPlayerDetail.account', 'account')
                        .where('player.id = :playerId', { playerId: clipDetail.booking.playerId })
                        .getOne();

                    clipDetail.clip.thumbnail = clipDetail.clip.thumbnail 
                        ? `${this.configService.get<string>('PUBLIC_DIRECTORY_HOST')}/${clipDetail.clip.thumbnail}` 
                        : null;
                    clipDetail.clip.path = `${this.configService.get<string>('PUBLIC_DIRECTORY_HOST')}/${clipDetail.clip.path}`;

                    return {
                        clip: clipDetail.clip,
                        owner: ownerDetail ? {
                            uuid: ownerDetail.player.uuid,
                            firstName: ownerDetail.player.firstName,
                            lastName: ownerDetail.player.lastName,
                            email: ownerDetail.account.email,
                            profilePicture: ownerDetail.player.profilePicture,
                        } : null
                    };
                })
            );

            const responseData: ResponsePaginationInterface = {
                statusCode: HttpStatus.OK,
                message: "Sukses get list clip umum",
                data: clipsWithOwners,
                count,
                currentPage: Number(page),
                totalPages,
            };

            return responseData;
        } catch (error) {
            throw error;
        }
    }

    async getDetailClip(clipUuid: string) {
        try {
            const getDetail = await this.bookingClipDetailRepository
                .createQueryBuilder("bookingClipDetail")
                .innerJoinAndSelect('bookingClipDetail.booking', 'booking')
                .innerJoinAndSelect('bookingClipDetail.clip', 'clip')
                .where("clip.uuid = :clipUuid", { clipUuid })
                .getOne();

            if (!getDetail) {
                throw new NotFoundException({
                    statusCode: HttpStatus.NOT_FOUND,
                    message: "Data clip tidak ditemukan",
                    error: "Not Found",
                } as ResponseInterface);
            }

            const clipOwnerId = getDetail.booking.playerId;

            const clipOwnerDetail = await this.accountPlayerDetailRepository
                .createQueryBuilder('accountPlayerDetail')
                .innerJoinAndSelect('accountPlayerDetail.player', 'player')
                .innerJoinAndSelect('accountPlayerDetail.account', 'account')
                .where('player.id = :clipOwnerId', { clipOwnerId })
                .getOne();

            if (!clipOwnerDetail) {
                throw new NotFoundException({
                    statusCode: HttpStatus.NOT_FOUND,
                    message: "Akun tidak ditemukan",
                    error: "Not Found",
                } as ResponseInterface);
            }

            const [getAnotherClipFromOwner, anotherClipCount] = await this.bookingClipDetailRepository
                .createQueryBuilder("bookingClipDetail")
                .innerJoinAndSelect('bookingClipDetail.booking', 'booking')
                .innerJoinAndSelect('bookingClipDetail.clip', 'clip')
                .where("booking.playerId = :playerId", { playerId: clipOwnerId })
                .andWhere("clip.uuid != :currentClipUuid", { currentClipUuid: clipUuid })
                .orderBy("clip.createdAt", "DESC")
                .limit(10)
                .getManyAndCount();

            const [getMoreClip, moreClipCount] = await this.bookingClipDetailRepository
                .createQueryBuilder("bookingClipDetail")
                .innerJoinAndSelect('bookingClipDetail.clip', 'clip')
                .innerJoinAndSelect('bookingClipDetail.booking', 'booking')
                .where("clip.uuid != :currentClipUuid", { currentClipUuid: clipUuid })
                .andWhere("booking.playerId != :playerId", { playerId: clipOwnerId })
                .orderBy("clip.createdAt", "DESC")
                .limit(20)
                .getManyAndCount();

            const moreClipsWithOwners = await Promise.all(
                getMoreClip.map(async (clipDetail) => {
                    const ownerDetail = await this.accountPlayerDetailRepository
                        .createQueryBuilder('accountPlayerDetail')
                        .innerJoinAndSelect('accountPlayerDetail.player', 'player')
                        .innerJoinAndSelect('accountPlayerDetail.account', 'account')
                        .where('player.id = :playerId', { playerId: clipDetail.booking.playerId })
                        .getOne();

                    clipDetail.clip.thumbnail = clipDetail.clip.thumbnail 
                        ? `${this.configService.get<string>('PUBLIC_DIRECTORY_HOST')}/${clipDetail.clip.thumbnail}` 
                        : null;
                    clipDetail.clip.path = `${this.configService.get<string>('PUBLIC_DIRECTORY_HOST')}/${clipDetail.clip.path}`;

                    return {
                        clip: clipDetail.clip,
                        owner: ownerDetail ? {
                            uuid: ownerDetail.player.uuid,
                            firstName: ownerDetail.player.firstName,
                            lastName: ownerDetail.player.lastName,
                            email: ownerDetail.account.email,
                            profilePicture: ownerDetail.player.profilePicture,
                        } : null
                    };
                })
            );

            getDetail.clip.thumbnail = getDetail.clip.thumbnail 
                ? `${this.configService.get<string>('PUBLIC_DIRECTORY_HOST')}/${getDetail.clip.thumbnail}` 
                : null;
            getDetail.clip.path = `${this.configService.get<string>('PUBLIC_DIRECTORY_HOST')}/${getDetail.clip.path}`;

            const formattedOwnerClips = getAnotherClipFromOwner.map(clipDetail => {
                clipDetail.clip.thumbnail = clipDetail.clip.thumbnail 
                    ? `${this.configService.get<string>('PUBLIC_DIRECTORY_HOST')}/${clipDetail.clip.thumbnail}` 
                    : null;
                clipDetail.clip.path = `${this.configService.get<string>('PUBLIC_DIRECTORY_HOST')}/${clipDetail.clip.path}`;
                return {
                    clip: clipDetail.clip,
                    owner: {
                        id: clipOwnerDetail.player.id,
                        firstName: clipOwnerDetail.player.firstName,
                        lastName: clipOwnerDetail.player.lastName,
                        email: clipOwnerDetail.account.email,
                    }
                };
            });

            const responseData: ResponseInterface = {
                statusCode: HttpStatus.OK,
                message: "Sukses get detail clip",
                data: {
                    clip: getDetail.clip,
                    owner: {
                        id: clipOwnerDetail.player.id,
                        firstName: clipOwnerDetail.player.firstName,
                        lastName: clipOwnerDetail.player.lastName,
                        email: clipOwnerDetail.account.email,
                        profilePicture: clipOwnerDetail.player.profilePicture,
                    },
                    otherClipsFromOwner: {
                        clips: formattedOwnerClips,
                        total: anotherClipCount,
                    },
                    moreClips: {
                        clips: moreClipsWithOwners,
                        total: moreClipCount,
                    }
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

    async getListMyClip(getMyClipDto: GetMyClipDto) {
        try {
            const { limit, page, playerId } = getMyClipDto
            const skip = (page - 1) * limit;

            const query = this.bookingClipDetailRepository
                .createQueryBuilder("bookingClipDetail")
                .innerJoinAndSelect('bookingClipDetail.clip', 'clip')
                .innerJoinAndSelect('bookingClipDetail.booking', 'booking')
                .where('booking.playerId = :playerId', { playerId })
                .orderBy("clip.id", "DESC");

            const [row, count] = await query.skip(skip).take(limit).getManyAndCount();
            const totalPages = Math.ceil(count / limit);

            const responseData: ResponsePaginationInterface = {
                statusCode: HttpStatus.OK,
                message: "Sukses get my clip",
                data: row.map(o => {
                    o.clip.thumbnail = o.clip.thumbnail ? `${this.configService.get<string>('PUBLIC_DIRECTORY_HOST')}/${o.clip.thumbnail}` : null;
                    o.clip.path = `${this.configService.get<string>('PUBLIC_DIRECTORY_HOST')}/${o.clip.path}`;
                    return o.clip
                }),
                count,
                currentPage: Number(page),
                totalPages,
            };

            return responseData;
        } catch (error) {
            throw error;
        }
    }

    async getDetailMyClip(clipUuid: string) {
        try {
            const getDetail = await this.bookingClipDetailRepository
                .createQueryBuilder("bookingClipDetail")
                .innerJoinAndSelect('bookingClipDetail.booking', 'booking')
                .innerJoinAndSelect('bookingClipDetail.clip', 'clip')
                .where("clip.uuid = :clipUuid", { clipUuid })
                .getOne();

            if (!getDetail) {
                throw new NotFoundException({
                    statusCode: HttpStatus.NOT_FOUND,
                    message: "Data tidak ditemukan",
                    error: "Not Found",
                } as ResponseInterface);
            }

            getDetail.clip.path = `${this.configService.get<string>('PUBLIC_DIRECTORY_HOST')}/${getDetail.clip.path}`

            const responseData: ResponseInterface = {
                statusCode: HttpStatus.OK,
                message: "Sukses get my clip detail",
                data: getDetail.clip,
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

    async getDetailByBooking(bookingUuid: string) {
        try {
            const getDetail = await this.bookingClipDetailRepository
                .createQueryBuilder("bookingClipDetail")
                .innerJoinAndSelect('bookingClipDetail.booking', 'booking')
                .innerJoinAndSelect('bookingClipDetail.clip', 'clip')
                .where("booking.uuid = :bookingUuid", { bookingUuid })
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
}
