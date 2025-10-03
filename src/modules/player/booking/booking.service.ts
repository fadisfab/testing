import {
    ResponseInterface,
    ResponsePaginationInterface,
} from "@common/interfaces/response.interface";
import { BadRequestException, HttpStatus, Injectable, InternalServerErrorException, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Brackets, DataSource, Repository } from "typeorm";
import { ConfigService } from "@nestjs/config";
import { CreateBookingDto, GetListAvailableBookingDto } from "./dto/booking.dto";
import * as moment from 'moment';
import { Booking } from "@entities/bookings.entity";
import { Court } from "@entities/courts.entity";
import { Order } from "@entities/orders.entity";
import { Voucher } from "@entities/vouchers.entity";
import { AccountPlayerDetail } from "@entities/account-player-details.entity";
import { Account } from "@entities/accounts.entity";
import { RoleEnum } from "@common/enums/role.enum";
import { Player } from "@entities/players.entity";
import { splitFullName } from "@common/helper/string-convertion.helper";
import { PackagePricingVenue } from "@entities/package-pricing-venues.entity";
import { Venue } from "@entities/venues.entity";
import { PaymentStatusEnum, VideoGeneratedStatusEnum } from "@common/enums/status.enum";

@Injectable()
export class BookingService {
    constructor(
        @InjectRepository(Venue)
        private readonly venueRepository: Repository<Venue>,
        @InjectRepository(Court)
        private readonly courtRepository: Repository<Court>,
        @InjectRepository(Booking)
        private readonly bookingRepository: Repository<Booking>,
        @InjectRepository(Voucher)
        private readonly voucherRepository: Repository<Voucher>,
        @InjectRepository(AccountPlayerDetail)
        private readonly accountPlayerDetailRepository: Repository<AccountPlayerDetail>,
        @InjectRepository(PackagePricingVenue)
        private readonly packagePricingVenueRepository: Repository<PackagePricingVenue>,
        private readonly dataSource: DataSource,
        private readonly configService: ConfigService
    ) { }

