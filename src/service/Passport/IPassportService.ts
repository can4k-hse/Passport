export interface IPassportService {
    getUid: (session: string) => Promise<string | undefined>;
    setUid: (session: string, uid: string) => Promise<boolean>;
}