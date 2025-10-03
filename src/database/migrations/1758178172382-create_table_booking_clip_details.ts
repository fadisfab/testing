import { MigrationInterface, QueryRunner, Table } from "typeorm"

export class createTableBookingClipDetails1758178172382 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name: 'booking_clip_details',
                columns: [
                    {
                        name: "id",
                        type: "bigint",
                        generationStrategy: "increment",
                        isGenerated: true,
                        isPrimary: true,
                    },
                    {
                        name: 'booking_id',
                        type: 'bigint',
                        isNullable: false
                    },
                    {
                        name: 'clip_id',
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
                        columnNames: ["booking_id"],
                        referencedColumnNames: ["id"],
                        referencedTableName: "bookings",
                        onDelete: "restrict",
                        onUpdate: "cascade",
                    },
                    {
                        columnNames: ["clip_id"],
                        referencedColumnNames: ["id"],
                        referencedTableName: "clips",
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
        await queryRunner.dropTable('booking_clip_details', true);
    }

}
