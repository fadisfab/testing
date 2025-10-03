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
} from "typeorm";
import { BookingClipDetail } from "./booking-clip-details.entity";

@Entity({
  name: "clips",
})
export class Clip {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ nullable: false, type: "varchar", length: "36" })
  @Generated("uuid")
  uuid!: string;

  @Column({
    name: 'path',
    type: "text",
    nullable: false,
  })
  path!: string;

  @Column({
    name: 'thumbnail',
    type: "text",
    nullable: false,
  })
  thumbnail!: string;

  @Column({
    name: 'duration',
    type: 'int',
    nullable: false
  })
  duration!: number;

  @CreateDateColumn({ name: "created_at", nullable: false, type: "timestamp" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at", nullable: true, type: "timestamp" })
  updatedAt?: Date;

  @DeleteDateColumn({ name: "deleted_at", nullable: true, type: "timestamp" })
  deletedAt?: Date;

  @OneToMany(() => BookingClipDetail,(bookingClipDetail) => bookingClipDetail.clip)
  bookingClipDetail: BookingClipDetail[];
}
