import { MigrationInterface, QueryRunner, Table } from "typeorm"

export class createTableOwnerVenueDetails1756434237783 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name: 'owner_venue_details',
                columns: [
                    {
                        name: "id",
                        type: "bigint",
                        generationStrategy: "increment",
                        isGenerated: true,
                        isPrimary: true,
                    },
                    {
                        name: 'owner_id',
                        type: 'bigint',
                        isNullable: false
                    },
                    {
                        name: 'venue_id',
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
                        columnNames: ["owner_id"],
                        referencedColumnNames: ["id"],
                        referencedTableName: "owners",
                        onDelete: "restrict",
                        onUpdate: "cascade",
                    },
                    {
                        columnNames: ["venue_id"],
                        referencedColumnNames: ["id"],
                        referencedTableName: "venues",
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
        await queryRunner.dropTable('owner_venue_details', true);
    }

}
