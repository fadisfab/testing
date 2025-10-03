import {
    ResponseInterface,
    ResponsePaginationInterface,
} from "@common/interfaces/response.interface";
import { HttpStatus, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { use } from "passport";
import { Brackets, DataSource, Repository } from "typeorm";
import { VideoUploaderRequest } from "../dto/clip.dto";
import { extname } from "path";
import { DateTime } from "luxon";
import { Clip } from "@entities/clips.entity";
import { BookingClipDetail } from "@entities/booking-clip-details.entity";
import { Booking } from "@entities/bookings.entity";
import { ConfigService } from "@nestjs/config";
import * as fs from 'fs';
import { ClipUploadTypeEnum } from "@common/enums/upload.enum";

@Injectable()
export class ClipService {
    constructor(
        @InjectRepository(Clip)
        private readonly clipRepository: Repository<Clip>,
        @InjectRepository(BookingClipDetail)
        private readonly bookingClipDetailRepository: Repository<BookingClipDetail>,
        @InjectRepository(Booking)
        private readonly bookingRepository: Repository<Booking>,
        private readonly dataSource: DataSource,
        private readonly configService: ConfigService,
    ) { }

    async uploadClip(
        videoFile: Express.Multer.File,
        videoThumbnail: Express.Multer.File,
        videoUploaderRequest: VideoUploaderRequest
    ): Promise<ResponseInterface> {
        const queryRunner = this.dataSource.createQueryRunner();

        await queryRunner.connect();
        await queryRunner.startTransaction();

        try {
            const { bookingId, courtId, videoDuration } = videoUploaderRequest

            const getBooking = await this.bookingRepository.findOne({
                where: {
                    uuid: bookingId
                }
            })

            if (!getBooking) {
                throw new NotFoundException({
                    statusCode: HttpStatus.NOT_FOUND,
                    message: "Data booking tidak ditemukan",
                    error: "Not Found",
                } as ResponseInterface);
            }

            const allClipsCount = await this.bookingClipDetailRepository
                .createQueryBuilder('bookingClipDetail')
                .innerJoinAndSelect('bookingClipDetail.booking', 'booking')
                .innerJoinAndSelect('bookingClipDetail.clip', 'clip')
                .where('booking.uuid = :bookingId', {
                    bookingId
                })
                .where('booking.courtId = :courtId', {
                    courtId
                })
                .getCount();

            // Upload Video
            const videoPath = await this.UploadFile(videoFile, getBooking.bookingCode, allClipsCount, ClipUploadTypeEnum.video)
            
            // Upload Thumbnail
            const thumbnail = await this.UploadFile(videoThumbnail, getBooking.bookingCode, allClipsCount, ClipUploadTypeEnum.thumbnail)

            await this.dataSource.transaction(async manager => {
                const clip = new Clip();
                clip.path = videoPath;
                clip.duration = videoDuration;
                clip.thumbnail = thumbnail;

                const createdClip = await manager.save(clip)

                const bookingClipDetail = new BookingClipDetail()
                bookingClipDetail.bookingId = getBooking.id;
                bookingClipDetail.clipId = createdClip.id;

                await manager.save(bookingClipDetail)
            })

            await queryRunner.commitTransaction();

            return {
                statusCode: HttpStatus.OK,
                message: 'File has been uploaded'
            };
        } catch (error) {
            await queryRunner.rollbackTransaction();
            throw error;
        } finally {
            await queryRunner.release();
        }
    }

    private async UploadFile(file: Express.Multer.File, bookingCode: string, totalClips: number, type: ClipUploadTypeEnum): Promise<string> {
        let fixFilePath = null;
        const fileExt = extname(file.originalname);
        const thisTime = DateTime.now().toFormat("yyyyMMddHHmmss");

        if (type == ClipUploadTypeEnum.video) {
            let uploadFileName = `${bookingCode.toLowerCase()}_${thisTime}_clips`;
    
            if (totalClips > 0) {
                uploadFileName = `${uploadFileName}_${totalClips + 1}`
            }
    
            fixFilePath = `${this.configService.get<string>('CLIP_DIRECTORY')}/${uploadFileName}${fileExt}`
        } else {
            let uploadFileName = `${bookingCode.toLowerCase()}_${thisTime}_thumbnail`;
            fixFilePath = `${this.configService.get<string>('THUMBNAIL_DIRECTORY')}/${uploadFileName}${fileExt}`
        }

        await this.saveFileToFolder(fixFilePath, file.buffer)

        return fixFilePath
    }

    private async saveFileToFolder(fileName: string, fileContent: Buffer) {
        const filePath = `${process.cwd()}/public/${fileName}`;
        fs.writeFileSync(filePath, fileContent)

        console.log(`File ${fileName} written successfully`)
    }
}
