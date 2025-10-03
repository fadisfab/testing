import { HttpStatus, Injectable } from "@nestjs/common";
import { InjectEntityManager, InjectRepository } from "@nestjs/typeorm";
import { EntityManager, Repository } from "typeorm";
import { GetDashboardDataDto } from "./dto/get-dashboard-data.dto";
import {
  ResponseInterface,
  ResponsePaginationInterface,
} from "@common/interfaces/response.interface";
import { GetOrderRawData } from "./type/get-order-raw-data.type";
import { GetMcuDoneRawData } from "./type/get-mcu-done-raw-data.type";
import { GetRemainBalanceRawData } from "./type/get-remain-balance-raw-data.type";
import { GetRecapBalanceRawData } from "./type/get-recap-balance-raw-data.type";
import { GetTotalTopupRawData } from "./type/get-total-top-up-raw-data.type";
import { GetTotalRedeemRawData } from "./type/get-total-redeem-raw-data.type";
import { TCountRaw } from "./type/count-raw.type";
import { GetTotalPrepaidRawData } from "./type/get-total-prepaid-revenue-raw-data.type";

@Injectable()
export class DashboardService {
  constructor(
    // @InjectRepository(Order)
    // private readonly orderRepository: Repository<Order>,
    @InjectEntityManager() private readonly entityManager: EntityManager
  ) {}

  // async getGeneralDashboardData(
  //   getDashboardDataDto: GetDashboardDataDto
  // ): Promise<ResponseInterface> {
  //   const { startDate, endDate, clinicId, isBackdate, medicalPackageId, paymentMethodId } = getDashboardDataDto;

  //   const param = {
  //     startDate: startDate ? startDate : null,
  //     endDate: endDate ? endDate : null,
  //   };

  //   try {
  //     let order = this.orderRepository
  //       .createQueryBuilder("order")
  //       .select('COUNT(order.id)', 'order')
  //       .where(
  //         "(:startDate IS NULL OR DATE_FORMAT(order.orderDate, '%Y-%m-%d') >= :startDate)",
  //         param
  //       )
  //       .andWhere(
  //         "(:endDate IS NULL OR DATE_FORMAT(order.orderDate, '%Y-%m-%d') <= :endDate)",
  //         param
  //       )
  //       .andWhere(
  //         'clinic.uuid != :clinicExcludeUuid', {
  //           clinicExcludeUuid: '45b685ab-936c-4476-bd3e-1261143561b9'
  //         }
  //       )
  //       .leftJoin('order.medicalCheck', 'medicalCheck')
  //       .leftJoin('medicalCheck.packageMedicalCheck', 'packageMedicalCheck')
  //       .leftJoin('medicalCheck.clinic', 'clinic')
  //       .leftJoin('medicalCheck.paymentMethod', 'paymentMethod');

  //     let paid = this.orderRepository
  //       .createQueryBuilder("order")
  //       .select('COUNT(order.id)', 'paid')
  //       .where("order.status NOT IN (:...status)", {
  //         status: [EOrderStatus.expired, EOrderStatus.canceled, EOrderStatus.pending],
  //       })
  //       .andWhere(
  //         "(:startDate IS NULL OR DATE_FORMAT(order.orderDate, '%Y-%m-%d') >= :startDate)",
  //         param
  //       )
  //       .andWhere(
  //         "(:endDate IS NULL OR DATE_FORMAT(order.orderDate, '%Y-%m-%d') <= :endDate)",
  //         param
  //       )
  //       .andWhere(
  //         'clinic.uuid != :clinicExcludeUuid', {
  //           clinicExcludeUuid: '45b685ab-936c-4476-bd3e-1261143561b9'
  //         }
  //       )
  //     .leftJoin('order.medicalCheck', 'medicalCheck')
  //     .leftJoin('medicalCheck.packageMedicalCheck', 'packageMedicalCheck')
  //     .leftJoin('medicalCheck.clinic', 'clinic')
  //     .leftJoin('medicalCheck.paymentMethod', 'paymentMethod');

  //     let mcuCost = this.orderRepository
  //       .createQueryBuilder("order")
  //       .select('SUM(packageMedicalCheck.price)', 'mcuCost')
  //       .where("order.status NOT IN (:...status)", {
  //         status: [EOrderStatus.expired, EOrderStatus.canceled, EOrderStatus.pending],
  //       })
  //       .andWhere(
  //         "(:startDate IS NULL OR DATE_FORMAT(order.orderDate, '%Y-%m-%d') >= :startDate)",
  //         param
  //       )
  //       .andWhere(
  //         "(:endDate IS NULL OR DATE_FORMAT(order.orderDate, '%Y-%m-%d') <= :endDate)",
  //         param
  //       )
  //       .andWhere(
  //         'clinic.uuid != :clinicExcludeUuid', {
  //           clinicExcludeUuid: '45b685ab-936c-4476-bd3e-1261143561b9'
  //         }
  //       )
  //       .leftJoin('order.medicalCheck', 'medicalCheck')
  //       .leftJoin('medicalCheck.packageMedicalCheck', 'packageMedicalCheck')
  //       .leftJoin('medicalCheck.clinic', 'clinic')
  //       .leftJoin('medicalCheck.paymentMethod', 'paymentMethod');

