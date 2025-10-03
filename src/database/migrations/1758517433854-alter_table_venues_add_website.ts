import { MigrationInterface, QueryRunner, TableColumn } from "typeorm"

export class alterTableVenuesAddWebsite1758517433854 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.addColumn(
            'venues',
            new TableColumn({
                name: 'website',
                type: 'text',
                isNullable: true
            })
        );

        await queryRunner.changeColumns(
            'venues',
            [
                {
                    oldColumn: new TableColumn({
                        name: 'phone_number',
                        type: 'varchar',
                        length: '16',
                        isNullable: false
                    }),
                    newColumn: new TableColumn({
                        name: 'phone_number',
                        type: 'varchar',
                        length: '16',
                        isNullable: true
                    })
                },
                {
                    oldColumn: new TableColumn({
                        name: 'banner',
                        type: 'varchar',
                        length: '36',
                        isNullable: false
                    }),
                    newColumn: new TableColumn({
                        name: 'banner',
                        type: 'varchar',
                        length: '36',
                        isNullable: true
                    })
                },
                {
                    oldColumn: new TableColumn({
                        name: 'cover',
                        type: 'varchar',
                        length: '36',
                        isNullable: false
                    }),
                    newColumn: new TableColumn({
                        name: 'cover',
                        type: 'varchar',
                        length: '36',
                        isNullable: true
                    })
                },
            ]
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
