import { MigrationInterface, QueryRunner, TableColumn } from "typeorm"

export class alterTableClipAddThumbnail1758862341139 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.addColumn(
            'clips',
            new TableColumn({
                name: 'thumbnail',
                type: 'text',
                isNullable: false,
            })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropColumn(
            'clips',
            'thumbnail'
        );
    }

}