    async getList(page: number, limit: number, search: string, playerId: number) {
        try {
            console.log('HERE')
            search = search?.trim();
            const skip = (page - 1) * limit;

            const query = this.bookingRepository
                .createQueryBuilder("booking")
                .where('booking.playerId = :playerId', {
                    playerId
                });

            if (search) {
                query.andWhere(
                    new Brackets((q) => {
                        q.orWhere("booking.bookingCode LIKE :search", {
                            search: `%${search}%`,
                        });
                    })
                );
            }

            query.orderBy("booking.id", "DESC");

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

    async getDetail(bookingUuid: string,) {
        try {
            const getDetail = await this.bookingRepository
                .createQueryBuilder("booking")
                .innerJoinAndSelect('booking.order', 'order')
                .where('booking.uuid = :bookingUuid', {
                    bookingUuid
                })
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

    async checkAvailableBooking(getListAvailableBookingDto: GetListAvailableBookingDto) {
        try {
            const { bookingDate, courtId } = getListAvailableBookingDto

            let availableBookings = [];

            const getVenue = await this.venueRepository
                .createQueryBuilder('venue')
                .innerJoinAndSelect('venue.venueCourtDetail', 'venueCourtDetail')
                .innerJoinAndSelect('venueCourtDetail.court', 'court')
                .where('court.uuid = :courtId', {
                    courtId
                })
                .getOne();

            if (!getVenue) {
                throw new NotFoundException({
                    statusCode: HttpStatus.NOT_FOUND,
                    message: "Data court tidak ditemukan",
                    error: "Not Found",
                } as ResponseInterface);
            }

            const [getPackagePricing, getBookings] = await Promise.all([
                await this.packagePricingVenueRepository
                    .createQueryBuilder('packagePricingVenue')
                    .innerJoinAndSelect('packagePricingVenue.package', 'package')
                    .where('packagePricingVenue.venueId = :venueId', {
                        venueId: getVenue.id
                    })
                    .orderBy('package.id')
                    .getMany(),
                await this.bookingRepository
                    .createQueryBuilder("booking")
                    .where('booking.courtId = :courtId', {
                        courtId: getVenue.venueCourtDetail[0].courtId
                    })
                    .where('DATE(booking.startBookingTime) = :startBookingTime', {
                        startBookingTime: bookingDate
                    })
                    .getMany()
            ]);

            const getPackagePricingMap = getPackagePricing.map(object => {
                return {
                    timePeriod: object.package.timePeriod,
                    price: object.price
                }
            })

            for (let index = 0; index < 24; index++) { // 24 Hours
                let bookings = getBookings.filter(object => {
                    let startbookingTime = moment(object.startBookingTime);
                    let endbookingTime = moment(object.endBookingTime);

                    if (
                        moment(`${bookingDate} ${index}:00`, 'YYYY-MM-DD H:mm').isSame(startbookingTime) ||
                        moment(`${bookingDate} ${index}:00`, 'YYYY-MM-DD H:mm').isBetween(startbookingTime, endbookingTime)
                        // moment(`${bookingDate} ${index}:00`, 'YYYY-MM-DD H:mm').isSame(endbookingTime)
                    )
                        return object
                });

                if (bookings.length == 0) {
                    let availableBooking = null;

                    getPackagePricingMap.forEach(packagePricing => {
                        bookings = getBookings.filter(object => {
                            let startbookingTime = moment(object.startBookingTime);
                            let endbookingTime = moment(object.endBookingTime);

                            if (moment(`${bookingDate} ${index}:00`, 'YYYY-MM-DD H:mm').add(packagePricing.timePeriod, 'minutes').isBetween(startbookingTime, endbookingTime))
                                return object
                        });

                        if (bookings.length == 0)
                            if (!availableBooking)
                                availableBooking = {
                                    startTime: moment(`${bookingDate} ${index}:00`, 'YYYY-MM-DD H:mm').format('HH:mm'),
                                    duration: [packagePricing.timePeriod]
                                }
                            else
                                availableBooking.duration.push(packagePricing.timePeriod)

                    })

                    if (availableBooking)
                        availableBookings.push(availableBooking)
                }
            }

            const responseData: ResponseInterface = {
                statusCode: HttpStatus.OK,
                message: "Sukses get data",
                data: availableBookings,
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

    async createBooking(
        createBookingDto: CreateBookingDto,
        playerId: number
    ) {
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();
        try {
            const { amount, bookingDate, courtId, duration, bookingTime, venueId, voucherId, email } = createBookingDto

            const bookingStartDatetime = moment(`${bookingDate} ${bookingTime}`, 'YYYY-MM-DD HH:mm');
            const bookingEndDatetime = bookingStartDatetime.clone().add(duration, 'minutes');

            if (bookingStartDatetime.isBefore(moment().subtract(60, 'minutes'))) {
                throw new BadRequestException({
                    statusCode: HttpStatus.BAD_REQUEST,
                    message: "Tidak dapat booking jadwal pada jam yang sudah lewat (Toleransi 50 Menit)",
                    error: "Bad Request",
                });
            }

            await this.expirePendingOrders(queryRunner);

            const bookingAt = moment().toDate();
            let totalAmount = amount;
            let getVoucher = null;
            let idPlayer = playerId

            const bookingCode = await this.generateBookingCode();

            const getCourt = await queryRunner.manager.findOne(Court, {
                where: { uuid: courtId }
            });

            if (!getCourt) {
                throw new NotFoundException({
                    statusCode: HttpStatus.NOT_FOUND,
                    message: "Data court tidak ditemukan",
                    error: "Not Found",
                });
            }

            const existingBooking = await queryRunner.manager
                .createQueryBuilder(Booking, 'booking')
                .innerJoinAndSelect('booking.order', 'order')
                .where('booking.courtId = :courtId', { courtId: getCourt.id })
                .andWhere('booking.startBookingTime < :endTime AND booking.endBookingTime > :startTime', {
                    startTime: bookingStartDatetime.toDate(),
                    endTime: bookingEndDatetime.toDate()
                })
                .andWhere('order.paymentStatus != :expiredStatus', {
                    expiredStatus: PaymentStatusEnum.expired
                })
                .getOne();
            
            if (existingBooking) {
                if (existingBooking.videoGeneratedStatus = VideoGeneratedStatusEnum.scheduled) {
                    throw new BadRequestException({
                        statusCode: HttpStatus.BAD_REQUEST,
                        message: "Court sudah di booking untuk jadwal yang dipilih",
                        error: "Bad Request",
                    });
                } else if (existingBooking.videoGeneratedStatus = VideoGeneratedStatusEnum.pending) {
                    throw new BadRequestException({
                        statusCode: HttpStatus.BAD_REQUEST,
                        message: "Sedang ada proses booking yang berlangsung, silahkan cek berkala untuk ketersediaan jadwal...",
                        error: "Bad Request",
                    });
                }
            }

            if (voucherId) {
                getVoucher = await queryRunner.manager
                    .createQueryBuilder(Voucher, 'voucher')
                    .setLock('pessimistic_write')
                    .where('voucher.id = :voucherId', { voucherId })
                    .andWhere('(voucher.expiredAt IS NULL OR voucher.expiredAt > :now)', { now: new Date() })
                    .andWhere('voucher.usedQuota > 0')
                    .getOne();

                if (!getVoucher) {
                    throw new BadRequestException({
                        statusCode: HttpStatus.BAD_REQUEST,
                        message: "Voucher tidak valid atau sudah habis",
                        error: "Bad Request",
                    });
                }

                totalAmount = this.calculateDiscount(amount, getVoucher);
                await queryRunner.manager.update(
                    Voucher,
                    { id: voucherId },
                    { usedQuota: () => "used_quota - 1" }
                )
            }

            if (totalAmount < 0) {
                totalAmount = 0;
            }

            if (!playerId) {
                if (!email) {
                    throw new BadRequestException({
                        statusCode: HttpStatus.NOT_FOUND,
                        message: "Email required",
                        error: "Not Found",
                    } as ResponseInterface);
                }

                const getAccount = await queryRunner.manager
                    .createQueryBuilder(AccountPlayerDetail, 'accountPlayerDetail')
                    .innerJoin('accountPlayerDetail.account', 'account')
                    .innerJoinAndSelect('accountPlayerDetail.player', 'player')
                    .where('account.email = :email', { email })
                    .getOne();

                if (getAccount) {
                    idPlayer = getAccount.player.id;
                } else {
                    const password = await this.generateRandomPassword();
                    
                    const account = new Account();
                    account.email = email;
                    account.role = RoleEnum.PLAYER;
                    account.password = password;

                    const createdAccount = await queryRunner.manager.save(account);

                    const player = new Player();
                    player.id = createdAccount.id;
                    player.firstName = email.split('@')[0];
                    player.lastName = '';

                    const createdPlayer = await queryRunner.manager.save(player);
                    idPlayer = createdPlayer.id;

                    const accountPlayerDetail = new AccountPlayerDetail();
                    accountPlayerDetail.accountId = createdAccount.id;
                    accountPlayerDetail.playerId = createdPlayer.id;

                    await queryRunner.manager.save(accountPlayerDetail);
                }
            }

            const booking = new Booking();
            booking.courtId = getCourt.id;
            booking.playerId = idPlayer;
            booking.startBookingTime = bookingStartDatetime.toDate();
            booking.endBookingTime = bookingEndDatetime.toDate();
            booking.duration = duration;
            booking.bookingCode = bookingCode;
            booking.bookingAt = bookingAt;

            if (totalAmount === 0) {
                booking.videoGeneratedStatus = VideoGeneratedStatusEnum.scheduled;
            }

            const createdBooking = await queryRunner.manager.save(booking);

            const order = new Order();
            order.bookingId = createdBooking.id;
            if (getVoucher) {
                order.voucherId = getVoucher.id;
            }
            order.amount = amount;
            
            if (totalAmount === 0) {
                order.paymentStatus = PaymentStatusEnum.completed;
            } else {
                order.paymentStatus = PaymentStatusEnum.pending;
            }
            order.expiredAt = moment().add(this.configService.get<number>('TRANSACTION_EXPIRY', 15), 'minutes').toDate();
            const createdOrder = await queryRunner.manager.save(order);
            await queryRunner.commitTransaction();

            const responseData: ResponseInterface = {
                statusCode: HttpStatus.OK,
                message: "Berhasil booking lapang",
                data: {
                    booking: createdBooking,
                    order: createdOrder,
                }
            }
            return responseData;
        } catch (error) {
                await queryRunner.rollbackTransaction();
                
                if (error instanceof BadRequestException || error instanceof NotFoundException) {
                    throw error;
                }

                console.error('Booking creation error:', error);
                throw new InternalServerErrorException({
                    statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
                    message: "Terjadi kesalahan saat membuat booking",
                    error: "Internal Server Error",
                });
            } finally {
                await queryRunner.release();
            }
    }

    private async generateBookingCode(): Promise<string> {
        const lastBooking = await this.bookingRepository.findOne({
            where: {},
            order: { id: "DESC" },
        });

        let newCode = "BC00001"; // Default code if no booking exists

        if (lastBooking) {
            const lastCode = lastBooking.bookingCode; // e.g., 'BC00001'
            
            // Extract parts
            let letterCode = lastCode.slice(0, 2); // "BC"
            let sequence = parseInt(lastCode.slice(2), 10); // "00001" => 1
            
            // INCREMENT THE SEQUENCE
            sequence = sequence + 1;

            // If sequence exceeds 99999, reset to 00001 and increment letterCode
            if (sequence > 99999) {
                sequence = 1;
                // Increment letter code
                let firstLetter = letterCode[0];
                let secondLetter = letterCode[1];

                // Update second letter first
                if (secondLetter === "Z") {
                    secondLetter = "A";
                    // Update first letter if second letter is already Z
                    firstLetter = String.fromCharCode(firstLetter.charCodeAt(0) + 1);
                } else {
                    secondLetter = String.fromCharCode(secondLetter.charCodeAt(0) + 1);
                }

                // Recombine letterCode
                letterCode = `${firstLetter}${secondLetter}`;
            }

            // Format new sequence with padding
            const sequenceString = sequence.toString().padStart(5, "0");
            newCode = `${letterCode}${sequenceString}`;
        }

        return newCode;
    }

    private async generateRandomPassword(): Promise<string> {
        const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
        const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const numberChars = "0123456789";
        const symbolChars = "!@$-_";
        const passwordLength = 8;

        const availableChars = lowercaseChars + uppercaseChars + numberChars + symbolChars

        let password = ''

        for (let index = 0; index < passwordLength; index++) {
            const randomIndex = Math.floor(Math.random() * availableChars.length)

            password += availableChars[randomIndex]
        }

        return password;
    }

    private calculateDiscount(originalAmount: number, voucher: Voucher): number {
        let discountedAmount = originalAmount;

        if (voucher.discountPrice && voucher.discountPrice > 0) {
            discountedAmount = Math.max(0, originalAmount - voucher.discountPrice);
        } else if (voucher.discountPercentage > 0) {
            let discountAmount = originalAmount * (voucher.discountPercentage / 100);
            
            if (voucher.discountPercentagePriceLimit > 0) {
                discountAmount = Math.min(discountAmount, voucher.discountPercentagePriceLimit);
            }
            
            discountedAmount = Math.max(0, originalAmount - discountAmount);
        }

        return discountedAmount;
    }

    private async expirePendingOrders(queryRunner: any): Promise<void> {
        const now = moment().toDate();
        
        await queryRunner.manager
            .createQueryBuilder()
            .update(Order)
            .set({ 
                paymentStatus: PaymentStatusEnum.expired 
            })
            .where('paymentStatus = :pendingStatus', { 
                pendingStatus: PaymentStatusEnum.pending 
            })
            .andWhere('expiredAt <= :now', { 
                now 
            })
            .execute();        
    }   
}
