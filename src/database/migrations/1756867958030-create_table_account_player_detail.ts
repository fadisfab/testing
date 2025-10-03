import { MigrationInterface, QueryRunner, Table } from "typeorm"

export class createTableAccountPlayerDetail1756867958030 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name: 'account_player_details',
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
                        name: 'player_id',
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
                        columnNames: ["player_id"],
                        referencedColumnNames: ["id"],
                        referencedTableName: "players",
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
        await queryRunner.dropTable('account_player_details', true);
    }

}
