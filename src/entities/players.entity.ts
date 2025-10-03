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
import { AccountPlayerDetail } from "./account-player-details.entity";

@Entity({
  name: "players",
})
export class Player {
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
    nullable: true
  })
  gender!: string;

  @Column({
    name: 'phone_number',
    type: 'varchar',
    length: '16',
    nullable: true
  })
  phoneNumber!: string;

  @Column({
    type: 'varchar',
    length: '255',
    nullable: false
  })
  address!: string;

  @Column({ 
    name: 'profile_picture',
    nullable: true, 
    type: "varchar", 
    length: "36" 
  })
  profilePicture!: string;

  @CreateDateColumn({ name: "created_at", nullable: false, type: "timestamp" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at", nullable: true, type: "timestamp" })
  updatedAt?: Date;

  @DeleteDateColumn({ name: "deleted_at", nullable: true, type: "timestamp" })
  deletedAt?: Date;

  @OneToMany(
    () => AccountPlayerDetail,
    (accountPlayerDetail) => accountPlayerDetail.player
  )
  accountPlayerDetail?: AccountPlayerDetail;
}
