import * as casual from "casual";
import { Package } from "@entities/packages.entity";
import { setSeederFactory } from "typeorm-extension";

export const packageFactory = setSeederFactory(Package, () => {
    return new Package();
});
