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
import { Venue } from "./venues.entity";
import { Package } from "./packages.entity";
import { SportTypeEnum } from "@common/enums/type.enum";

@Entity({
  name: "package_pricing_venues",
})
export class PackagePricingVenue {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({
    name: 'venue_id',
    type: 'bigint',
    nullable: false
  })
  venueId!: number;

  @Column({
    name: 'package_id',
    type: 'bigint',
    nullable: false
  })
  packageId!: number;

  @Column({
    type: 'int',
    nullable: false
  })
  price!: number;

  @Column({
    name: 'sport_type',
    type: 'enum',
    enum: SportTypeEnum,
    nullable: false
  })
  sportType!: string;

  @CreateDateColumn({ name: "created_at", nullable: false, type: "timestamp" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at", nullable: true, type: "timestamp" })
  updatedAt?: Date;

  @DeleteDateColumn({ name: "deleted_at", nullable: true, type: "timestamp" })
  deletedAt?: Date;

  @ManyToOne(() => Venue, (venue) => venue.packagePricingVenue)
  @JoinColumn({ name: "venue_id" })
  venue?: Venue;

  @ManyToOne(() => Package, (packages) => packages.packagePricingVenue)
  @JoinColumn({ name: "package_id" })
  package?: Package;
}
