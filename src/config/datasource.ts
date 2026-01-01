import "reflect-metadata";
import { DataSource } from "typeorm";
import { Weather } from "../modules/weather/weather.entity";
import { env } from "./env";
import { User } from "../modules/auth/user.entity";

export const AppDataSource = new DataSource({
    type: "postgres",
    host: env.DB_HOST,
    port: env.DB_PORT,
    username: env.DB_USERNAME,
    password: env.DB_PASSWORD,
    database: env.DB_NAME,
    synchronize: true,
    logging: false,
    entities: [Weather, User],
});
