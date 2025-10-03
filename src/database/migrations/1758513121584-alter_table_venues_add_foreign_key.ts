import { MigrationInterface, QueryRunner, TableColumn, TableForeignKey } from "typeorm"

export class alterTableVenuesAddForeignKey1758513121584 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.changeColumn(
            'venues',
            'regency_id',
            new TableColumn({
                name: 'regency_id',
                type: 'int',
                isNullable: false
            })
        );

        await queryRunner.createForeignKey(
            'venues',
            new TableForeignKey({
                name: 'fk_regencies',
                columnNames: ["regency_id"],
                referencedColumnNames: ["id"],
                referencedTableName: "regencies",
                onDelete: "restrict",
                onUpdate: "cascade",
            })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropForeignKey(
            'venues',
            'fk_regencies'
        );
    }

}
