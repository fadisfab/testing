import { MigrationInterface, QueryRunner, Table } from "typeorm"

export class createTablePackagePricingVenues1756872019934 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name: 'package_pricing_venues',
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
                        name: 'package_id',
                        type: 'bigint',
                        isNullable: false
                    },
                    {
                        name: 'price',
                        type: 'int',
                        length: '16',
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
                        columnNames: ["package_id"],
                        referencedColumnNames: ["id"],
                        referencedTableName: "packages",
                        onDelete: "restrict",
                        onUpdate: "cascade",
                    },
                ],
            }),
            true,
            true
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('package_pricing_venues', true);
    }

}
