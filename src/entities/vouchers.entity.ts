import {
  Column,
  Entity,
  Generated,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
} from "typeorm";

@Entity({
  name: "vouchers",
})
export class Voucher {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ nullable: false, type: "varchar", length: "36" })
  @Generated("uuid")
  uuid!: string;

  @Column({
    name: 'name',
    nullable: false,
    type: "varchar",
  })
  name!: string;

  @Column({
    name: 'code',
    nullable: true,
    type: "varchar"
  })
  code!: string;

  @Column({
    name: 'description',
    nullable: true,
    type: "text"
  })
  description!: string;

  @Column({
    name: 'discount_price',
    type: 'int',
    nullable: true
  })
  discountPrice!: number;

  @Column({
    name: 'discount_percentage',
    type: 'int',
    nullable: true
  })
  discountPercentage!: number;

  @Column({
    name: 'discount_percentage_price_limit',
    type: 'int',
    nullable: true
  })
  discountPercentagePriceLimit!: number;

  @Column({
    name: 'quota',
    type: 'int',
    nullable: true
  })
  quota!: number;

  @Column({
    name: 'used_quota',
    type: 'int',
    nullable: true
  })
  usedQuota!: number;

  @Column({
    name: 'expired_at',
    type: 'timestamp',
    nullable: true
  })
  expiredAt!: Date;

  @CreateDateColumn({ name: "created_at", nullable: false, type: "timestamp" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at", nullable: true, type: "timestamp" })
  updatedAt?: Date;

  @DeleteDateColumn({ name: "deleted_at", nullable: true, type: "timestamp" })
  deletedAt?: Date;
}
