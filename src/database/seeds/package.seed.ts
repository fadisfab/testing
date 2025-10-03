import { DataSource } from "typeorm";
import { Package } from "@entities/packages.entity";
import { Seeder, SeederFactoryManager } from "typeorm-extension";

export default class PackageSeed implements Seeder {
  public async run(
    dataSource: DataSource,
    seederFactoryManager: SeederFactoryManager
  ): Promise<void> {
    try {
      const packageFactory = seederFactoryManager.get(Package);
      const packageRepository = dataSource.getRepository(Package);

      await dataSource.transaction(async manager => {
        for (let index = 0; index < 13; index++) {
          if (index == 0) {
            await packageRepository.save({
              timePeriod: 30
            })
          } else {
            await packageRepository.save({
              timePeriod: index * 60
            })
          }
        }
      })

    } catch (error) {
      console.log("Package seed:", error);
    }
  }
}
