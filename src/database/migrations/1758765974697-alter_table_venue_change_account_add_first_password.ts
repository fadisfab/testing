import { MigrationInterface, QueryRunner, TableColumn } from "typeorm"

export class alterTableVenueChangeAccountAddFirstPassword1758765974697 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.addColumn(
            'accounts',
            new TableColumn({
                name: 'first_password',
                type: 'varchar',
                isNullable: true
            })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropColumn(
            'accounts',
            'first_password'
        );
    }

}
