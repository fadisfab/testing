import { MigrationInterface, QueryRunner, Table } from "typeorm"

export class createTableVouchers1757570478491 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name: 'vouchers',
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
                        name: "name",
                        type: "varchar",
                        isNullable: false,
                    },
                    {
                        name: "discount_price",
                        type: "int",
                        isNullable: true,
                    },
                    {
                        name: "discount_percentage",
                        type: "int",
                        isNullable: true,
                    },
                    {
                        name: "discount_percentage_price_limit",
                        type: "int",
                        isNullable: true,
                    },
                    {
                        name: "quota",
                        type: "int",
                        isNullable: true,
                    },
                    {
                        name: "used_quota",
                        type: "int",
                        isNullable: true,
                    },
                    {
                        name: "expired_at",
                        type: "timestamp",
                        isNullable: true,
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
            true,
            true
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('vouchers');
    }

}
