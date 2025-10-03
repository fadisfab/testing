import { MigrationInterface, QueryRunner, Table } from "typeorm"

export class createTableOrders1758177193436 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name: 'orders',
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
                        name: 'booking_id',
                        type: 'bigint',
                        isNullable: false
                    },
                    {
                        name: 'transaction_id',
                        type: 'varchar',
                        length: '255',
                        isNullable: false,
                    },
                    {
                        name: 'voucher_id',
                        type: 'bigint',
                        isNullable: true,  
                    },
                    {
                        name: 'payment_status',
                        type: 'enum',
                        enum: [
                            'pending',
                            'completed',
                        ],
                        default: '"pending"',
                        isNullable: false
                    },
                    {
                        name: 'amount',
                        type: 'bigint',
                        isNullable: false
                    },
                    {
                        name: 'expired_at',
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
                ],
                foreignKeys: [
                    {
                        columnNames: ["booking_id"],
                        referencedColumnNames: ["id"],
                        referencedTableName: "bookings",
                        onDelete: "restrict",
                        onUpdate: "cascade",
                    },
                ]
            }),
            true,
            true
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('orders', true);
    }

}
