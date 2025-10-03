import { RoleEnum } from "@common/enums/role.enum";
import { Account } from "@entities/account.entity";

const superAdminAccountFakeData: Account = {
  id: 1,
  username: "super_admin",
  uuid: '',
  email: "super_admin@gmail.com",
  password: "$2b$10$GGbqh23LmIaS5I.pcNS5ruw.XZRXxXHhNR.OmDoWndgRtr11x7n8O",
  activeStatus: true,
  phoneNumber: "0881212111",
  role: RoleEnum.SUPER_ADMIN,
  createdAt: new Date(),
};

const ownerAccountFakeData: Account = {
  id: 2,
  username: "owner",
  email: "owner@gmail.com",
  password: "$2b$10$GGbqh23LmIaS5I.pcNS5ruw.XZRXxXHhNR.OmDoWndgRtr11x7n8O",
  activeStatus: true,
  phoneNumber: "0881212112",
  role: RoleEnum.OWNER,
  createdAt: new Date(),
};

export {
  superAdminAccountFakeData,
  ownerAccountFakeData
};
