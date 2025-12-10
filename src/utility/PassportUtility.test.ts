import { config } from "../config";
import { PassportUtility } from "./PassportUtility";

describe('PassportUtility - когда нет переменных окружения', () => {
    describe('Тест длины генерируемой сессии', () => {
        const originalEnv = process.env;

        beforeEach(() => {
            process.env = {};
        });

        afterEach(() => {
            process.env = originalEnv;
        });

        it('должен генерировать сессию правильной длины (config)', () => {
            const session = PassportUtility.generateSession();
            expect(session).toHaveLength(config.SESSION_LEN);
        });
    });

    describe('Тест длины генерируемого uid', () => {
        it('должен генерировать uid правильной длины', () => {
            const uid = PassportUtility.generateUid();
            expect(uid).toHaveLength(config.UID_LEN);
        });
    });
});


describe('PassportUtility - когда есть переменные окружения', () => {
    const originalEnv = process.env;

    beforeEach(() => {
        jest.resetModules();
        process.env = {
            UID_LEN: "10",
            SESSION_LEN: "20"
        };
    });

    afterEach(() => {
        process.env = originalEnv;
    });

    describe('Тест длины генерируемой сессии', () => {
        it('должен генерировать сессию правильной длины', () => {
            const session = PassportUtility.generateSession();
            // @ts-ignore
            expect(session).toHaveLength(Number.parseInt(process.env.SESSION_LEN));
        });
    });

    describe('Тест длины генерируемого uid', () => {
        it('должен генерировать uid правильной длины', () => {
            const uid = PassportUtility.generateUid();
            // @ts-ignore
            expect(uid).toHaveLength(Number.parseInt(process.env.UID_LEN));
        });
    });
});
