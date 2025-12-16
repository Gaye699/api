import { DataSource } from "typeorm";
import  { config } from "dotenv";

config();

export const AppDataSource = new DataSource({
    type: "mysql",
    host: process.env.DB_HOST || 'localhost',
    port: +(process.env.DB_PORT || '3306'),
    username: process.env.DB_USERNAME || 'root',
    password: process.env.DB_PASSWORD || 'root',
    database: process.env.DB_NAME || 'pizzapi',
    entities: [__dirname + '/**/*.entity{.ts,.js}'],
    migrationsRun: true,
    migrations: [__dirname + '/migrations/*{.ts,.js}'],
});