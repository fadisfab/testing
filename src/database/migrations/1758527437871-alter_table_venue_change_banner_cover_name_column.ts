import { VenueService } from "@modules/super-admin/data-master/services/venue.service"
import { MigrationInterface, QueryRunner, TableColumn } from "typeorm"

export class alterTableVenueChangeBannerCoverNameColumn1758527437871 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.changeColumns(
            'venues',
            [
                {
                    oldColumn: new TableColumn({
                        name: 'banner',
                        type: 'varchar',
                        length: '36',
                        isNullable: true,
                    }),
                    newColumn: new TableColumn({
                        name: 'banner_id',
                        type: 'bigint',
                        isNullable: true,
                    })
                },
                {
                    oldColumn: new TableColumn({
                        name: 'cover',
                        type: 'varchar',
                        length: '36',
                        isNullable: true,
                    }),
                    newColumn: new TableColumn({
                        name: 'cover_id',
                        type: 'bigint',
                        isNullable: true,
                    })
                },
            ]
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.changeColumns(
            'venues',
            [
                {
                    oldColumn: new TableColumn({
                        name: 'banner_id',
                        type: 'bigint',
                        isNullable: true,
                    }),
                    newColumn: new TableColumn({
                        name: 'banner',
                        type: 'varchar',
                        length: '36',
                        isNullable: true,
                    }),
                },
                {
                    oldColumn: new TableColumn({
                        name: 'cover_id',
                        type: 'bigint',
                        isNullable: true,
                    }),
                    newColumn: new TableColumn({
                        name: 'cover',
                        type: 'varchar',
                        length: '36',
                        isNullable: true,
                    }),
                },
            ]
        );
        
    }

}
