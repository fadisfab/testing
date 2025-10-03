import {
  Column,
  Entity,
  Unique,
  Generated,
  BeforeInsert,
  PrimaryGeneratedColumn,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  BeforeUpdate,
} from "typeorm";
import { genSalt, hash } from "bcrypt";
import { RoleEnum } from "@common/enums/role.enum";
import { SignInEnum } from "@common/enums/general.enum";

@Entity({
  name: "accounts",
})
export class Account {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({
    nullable: false, 
    type: "varchar", 
    length: "36"
  })
  @Generated("uuid")
  uuid!: string;

  @Column({
    nullable: true,
    type: "varchar",
    length: "50",
    unique: true,
  })
  @Unique("username", ["username"])
  username!: string;

  @Column({
    nullable: true,
    type: "varchar",
    length: "80",
  })
  email!: string;

  @Column({
    nullable: true,
    type: "varchar",
    length: "255",
  })
  password!: string;

  @Column({
    name: 'refresh_token',
    type: "varchar",
    length: '255',
    nullable: true,
  })
  refreshToken!: string;

  @Column({
    type: "enum",
    enum: RoleEnum,
    nullable: false,
  })
  role!: RoleEnum;

  @Column({
    name: "active_status",
    nullable: false,
    type: "tinyint",
    default: 1,
  })
  activeStatus!: boolean;

  @Column({
    name: 'signup_by',
    nullable: false,
    type: 'enum',
    enum: SignInEnum
  })
  signupBy: string;

  @Column({
    name: 'first_password',
    type: 'varchar',
    nullable: true,
  })
  firstPassword!: string;

  @CreateDateColumn({ name: "created_at", nullable: false, type: "timestamp" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at", nullable: true, type: "timestamp" })
  updatedAt?: Date;

  @DeleteDateColumn({ name: "deleted_at", nullable: true, type: "timestamp" })
  deletedAt?: Date;

  @BeforeInsert()
  @BeforeUpdate()
  async hashPassword() {
    if (this.password) {
      const salt = await genSalt(10);
      const hashPassword = await hash(this.password, salt);
      this.password = hashPassword;
    }
  }
}
