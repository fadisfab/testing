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
import { RoleEnum } from "@common/enums/role.enum";
import { FieldTypeEnum, SportTypeEnum } from "@common/enums/type.enum";
import { VenueCourtDetail } from "./venue-court-details.entity";

@Entity({
  name: "courts",
})
export class Court {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ nullable: false, type: "varchar", length: "36" })
  @Generated("uuid")
  uuid!: string;

  @Column({
    nullable: false,
    type: "varchar",
    length: "255",
  })
  name!: string;

  @Column({
    type: 'integer',
    nullable: false
  })
  width!: number;

  @Column({
    type: 'integer',
    nullable: false
  })
  height!: number;

  @Column({
    name: 'sport_type',
    type: 'enum',
    enum: SportTypeEnum,
    nullable: false
  })
  sportType!: string;

  @Column({
    name: 'field_type',
    type: 'enum',
    enum: FieldTypeEnum,
    nullable: false
  })
  fieldType!: string;

  @Column({
    nullable: false,
    type: "text",
  })
  description!: string;

  @Column({
    type: 'varchar',
    length: '36',
    nullable: true
  })
  cover!: string;

  @Column({
    name: 'active_status',
    type: 'boolean',
    nullable: false
  })
  activeStatus!: boolean;

  @CreateDateColumn({ name: "created_at", nullable: false, type: "timestamp" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at", nullable: true, type: "timestamp" })
  updatedAt?: Date;

  @DeleteDateColumn({ name: "deleted_at", nullable: true, type: "timestamp" })
  deletedAt?: Date;

  @OneToMany(
    () => VenueCourtDetail,
    (venueCourtDetail) => venueCourtDetail.venue
  )
  venueCourtDetail?: VenueCourtDetail[];
}
