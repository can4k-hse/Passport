import { Sequelize } from "sequelize";
import { config } from "../config";

export const db = new Sequelize({
    dialect: 'sqlite',
    storage: process.env.DB_PATH ?? config.DB_PATH
});