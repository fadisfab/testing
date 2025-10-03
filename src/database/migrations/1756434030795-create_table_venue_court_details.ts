import { MigrationInterface, QueryRunner, Table } from "typeorm"

export class createTableVenueCourtDetails1756434030795 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name: 'venue_court_details',
                columns: [
                    {
                        name: "id",
                        type: "bigint",
                        generationStrategy: "increment",
                        isGenerated: true,
                        isPrimary: true,
                    },
                    {
                        name: 'venue_id',
                        type: 'bigint',
                        isNullable: false
                    },
                    {
                        name: 'court_id',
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
                        columnNames: ["venue_id"],
                        referencedColumnNames: ["id"],
                        referencedTableName: "venues",
                        onDelete: "restrict",
                        onUpdate: "cascade",
                    },
                    {
                        columnNames: ["court_id"],
                        referencedColumnNames: ["id"],
                        referencedTableName: "courts",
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
        await queryRunner.dropTable('venue_court_details', true)
    }

}
