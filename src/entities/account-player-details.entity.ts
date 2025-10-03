import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  JoinColumn,
  OneToOne,
} from "typeorm";
import { Account } from "./accounts.entity";
import { Player } from "./players.entity";

@Entity({
  name: "account_player_details",
})
export class AccountPlayerDetail {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({
    name: 'account_id',
    type: 'bigint',
    nullable: false
  })
  accountId!: number;

  @Column({
    name: 'player_id',
    type: 'bigint',
    nullable: false
  })
  playerId!: number;

  @CreateDateColumn({ name: "created_at", nullable: false, type: "timestamp" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at", nullable: true, type: "timestamp" })
  updatedAt?: Date;

  @DeleteDateColumn({ name: "deleted_at", nullable: true, type: "timestamp" })
  deletedAt?: Date;

  @OneToOne(() => Account)
  @JoinColumn({ name: "account_id" })
  account?: Account;

  @OneToOne(() => Player)
  @JoinColumn({ name: "player_id" })
  player?: Player;
}
