import { config } from "../config";

export class PassportUtility {
    private static getRandomString(length: number): string {
        const letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        return Array.from({ length }, () =>
            letters[Math.floor(Math.random() * letters.length)]
        ).join('');
    }

    static generateUid(): string {
        let uid_len: number = 0;

        if (process.env.UID_LEN) {
            uid_len = Number.parseInt(process.env.UID_LEN)
        } else {
            uid_len = config.UID_LEN;
        }

        return this.getRandomString(uid_len);
    }

    static generateSession(): string {
        let session_len: number = 0;

        if (process.env.SESSION_LEN) {
            session_len = Number.parseInt(process.env.SESSION_LEN)
        } else {
            session_len = config.SESSION_LEN;
        }

        return this.getRandomString(session_len);
    }
}