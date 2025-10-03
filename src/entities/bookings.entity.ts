import {
  Column,
  Entity,
  Generated,
  PrimaryGeneratedColumn,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToOne,
} from "typeorm";
import { VideoGeneratedStatusEnum } from "@common/enums/status.enum";
import { BookingClipDetail } from "./booking-clip-details.entity";
import { Order } from "./orders.entity";

@Entity({
  name: "bookings",
})
export class Booking {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ nullable: false, type: "varchar", length: "36" })
  @Generated("uuid")
  uuid!: string;

  @Column({
    name: 'booking_code',
    type: 'varchar',
    nullable: false
  })
  bookingCode!: string;

  @Column({
    name: 'court_id',
    type: 'bigint',
    nullable: false
  })
  courtId!: number;

  @Column({
    name: 'player_id',
    type: 'bigint',
    nullable: false
  })
  playerId!: number;

  @Column({
    name: 'start_booking_time',
    type: 'timestamp',
    nullable: false
  })
  startBookingTime!: Date;

  @Column({
    name: 'end_booking_time',
    type: 'timestamp',
    nullable: false
  })
  endBookingTime!: Date;

  @Column({
    name: 'duration',
    type: 'int',
    nullable: false
  })
  duration!: number;

  @Column({
    name: 'video_generated_status',
    type: 'enum',
    enum: VideoGeneratedStatusEnum,
    default: VideoGeneratedStatusEnum.pending,
    nullable: false
  })
  videoGeneratedStatus!: string;

  @Column({
    name: 'booking_at',
    type: 'timestamp',
    nullable: false
  })
  bookingAt!: Date;

  @CreateDateColumn({ name: "created_at", nullable: false, type: "timestamp" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at", nullable: true, type: "timestamp" })
  updatedAt?: Date;

  @DeleteDateColumn({ name: "deleted_at", nullable: true, type: "timestamp" })
  deletedAt?: Date;

  @OneToMany(() => BookingClipDetail,(bookingClipDetail) => bookingClipDetail.booking)
  bookingClipDetail: BookingClipDetail[];

  @OneToOne(() => Order, (order) => order.booking)
  order?: Order;
}
