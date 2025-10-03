import * as casual from "casual";
import { Owner } from "@entities/owners.entity";
import { setSeederFactory } from "typeorm-extension";
import { GenderEnum } from "@common/enums/gender.enum";

export const ownerFactory = setSeederFactory(Owner, () => {
    const owner = new Owner();

    owner.firstName = 'Testing'
    owner.lastName = 'Satu'
    owner.address = 'Bandung'
    owner.gender = GenderEnum.MALE,
    owner.phoneNumber = '081374213296'

    return owner;
});
