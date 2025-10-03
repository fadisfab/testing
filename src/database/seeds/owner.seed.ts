import { DataSource } from "typeorm";
import { Owner } from "@entities/owners.entity";
import { Seeder, SeederFactoryManager } from "typeorm-extension";
import { AccountOwnerDetail } from "@entities/account-owner-details.entity";

export default class OwnerSeed implements Seeder {
  public async run(
    dataSource: DataSource,
    seederFactoryManager: SeederFactoryManager
  ): Promise<void> {
    try {
      const ownerFactory = seederFactoryManager.get(Owner);
      const ownerRepository = dataSource.getRepository(Owner);

      const accountOwnerDetailRepository = dataSource.getRepository(AccountOwnerDetail)
      
      const owner = await ownerFactory.make({}, true)

      await ownerRepository.save(owner);

      const accountOwnerDetail = new AccountOwnerDetail()
      accountOwnerDetail.accountId = 1;
      accountOwnerDetail.ownerId = owner.id;

      await accountOwnerDetailRepository.save(accountOwnerDetail)
    } catch (error) {
      console.log("Owner seed:", error);
    }
  }
}
