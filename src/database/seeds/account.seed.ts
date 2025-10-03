import { DataSource } from "typeorm";
import { RoleEnum } from "@common/enums/role.enum";
import { Account } from "@entities/accounts.entity";
import { Seeder, SeederFactoryManager } from "typeorm-extension";

export default class AccountSeed implements Seeder {
  public async run(
    dataSource: DataSource,
    seederFactoryManager: SeederFactoryManager
  ): Promise<void> {
    try {
      const accountFactory = seederFactoryManager.get(Account);
      const accountRepository = dataSource.getRepository(Account);

      const [
        ownerAccount,
        superAdminAccount,
      ] = await Promise.all([
        accountFactory.make({
          username: "owner",
          email: 'testing_owner@gmail.com',
          role: RoleEnum.OWNER,
        }, true),
        accountFactory.make({
          username: "super_admin",
          email: 'testing_super_admin@gmail.com',
          role: RoleEnum.SUPER_ADMIN,
        }, true),
      ]);
      
      await accountRepository.save([
        ownerAccount,
        superAdminAccount,
      ]);
    } catch (error) {
      console.log("Account seed:", error);
    }
  }
}
