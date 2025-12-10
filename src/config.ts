export const config:  {
    readonly sessionKey: string,
    readonly PORT: number,
    readonly DB_PATH: string,
    readonly UID_LEN: number,
    readonly SESSION_LEN: number
} = {
    sessionKey: 'sessionId',
    PORT: 3000,
    DB_PATH: './test_db/database.sqlite',
    UID_LEN: 16,
    SESSION_LEN: 120,
} as const;