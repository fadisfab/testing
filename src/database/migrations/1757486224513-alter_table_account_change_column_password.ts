import { MigrationInterface, QueryRunner, TableColumn } from "typeorm"

export class alterTableAccountChangeColumnPassword1757486224513 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.changeColumn(
            'accounts',
            'password',
            new TableColumn({
                name: "password",
                type: "varchar",
                length: "255",
                isNullable: true,
            })
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.changeColumn(
            'accounts',
            'password',
            new TableColumn({
                name: "password",
                type: "varchar",
                length: "255",
                isNullable: false,
            })
        )
    }

}