  //     let platformCost = this.orderRepository
  //       .createQueryBuilder("order")
  //       .select('SUM(certificateType.price)', 'platformCost')
  //       .where("order.status NOT IN (:...status)", {
  //         status: [EOrderStatus.expired, EOrderStatus.canceled, EOrderStatus.pending],
  //       })
  //       .andWhere(
  //         "(:startDate IS NULL OR DATE_FORMAT(order.orderDate, '%Y-%m-%d') >= :startDate)",
  //         param
  //       )
  //       .andWhere(
  //         "(:endDate IS NULL OR DATE_FORMAT(order.orderDate, '%Y-%m-%d') <= :endDate)",
  //         param
  //       )
  //       .andWhere(
  //         'clinic.uuid != :clinicExcludeUuid', {
  //           clinicExcludeUuid: '45b685ab-936c-4476-bd3e-1261143561b9'
  //         }
  //       )
  //       .leftJoin('order.medicalCheck', 'medicalCheck')
  //       .leftJoin('medicalCheck.packageMedicalCheck', 'packageMedicalCheck')
  //       .leftJoin('medicalCheck.certificateType', 'certificateType')
  //       .leftJoin('medicalCheck.clinic', 'clinic')
  //       .leftJoin('medicalCheck.paymentMethod', 'paymentMethod');

  //     if (clinicId) {
  //       const newClinicId = clinicId.split(',')

  //       order = order.andWhere('clinic.uuid IN (:...clinicId)', {
  //         clinicId: newClinicId
  //       })

  //       paid = paid.andWhere('clinic.uuid IN (:...clinicId)', {
  //         clinicId: newClinicId
  //       })

  //       mcuCost = mcuCost.andWhere('clinic.uuid IN (:...clinicId)', {
  //         clinicId: newClinicId
  //       })

  //       platformCost = platformCost.andWhere('clinic.uuid IN (:...clinicId)', {
  //         clinicId: newClinicId
  //       })
  //     }
  
  //     if (isBackdate) {
  //       order = order.andWhere('order.isBackdate = :isBackdate', {
  //         isBackdate: isBackdate === 'true' ? true : false
  //       })

  //       paid = paid.andWhere('order.isBackdate = :isBackdate', {
  //         isBackdate: isBackdate === 'true' ? true : false
  //       })

  //       mcuCost = mcuCost.andWhere('order.isBackdate = :isBackdate', {
  //         isBackdate: isBackdate === 'true' ? true : false
  //       })

  //       platformCost = platformCost.andWhere('order.isBackdate = :isBackdate', {
  //         isBackdate: isBackdate === 'true' ? true : false
  //       })
  //     }
  
  //     if (medicalPackageId) {
  //       const newMedicalPackageId = medicalPackageId.split(',')
        
  //       order = order.andWhere('packageMedicalCheck.uuid IN (:...medicalPackageId)', {
  //         medicalPackageId: newMedicalPackageId
  //       })

  //       paid = paid.andWhere('packageMedicalCheck.uuid IN (:...medicalPackageId)', {
  //         medicalPackageId: newMedicalPackageId
  //       })

  //       mcuCost = mcuCost.andWhere('packageMedicalCheck.uuid IN (:...medicalPackageId)', {
  //         medicalPackageId: newMedicalPackageId
  //       })

  //       platformCost = platformCost.andWhere('packageMedicalCheck.uuid IN (:...medicalPackageId)', {
  //         medicalPackageId: newMedicalPackageId
  //       })
  //     }

  //     if (paymentMethodId) {
  //       const newPaymentMethodId = paymentMethodId.split(',')
        
  //       order = order.andWhere('paymentMethod.uuid IN (:...paymentMethodId)', {
  //         paymentMethodId: newPaymentMethodId
  //       })

  //       paid = paid.andWhere('paymentMethod.uuid IN (:...paymentMethodId)', {
  //         paymentMethodId: newPaymentMethodId
  //       })

  //       mcuCost = mcuCost.andWhere('paymentMethod.uuid IN (:...paymentMethodId)', {
  //         paymentMethodId: newPaymentMethodId
  //       })

