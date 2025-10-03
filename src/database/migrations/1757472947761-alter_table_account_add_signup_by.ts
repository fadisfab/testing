import { MigrationInterface, QueryRunner, TableColumn } from "typeorm"

export class alterTableAccountAddSignupBy1757472947761 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.addColumn(
            'accounts',
            new TableColumn({
                name: 'signup_by',
                type: 'enum',
                enum: [
                    'EMAIL',
                    'GMAIL'
                ],
                default: '"EMAIL"',
                isNullable: false
            })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropColumn(
            'accounts',
            'signup_by'
        )
    }

}
