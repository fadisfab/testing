import { MigrationInterface, QueryRunner, Table } from "typeorm"

export class createTableOwners1756096471837 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name: 'owners',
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
                        name: 'first_name',
                        type: 'varchar',
                        length: '80',
                        isNullable: false,
                    },
                    {
                        name: 'last_name',
                        type: 'varchar',
                        length: '80',
                        isNullable: false,
                    },
                    {
                        name: 'gender',
                        type: 'enum',
                        enum: [
                            'male',
                            'female'
                        ],
                        isNullable: false
                    },
                    {
                        name: 'phone_number',
                        type: 'varchar',
                        length: '16',
                        isNullable: false,
                    },
                    {
                        name: 'address',
                        type: 'varchar',
                        length: '255',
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
            })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('owners', true);
    }

}
