import { Roles } from "@common/decorators/role.decorator";
import { RoleEnum } from "@common/enums/role.enum";
import { JwtAuthGuard } from "@common/guards/jwt.guard";
import { RolesGuard } from "@common/guards/roles.guard";
import {
  Body,
  Controller,
  Request,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  Query,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  UploadedFiles,
} from "@nestjs/common";
import { ClipService } from "../services/clip.service";
import { FileFieldsInterceptor, FileInterceptor } from "@nestjs/platform-express";
import { VideoUploaderRequest } from "../dto/clip.dto";
import { UploadGuard } from "@common/guards/upload.guard";

@UseGuards(UploadGuard)
// @Roles(
//   RoleEnum.SUPER_ADMIN,
// )
@Controller("master-data/clip")
export class ClipController {
  constructor(private readonly service: ClipService) { }

  // @Get("")
  // getList(
  //   @Query("page") page = 1,
  //   @Query("limit") limit = 10,
  //   @Query("search") search: string,
  // ) {
  //   return this.service.getList(page, limit, search);
  // }

  // @Get(":id")
  // getDetail(
  //   @Param("id", new ParseUUIDPipe()) venueUuid: string
  // ) {
  //   return this.service.getDetail(venueUuid);
  // }

  // @UseInterceptors(FileInterceptor('file'))
  @UseInterceptors(FileFieldsInterceptor([
    {
      name: 'file',
      maxCount: 1
    },
    {
      name: 'thumbnail',
      maxCount: 1
    }
  ]))
  @Post("upload")
  uploadClip(
    // @UploadedFile() videoFile: Express.Multer.File,
    @UploadedFiles() files: {
      file: Express.Multer.File[],
      thumbnail: Express.Multer.File[]
    },
    @Body() body: VideoUploaderRequest
  ) {
    const videoFile = files.file?.[0];
    const videoThumbnail = files.thumbnail?.[0];
    return this.service.uploadClip(videoFile, videoThumbnail, body);
    // return this.service.uploadClip(videoFile, body);
  }

  // @Put(":id")
  // update(
  //   @Request() request: any,
  //   @Body() body: UpdateVenueDto,
  //   @Param("id", new ParseUUIDPipe()) venueUuid: string
  // ) {
  //   return this.service.updateVenue(body, venueUuid);
  // }

  // @Delete(":id")
  // delete(
  //   @Request() request: any,
  //   @Param("id", new ParseUUIDPipe()) venueUuid: string,
  // ) {
  //   return this.service.deleteVenue(venueUuid);
  // }
}
