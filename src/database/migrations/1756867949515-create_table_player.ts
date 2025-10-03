import { MigrationInterface, QueryRunner, Table } from "typeorm"

export class createTablePlayer1756867949515 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name: 'players',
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
                        isNullable: true
                    },
                    {
                        name: 'phone_number',
                        type: 'varchar',
                        length: '16',
                        isNullable: true,
                    },
                    {
                        name: 'address',
                        type: 'varchar',
                        length: '255',
                        isNullable: true,
                    },
                    {
                        name: "profile_picture",
                        type: "varchar",
                        length: "36",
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
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('players', true);
    }

}
