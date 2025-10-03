import { GenderEnum } from "@common/enums/gender.enum";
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
import { OwnerVenueDetail } from "./owner-venue-details.entity";

@Entity({
  name: "owners",
})
export class Owner {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ nullable: false, type: "varchar", length: "36" })
  @Generated("uuid")
  uuid!: string;
  
  @Column({
    name: 'first_name',
    type: 'varchar',
    length: '80',
    nullable: false
  })
  firstName!: string;

  @Column({
    name: 'last_name',
    type: 'varchar',
    length: '80',
    nullable: false
  })
  lastName!: string;

  @Column({
    type: 'enum',
    enum: GenderEnum,
    nullable: false
  })
  gender!: string;

  @Column({
    name: 'phone_number',
    type: 'varchar',
    length: '14',
    nullable: true
  })
  phoneNumber!: string;

  @Column({
    type: 'varchar',
    length: '255',
    nullable: false
  })
  address!: string;

  @CreateDateColumn({ name: "created_at", nullable: false, type: "timestamp" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at", nullable: true, type: "timestamp" })
  updatedAt?: Date;

  @DeleteDateColumn({ name: "deleted_at", nullable: true, type: "timestamp" })
  deletedAt?: Date;

  @OneToMany(
    () => OwnerVenueDetail,
    (ownerVenueDetail) => ownerVenueDetail.owner
  )
  ownerVenueDetail?: OwnerVenueDetail[];
}
