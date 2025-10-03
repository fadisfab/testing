import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateAccountTable1674059942175 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: "accounts",
        columns: [
          {
            name: "id",
            type: "bigint",
            generationStrategy: "increment",
            isGenerated: true,
            isPrimary: true,
          },
          {
            name: "uuid",
            type: "varchar",
            length: "36",
            isNullable: false,
          },
          {
            name: "username",
            type: "varchar",
            isUnique: true,
            length: "50",
            isNullable: true,
          },
          {
            name: "email",
            type: "varchar",
            length: "80",
            isNullable: true,
          },
          {
            name: "password",
            type: "varchar",
            length: "255",
            isNullable: false,
          },
          {
            name: "refresh_token",
            type: "varchar",
            length: "255",
            isNullable: true,
          },
          {
            name: "role",
            type: "enum",
            enum: [
              "SUPER_ADMIN",
              "OWNER",
              "PLAYER",
            ],
            isNullable: false,
          },
          {
            name: "active_status",
            type: "tinyint",
            length: "1",
            default: 1,
            isNullable: false,
          },
          {
            name: "created_at",
            type: "timestamp",
            isNullable: false,
            default: "current_timestamp()",
          },
          {
            name: "updated_at",
            type: "timestamp",
            isNullable: true,
            onUpdate: "current_timestamp()",
          },
          {
            name: "deleted_at",
            type: "timestamp",
            isNullable: true,
          }
        ],
      }),
      true
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    queryRunner.dropTable("accounts");
  }
}
