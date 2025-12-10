import { Logger } from 'logger-ts';
import express from 'express';
import { db } from './db';
import { config } from './config';
import { PassportController } from './controller/PassportController';
import { PassportService } from './service/Passport/PassportService';
import { PassportRepository } from './db/models/PassportDB/PassportRepository';

const app = express();
const PORT = process.env.PORT ?? config.PORT;

const passportController = new PassportController(
    new PassportService(
        new PassportRepository()
    )
);

app.get('/', (req, res) => passportController.get(req, res));

app.listen(PORT, (err) => {
    if (err) {
        Logger.error(err);
        return;
    }

    db.authenticate()
        .then(async () => {
            await db.sync();
            Logger.log('🚀 Passport запущен');
        })
        .catch(e => Logger.error(e));
})