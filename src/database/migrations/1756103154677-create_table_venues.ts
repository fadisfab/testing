import { MigrationInterface, QueryRunner, Table } from "typeorm"

export class createTableVenues1756103154677 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name: 'venues',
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
                        name: 'name',
                        type: 'varchar',
                        length: '255',
                        isNullable: false,
                    },
                    {
                        name: 'description',
                        type: 'text',
                        isNullable: true,
                    },
                    {
                        name: 'phone_number',
                        type: 'varchar',
                        length: '16',
                        isNullable: false
                    },
                    {
                        name: 'regency_id',
                        type: 'bigint',
                        isNullable: false
                    },
                    {
                        name: 'address',
                        type: 'varchar',
                        length: '255',
                        isNullable: false,
                    },
                    {
                        name: 'banner',
                        type: 'varchar',
                        length: '36',
                        isNullable: false,
                    },
                    {
                        name: 'cover',
                        type: 'varchar',
                        length: '36',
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
            })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('venues', true);
    }

}
