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
import { Owner } from "./owners.entity";

@Entity({
  name: "account_owner_details",
})
export class AccountOwnerDetail {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({
    name: 'account_id',
    type: 'bigint',
    nullable: false
  })
  accountId!: number;

  @Column({
    name: 'owner_id',
    type: 'bigint',
    nullable: false
  })
  ownerId!: number;

  @CreateDateColumn({ name: "created_at", nullable: false, type: "timestamp" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at", nullable: true, type: "timestamp" })
  updatedAt?: Date;

  @DeleteDateColumn({ name: "deleted_at", nullable: true, type: "timestamp" })
  deletedAt?: Date;

  @OneToOne(() => Account)
  @JoinColumn({ name: "account_id" })
  account?: Account;

  @OneToOne(() => Owner)
  @JoinColumn({ name: "owner_id" })
  owner?: Owner;
}
