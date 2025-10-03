import {
  Column,
  Entity,
  Unique,
  Generated,
  BeforeInsert,
  PrimaryGeneratedColumn,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToOne,
  JoinColumn,
} from "typeorm";
import { PaymentStatusEnum } from "@common/enums/status.enum";
import { Booking } from "./bookings.entity";

@Entity({
  name: "orders",
})
export class Order {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ nullable: false, type: "varchar", length: "36" })
  @Generated("uuid")
  uuid!: string;

  @Column({
    name: 'booking_id',
    type: 'bigint',
    nullable: false,
  })
  bookingId!: number;

  @Column({
    name: 'transaction_id',
    type: 'varchar',
    length: '255',
    nullable: false
  })
  @Generated('uuid')
  transactionId: string;

  @Column({
    name: 'voucher_id',
    type: 'bigint',
    nullable: false,
  })
  voucherId!: number;

  @Column({
    name: 'payment_status',
    type: 'enum',
    enum: PaymentStatusEnum,
    default: PaymentStatusEnum.pending,
    nullable: false
  })
  paymentStatus!: string;

  @Column({
    name: 'amount',
    type: 'bigint',
    nullable: false
  })
  amount!: number;

  @Column({
    name: 'expired_at',
    type: 'timestamp',
    nullable: false, 
  })
  expiredAt!: Date;

  @CreateDateColumn({ name: "created_at", nullable: false, type: "timestamp" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at", nullable: true, type: "timestamp" })
  updatedAt?: Date;

  @DeleteDateColumn({ name: "deleted_at", nullable: true, type: "timestamp" })
  deletedAt?: Date;

  @OneToOne(() => Booking, (booking) => booking.order)
  @JoinColumn({ name: 'booking_id' })
  booking?: Booking;

}
