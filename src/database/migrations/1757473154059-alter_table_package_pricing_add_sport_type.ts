import { MigrationInterface, QueryRunner, TableColumn } from "typeorm"

export class alterTablePackagePricingAddSportType1757473154059 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.addColumn(
            'package_pricing_venues',
            new TableColumn({
                name: 'sport_type',
                type: 'enum',
                enum: [
                    "sepak bola",
                    "mini soccer",
                    "futsal",
                    "bulu tangkis",
                    "bola basket",
                    "tenis",
                    "bola voli",
                    "baseball",
                    "padel",
                    "bola tangan",
                    "softball",
                    "tenis meja",
                    "other",
                ],
                isNullable: true
            })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropColumn(
            'package_pricing_venues',
            'sport_type'
        );
    }

}
