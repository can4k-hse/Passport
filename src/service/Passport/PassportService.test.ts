import { PassportService } from "./PassportService";
import { IPassportRepository } from "../../db/models/PassportDB/IPassportRepository";

// TODO 
// Надо бы этот кринж сделать получше - использовать механизмы ORM

describe('PassportService', () => {
    const mockDB = [
        {
            uid: 'test-uid',
            session: 'sess'
        },
        {
            uid: 'lev-sas',
            session: 'privet_andrey'
        }
    ];

    const mockRepository: IPassportRepository = {
        create: (attributes) => {
            // Проверяем только session — сессия должна быть уникальной
            const exists = mockDB.find(element => element.session === attributes.session);

            if (exists) {
                throw new Error('cant do that');
            }

            mockDB.push(attributes);
            return Promise.resolve(true);
        },


        findOne: (attributes) => {
            return Promise.resolve(mockDB.find(element => {
                if (attributes.session !== undefined && attributes.session !== element.session) {
                    return false;
                }

                if (attributes.uid !== undefined && attributes.uid !== element.uid) {
                    return false;
                }

                return true;
            }) ?? null)
        },
    };

    const service = new PassportService(mockRepository);

    describe('Тестируем getUid', () => {
        it('Существующая сессия 1', async () => {
            const result = await service.getUid('sess');
            expect(result).toBe('test-uid');
        });

        it('Существующая сессия 2', async () => {
            const result = await service.getUid('privet_andrey');
            expect(result).toBe('lev-sas');
        });

        it('Несуществующая / пустая сессия', async () => {
            const result = await service.getUid('');
            expect(result).toBe(undefined);
        });
    })

    describe('Тестируем setUid', () => {
        it('Проверяем создание новой сессии', async () => {
            const result = await service.setUid('123', '123');
            expect(result).toBe(true);
        })

        it('Проверяем попытку создания существуюшей сесии', async () => {
            const result = await service.setUid('sess', 'test-uid');
            expect(result).toBe(false);
        })
    })
});
