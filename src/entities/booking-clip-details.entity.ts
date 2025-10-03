import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { Booking } from "./bookings.entity";
import { Clip } from "./clips.entity";

@Entity({
  name: "booking_clip_details",
})
export class BookingClipDetail {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({
    name: 'booking_id',
    type: 'bigint',
    nullable: false
  })
  bookingId!: number;
  
  @Column({
    name: 'clip_id',
    type: 'bigint',
    nullable: false
  })
  clipId!: number;

  @CreateDateColumn({ name: "created_at", nullable: false, type: "timestamp" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at", nullable: true, type: "timestamp" })
  updatedAt?: Date;

  @DeleteDateColumn({ name: "deleted_at", nullable: true, type: "timestamp" })
  deletedAt?: Date;
  
  @ManyToOne(() => Booking, (booking) => booking.bookingClipDetail)
  @JoinColumn({ name: "booking_id" })
  booking!: Booking;

  @ManyToOne(() => Clip, (clip) => clip.bookingClipDetail)
  @JoinColumn({ name: "clip_id" })
  clip!: Clip;
}
