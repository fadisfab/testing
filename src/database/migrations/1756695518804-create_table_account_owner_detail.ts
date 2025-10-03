import { MigrationInterface, QueryRunner, Table } from "typeorm"

export class createTableAccountOwnerDetail1756695518804 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name: 'account_owner_details',
                columns: [
                    {
                        name: "id",
                        type: "bigint",
                        generationStrategy: "increment",
                        isGenerated: true,
                        isPrimary: true,
                    },
                    {
                        name: 'account_id',
                        type: 'bigint',
                        isNullable: false
                    },
                    {
                        name: 'owner_id',
                        type: 'bigint',
                        isNullable: false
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
                foreignKeys: [
                    {
                        columnNames: ["account_id"],
                        referencedColumnNames: ["id"],
                        referencedTableName: "accounts",
                        onDelete: "restrict",
                        onUpdate: "cascade",
                    },
                    {
                        columnNames: ["owner_id"],
                        referencedColumnNames: ["id"],
                        referencedTableName: "owners",
                        onDelete: "restrict",
                        onUpdate: "cascade",
                    },
                ],
            }),
            true,
            true
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('account_owner_details', true);
    }

}
