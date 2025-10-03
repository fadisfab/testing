import { MigrationInterface, QueryRunner, TableColumn } from "typeorm"

export class alterTablePlayerChangeColumnProfilePicture1757487233566 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.changeColumn(
            'players',
            'profile_picture',
            new TableColumn({
                name: "profile_picture",
                type: "text",
                isNullable: true,
            })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.changeColumn(
            'players',
            'profile_picture',
            new TableColumn({
                name: "profile_picture",
                type: "varchar",
                length: "36",
                isNullable: true,
            })
        );
    }

}
