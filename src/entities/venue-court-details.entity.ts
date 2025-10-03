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
import { Court } from "./courts.entity";

@Entity({
  name: "venue_court_details",
})
export class VenueCourtDetail {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({
    name: 'venue_id',
    type: 'bigint',
    nullable: false
  })
  venueId!: number;

  @Column({
    name: 'court_id',
    type: 'bigint',
    nullable: false
  })
  courtId!: number;

  @CreateDateColumn({ name: "created_at", nullable: false, type: "timestamp" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at", nullable: true, type: "timestamp" })
  updatedAt?: Date;

  @DeleteDateColumn({ name: "deleted_at", nullable: true, type: "timestamp" })
  deletedAt?: Date;

  @ManyToOne(() => Venue, (venue) => venue.venueCourtDetail)
  @JoinColumn({ name: "venue_id" })
  venue?: Venue;

  @ManyToOne(() => Court, (court) => court.venueCourtDetail)
  @JoinColumn({ name: "court_id" })
  court?: Court;
}
