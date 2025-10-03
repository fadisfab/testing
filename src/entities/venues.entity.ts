import {
  Column,
  Entity,
  Unique,
  Generated,
  PrimaryGeneratedColumn,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToOne,
  JoinColumn,
} from "typeorm";
import { VenueCourtDetail } from "./venue-court-details.entity";
import { OwnerVenueDetail } from "./owner-venue-details.entity";
import { PackagePricingVenue } from "./package-pricing-venues.entity";
import { Regencies } from "./regencies.entity";
import { Attachments } from "./attachments.entity";

@Entity({
  name: "venues",
})
export class Venue {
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
    nullable: false,
    type: "text",
  })
  description!: string;

  @Column({
    name: 'phone_number',
    type: 'varchar',
    length: '16',
    nullable: false
  })
  phoneNumber!: string;

  @Column({
    name: 'regency_id',
    type: 'bigint',
    nullable: false
  })
  regencyId!: number;

  @Column({
    type: 'varchar',
    length: '255',
    nullable: false
  })
  address!: string;

  @Column({
    name: 'banner_id',
    type: 'bigint',
    nullable: false
  })
  bannerId!: number;

  @Column({
    name: 'cover_id',
    type: 'bigint',
    nullable: false
  })
  coverId!: number;

  @Column({
    name: 'website',
    type: 'text',
    nullable: true
  })
  website!: string;

  @CreateDateColumn({ name: "created_at", nullable: false, type: "timestamp" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at", nullable: true, type: "timestamp" })
  updatedAt?: Date;

  @DeleteDateColumn({ name: "deleted_at", nullable: true, type: "timestamp" })
  deletedAt?: Date;
  
  @OneToMany(
    () => OwnerVenueDetail,
    (ownerVenueDetail) => ownerVenueDetail.venue
  )
  ownerVenueDetail?: OwnerVenueDetail[];

  @OneToMany(
    () => VenueCourtDetail,
    (venueCourtDetail) => venueCourtDetail.venue
  )
  venueCourtDetail?: VenueCourtDetail[];

  @OneToMany(
    () => PackagePricingVenue,
    (packagePricingVenue) => packagePricingVenue.venue
  )
  packagePricingVenue?: PackagePricingVenue[];

  @OneToOne(() => Regencies)
  @JoinColumn({ name: "regency_id" })
  regency?: Regencies;

  @OneToOne(() => Attachments)
  @JoinColumn({ name: "banner_id" })
  banner?: Attachments;

  @OneToOne(() => Attachments)
  @JoinColumn({ name: "cover_id" })
  cover?: Attachments;
}
