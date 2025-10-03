import { MigrationInterface, QueryRunner, TableColumn } from "typeorm"

export class alterTableCourtChangeDefaultCover1758523839475 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.changeColumn(
            'courts',
            'cover',
            new TableColumn({
                name: 'cover',
                type: 'varchar',
                length: '36',
                isNullable: true,
            })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.changeColumn(
            'courts',
            'cover',
            new TableColumn({
                name: 'cover',
                type: 'varchar',
                length: '36',
                isNullable: false,
            })
        );
    }

}
