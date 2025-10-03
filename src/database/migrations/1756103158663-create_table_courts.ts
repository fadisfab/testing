import { MigrationInterface, QueryRunner, Table } from "typeorm"

export class createTableCourts1756103158663 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name: 'courts',
                columns: [
                    {
                        name: "id",
                        type: "bigint",
                        generationStrategy: "increment",
                        isGenerated: true,
                        isPrimary: true,
                    },
                    {
                        name: "uuid",
                        type: "varchar",
                        length: "36",
                        isNullable: false,
                    },
                    {
                        name: 'name',
                        type: 'varchar',
                        length: '255',
                        isNullable: false,
                    },
                    {
                        name: 'width',
                        type: 'integer',
                        length: '8',
                        isNullable: false,
                    },
                    {
                        name: 'height',
                        type: 'integer',
                        length: '8',
                        isNullable: false,
                    },
                    {
                        name: "sport_type",
                        type: "enum",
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
                        isNullable: false,
                    },
                    {
                        name: "field_type",
                        type: "enum",
                        enum: [
                            "synthetic grass",
                            "rubber",
                            "vinyl",
                            "interlock",
                            "wood",
                            "concrete",
                            "floor",
                            "hybrid grass",
                            "other",
                        ],
                        isNullable: false,
                    },
                    {
                        name: 'description',
                        type: 'text',
                        isNullable: true,
                    },
                    {
                        name: 'cover',
                        type: 'varchar',
                        length: '36',
                        isNullable: false,
                    },
                    {
                        name: "active_status",
                        type: "tinyint",
                        length: "1",
                        default: 1,
                        isNullable: false,
                    },
                    {
                        name: "created_at",
                        type: "timestamp",
                        isNullable: false,
                        default: "current_timestamp()",
                    },
                    {
                        name: "updated_at",
                        type: "timestamp",
                        isNullable: true,
                        onUpdate: "current_timestamp()",
                    },
                    {
                        name: "deleted_at",
                        type: "timestamp",
                        isNullable: true,
                    }
                ]
            })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('courts', true);
    }

}
