import { app } from "./app";
import { AppDataSource } from "./config/datasource";
import { redisClient } from "./config/redis";

async function bootstrap() {
    await AppDataSource.initialize();
    await redisClient.connect();

    app.listen(3000, () => {
        console.log("🚀 Server running on http://localhost:3000");
    });
}

bootstrap();