import { IPassportService } from "../service/Passport/IPassportService";
import { PassportUtility } from "../utility/PassportUtility";
import cookie from 'cookie';
import { config } from "../config";
import { Request, Response } from 'express';
import { Logger } from "logger-ts";

export class PassportController {
    private PassportService: IPassportService;

    async get(req: Request, res: Response) {
        const cookieObject = cookie.parse(req.headers.cookie ?? '');
        let session: string = cookieObject[config.sessionKey];

        if (session) {
            const uid = await this.PassportService.getUid(session);
            return res.send(uid);
        }

        const uid = PassportUtility.generateUid();
        session = PassportUtility.generateSession();

        const success = await this.PassportService.setUid(session, uid);
        if (!success) {
            Logger.error("Ошибка при изменении uid");
            return res.sendStatus(500);
        }

        res.cookie(config.sessionKey, session, {
            httpOnly: true,
            // sameSite: true,
            // secure: true,
        });

        res.send(uid);
    }


    constructor(PassportService: IPassportService) {
        this.PassportService = PassportService;
    }
}