  //       platformCost = platformCost.andWhere('paymentMethod.uuid IN (:...paymentMethodId)', {
  //         paymentMethodId: newPaymentMethodId
  //       })
  //     }

  //     order = await order.getRawOne()
  //     paid = await paid.getRawOne()
  //     mcuCost = await mcuCost.getRawOne()
  //     platformCost = await platformCost.getRawOne()

  //     return {
  //       statusCode: HttpStatus.OK,
  //       message: "Berhasil mendapatkan data dashboard umum",
  //       data: {
  //         order: parseInt(order['order']),
  //         paid: parseInt(paid['paid']),
  //         platformCost: parseInt(platformCost['platformCost']),
  //         mcuCost: mcuCost['mcuCost']
  //       },
  //     };
  //   } catch (error) {
  //     throw error;
  //   }
  // }

  // async getRecapCertificateProgress(
  //   getDashboardDataDto: GetDashboardDataDto
  // ): Promise<ResponsePaginationInterface> {
  //   const { startDate, endDate, isBackdate, medicalPackageId, clinicId, paymentMethodId } = getDashboardDataDto;

  //   try {
  //     let certificateProgressQueryBuilder = this.orderRepository
  //       .createQueryBuilder('order')
  //       .select('COUNT(order.id)', 'totalCertificateProgress')
  //       .addSelect('COUNT(CASE WHEN order.status = "certificate_issued" THEN 1 END)', 'totalCertificateIssued')
  //       .leftJoin('order.medicalCheck', 'medicalCheck')
  //       .leftJoin('medicalCheck.packageMedicalCheck', 'packageMedicalCheck')
  //       .leftJoin('medicalCheck.clinic', 'clinic')
  //       .leftJoin('medicalCheck.paymentMethod', 'paymentMethod')
  //       .where('order.status NOT IN (:...status)', {
  //         status: [
  //           EOrderStatus.canceled,
  //           EOrderStatus.pending,
  //           EOrderStatus.expired
  //         ]
  //       })
  //       .andWhere(
  //         'clinic.uuid NOT IN (:...clinicExcludeUuid)', {
  //           clinicExcludeUuid: [
  //             "45b685ab-936c-4476-bd3e-1261143561b9",
  //             "8e4150bb-8dc9-4f72-8a24-07e1a05da7d5"
  //           ]
  //         }
  //       )

  //     if (startDate) {
  //       certificateProgressQueryBuilder = certificateProgressQueryBuilder.andWhere("DATE_FORMAT(order.orderDate, '%Y-%m-%d') >= :startDate", {
  //         startDate
  //       })
  //     }

  //     if (endDate) {
  //       certificateProgressQueryBuilder = certificateProgressQueryBuilder.andWhere("DATE_FORMAT(order.orderDate, '%Y-%m-%d') <= :endDate", {
  //         endDate
  //       })
  //     }

  //     if (clinicId) {
  //       const newClinicId = clinicId.split(',')

  //       certificateProgressQueryBuilder = certificateProgressQueryBuilder.andWhere('clinic.uuid IN (:...clinicId)', {
  //         clinicId: newClinicId
  //       })
  //     }
  
  //     if (isBackdate) {
  //       certificateProgressQueryBuilder = certificateProgressQueryBuilder.andWhere('order.isBackdate = :isBackdate', {
  //         isBackdate: isBackdate === 'true' ? true : false
  //       })
  //     }
  
  //     if (medicalPackageId) {
  //       const newMedicalPackageId = medicalPackageId.split(',')

  //       certificateProgressQueryBuilder = certificateProgressQueryBuilder.andWhere('packageMedicalCheck.uuid IN (:...medicalPackageId)', {
  //         medicalPackageId: newMedicalPackageId
  //       })
  //     }

  //     if (paymentMethodId) {
  //       const newPaymentMethodId = paymentMethodId.split(',')

  //       certificateProgressQueryBuilder = certificateProgressQueryBuilder.andWhere('paymentMethod.uuid IN (:...paymentMethodId)', {
  //         paymentMethodId: newPaymentMethodId
  //       })
  //     }

  //     let {totalCertificateProgress, totalCertificateIssued} = await certificateProgressQueryBuilder.getRawOne()

  //     return {
  //       statusCode: HttpStatus.OK,
  //       message: "Berhasil mendapatkan data certificate progress overview",
  //       data: {
  //         totalCertificateProgress: parseInt(totalCertificateProgress),
  //         totalCertificateIssued: parseInt(totalCertificateIssued),
  //       }
  //     };
  //   } catch (error) {
  //     throw error;
  //   }
  // }

