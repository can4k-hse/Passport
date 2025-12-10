import { Logger } from "logger-ts";
import { IPassportRepository } from "./IPassportRepository";
import { PassportAttributes, PassportDB } from "./PassportDB";

export class PassportRepository implements IPassportRepository {
    async create(attributes: PassportAttributes): Promise<boolean> {
        try {
            await PassportDB.create(attributes);
        } catch (e) {
            Logger.error(e);
            return false;
        }

        return true;
    }

    async findOne(attributes: Partial<PassportAttributes>): Promise<PassportAttributes | null> {
        try {
            const res = await PassportDB.findOne({
                where: attributes
            })

            return res;
        } catch(e) {
            Logger.error(e);
            return null;
        }
    }

}