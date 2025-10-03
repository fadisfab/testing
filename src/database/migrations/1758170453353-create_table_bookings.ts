import { MigrationInterface, QueryRunner, Table } from "typeorm"

export class createTableBookings1758170453353 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name: 'bookings',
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
                        name: 'booking_code',
                        type: 'varchar',
                        isNullable: false
                    },
                    {
                        name: 'court_id',
                        type: 'bigint',
                        isNullable: false
                    },
                    {
                        name: 'player_id',
                        type: 'bigint',
                        isNullable: false
                    },  
                    {
                        name: 'start_booking_time',
                        type: "timestamp",
                        isNullable: false,
                    },
                    {
                        name: 'end_booking_time',
                        type: "timestamp",
                        isNullable: false,
                    },
                    {
                        name: 'duration',
                        type: 'int',
                        isNullable: false
                    },
                    {
                        name: 'video_generated_status',
                        type: 'enum',
                        enum: [
                            'pending',
                            'completed'
                        ],
                        default: '"pending"',
                        isNullable: false
                    },
                    {
                        name: 'booking_at',
                        type: "timestamp",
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
                ]
            }),
            true,
            true
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('bookings', true);
    }

}