  // async visualizeCertificateProgress(
  //   getDashboardDataDto: GetDashboardDataDto
  // ): Promise<ResponsePaginationInterface> {
  //   const { startDate, endDate, isBackdate, medicalPackageId, clinicId, paymentMethodId } = getDashboardDataDto;

  //   try {
  //     let certificateProgressQueryBuilder = this.orderRepository
  //       .createQueryBuilder('order')
  //       .select('order.status')
  //       .addSelect('COUNT(order.id)', 'total')
  //       .leftJoin('order.medicalCheck', 'medicalCheck')
  //       .leftJoin('medicalCheck.packageMedicalCheck', 'packageMedicalCheck')
  //       .leftJoin('medicalCheck.clinic', 'clinic')
  //       .leftJoin('medicalCheck.paymentMethod', 'paymentMethod')
  //       .where('order.status NOT IN (:...status)', {
  //         status: [
  //           EOrderStatus.canceled,
  //           EOrderStatus.pending,
  //           EOrderStatus.expired
  //         ]
  //       })
  //       .andWhere(
  //         'clinic.uuid NOT IN (:...clinicExcludeUuid)', {
  //           clinicExcludeUuid: [
  //             "45b685ab-936c-4476-bd3e-1261143561b9",
  //             "8e4150bb-8dc9-4f72-8a24-07e1a05da7d5"
  //           ]
  //         }
  //       )
  //       .groupBy('order.status')

  //     if (startDate) {
  //       certificateProgressQueryBuilder = certificateProgressQueryBuilder.andWhere("DATE_FORMAT(order.orderDate, '%Y-%m-%d') >= :startDate", {
  //         startDate
  //       })
  //     }

  //     if (endDate) {
  //       certificateProgressQueryBuilder = certificateProgressQueryBuilder.andWhere("DATE_FORMAT(order.orderDate, '%Y-%m-%d') <= :endDate", {
  //         endDate
  //       })
  //     }

  //     if (clinicId) {
  //       const newClinicId = clinicId.split(',')

  //       certificateProgressQueryBuilder = certificateProgressQueryBuilder.andWhere('clinic.uuid IN (:...clinicId)', {
  //         clinicId: newClinicId
  //       })
  //     }
  
  //     if (isBackdate) {
  //       certificateProgressQueryBuilder = certificateProgressQueryBuilder.andWhere('order.isBackdate = :isBackdate', {
  //         isBackdate: isBackdate === 'true' ? true : false
  //       })
  //     }
  
  //     if (medicalPackageId) {
  //       const newMedicalPackageId = medicalPackageId.split(',')

  //       certificateProgressQueryBuilder = certificateProgressQueryBuilder.andWhere('packageMedicalCheck.uuid IN (:...medicalPackageId)', {
  //         medicalPackageId
  //       })
  //     }

  //     if (paymentMethodId) {
  //       const newPaymentMethodId = paymentMethodId.split(',')

  //       certificateProgressQueryBuilder = certificateProgressQueryBuilder.andWhere('paymentMethod.uuid IN (:...paymentMethodId)', {
  //         paymentMethodId: newPaymentMethodId
  //       })
  //     }

  //     let certificateProgress = await certificateProgressQueryBuilder.getRawMany()

  //     certificateProgress = certificateProgress.map((element) => {
  //       element.total = parseInt(element.total)
  //       return element
  //     })

  //     let newCertificateProgress: object[] = [
  //       {
  //         order_status: 'paid',
  //         total: 0
  //       },
  //       {
  //         order_status: 'waiting_mcu_result',
  //         total: 0
  //       },
  //       {
  //         order_status: 'mcu_release',
  //         total: 0
  //       },
  //       {
  //         order_status: 'certificate_issued',
  //         total: 0
  //       },
  //     ]

  //     certificateProgress.forEach(element => {
  //       switch (element.order_status) {
  //         case 'paid':
  //           newCertificateProgress.splice(0, 1, element)
  //           break;          
  //         case 'waiting_mcu_result':
  //           newCertificateProgress.splice(1, 1, element)
  //           break;          
  //         case 'mcu_release':
  //           newCertificateProgress.splice(2, 1, element)
  //           break;
  //         case 'certificate_issued':
  //           newCertificateProgress.splice(3, 1, element)
  //           break;
  //         default:
  //           break;
  //       }
  //     });

  //     return {
  //       statusCode: HttpStatus.OK,
  //       message: "Berhasil mendapatkan data certificate progress overview",
  //       data: {
  //         certificateProgress: newCertificateProgress,
  //         total: certificateProgress.reduce((n, {total}) => n + total, 0)
  //       }
  //     };
  //   } catch (error) {
  //     throw error;
  //   }
  // }
}
