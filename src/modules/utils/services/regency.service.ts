import { ResponseInterface } from "@common/interfaces/response.interface";
import { Countries } from "@entities/countries.entity";
import { Provinces } from "@entities/provinces.entity";
import { Regencies } from "@entities/regencies.entity";
import { HttpStatus, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { DataSource, Repository } from "typeorm";

@Injectable()
export class RegencyService {
  constructor(
    @InjectRepository(Regencies)
    private readonly regencyRepository: Repository<Regencies>,
    private readonly dataSource: DataSource
  ) {}

  async getRegencies() {
    try {
      const getRegencies = await this.regencyRepository.find({
        select: ['id', 'provinceId', 'name'],
        where: {
          isDeleted: false
        }
      });

      const responseData: ResponseInterface = {
        statusCode: HttpStatus.OK,
        message: 'Get All Regencies Success',
        data: getRegencies,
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
