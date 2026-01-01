import { AppDataSource } from "../config/datasource";
import { redisClient } from "../config/redis";

beforeAll(async () => {
    await AppDataSource.initialize();
    await redisClient.connect();
});

afterAll(async () => {
    await AppDataSource.destroy();
    await redisClient.quit();
});
