import { DataTypes, Model, Optional } from "sequelize";
import { db } from "../..";

export interface PassportAttributes {
    uid: string;
    session: string;
}

export interface PassportCreationAttributes extends Optional<PassportAttributes, never> {}

export class PassportDB extends Model<PassportAttributes, PassportCreationAttributes> 
    implements PassportAttributes {
    declare uid: string;
    declare session: string;
    declare readonly createdAt: Date;
    declare readonly updatedAt: Date;
}

PassportDB.init({
    uid: {
        type: DataTypes.STRING,
        primaryKey: true,
        unique: true
    },
    session: {
        type: DataTypes.STRING,
        unique: true,
    }
}, {
    sequelize: db,
    tableName: 'PassportDB',
    timestamps: true,
});
