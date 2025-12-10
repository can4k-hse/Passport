import { IPassportRepository } from "../../db/models/PassportDB/IPassportRepository";
import { IPassportService } from "./IPassportService";

export class PassportService implements IPassportService {
    private PassportRepository: IPassportRepository;

    async setUid(session: string, uid: string): Promise<boolean> {
        try {
            await this.PassportRepository.create({
                uid,
                session
            })

            return true;
        } catch (err) {
            return false;
        }

    }

    async getUid(session: string): Promise<string | undefined> {
        const passport = await this.PassportRepository.findOne({
            session
        })

        return passport?.uid;
    }

    constructor(PassportRepository: IPassportRepository) {
        this.PassportRepository = PassportRepository;
    }
}