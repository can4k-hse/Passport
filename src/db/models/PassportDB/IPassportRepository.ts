import { PassportAttributes } from "./PassportDB";

export interface IPassportRepository {
    create(attributes: PassportAttributes): Promise<boolean>;
    findOne(attributes: Partial<PassportAttributes>): Promise<PassportAttributes | null>;
}