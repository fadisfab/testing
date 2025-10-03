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
import { Owner } from "./owners.entity";

@Entity({
  name: "owner_venue_details",
})
export class OwnerVenueDetail {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({
    name: 'owner_id',
    type: 'bigint',
    nullable: false
  })
  ownerId!: number;
  
  @Column({
    name: 'venue_id',
    type: 'bigint',
    nullable: false
  })
  venueId!: number;

  @CreateDateColumn({ name: "created_at", nullable: false, type: "timestamp" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at", nullable: true, type: "timestamp" })
  updatedAt?: Date;

  @DeleteDateColumn({ name: "deleted_at", nullable: true, type: "timestamp" })
  deletedAt?: Date;
  
  @ManyToOne(() => Owner, (owner) => owner.ownerVenueDetail)
  @JoinColumn({ name: "owner_id" })
  owner?: Owner;

  @ManyToOne(() => Venue, (venue) => venue.ownerVenueDetail)
  @JoinColumn({ name: "venue_id" })
  venue?: Venue;
}
