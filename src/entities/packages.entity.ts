import {
  Column,
  Entity,
  Generated,
  PrimaryGeneratedColumn,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
} from "typeorm";
import { PackagePricingVenue } from "./package-pricing-venues.entity";

@Entity({
  name: "packages",
})
export class Package {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ nullable: false, type: "varchar", length: "36" })
  @Generated("uuid")
  uuid!: string;
  
  @Column({
    name: 'time_period',
    type: 'int',
    nullable: false
  })
  timePeriod!: number;

  @CreateDateColumn({ name: "created_at", nullable: false, type: "timestamp" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at", nullable: true, type: "timestamp" })
  updatedAt?: Date;

  @DeleteDateColumn({ name: "deleted_at", nullable: true, type: "timestamp" })
  deletedAt?: Date;

  @OneToMany(
    () => PackagePricingVenue,
    (packagePricingVenue) => packagePricingVenue.package
  )
  packagePricingVenue?: PackagePricingVenue[];
}
