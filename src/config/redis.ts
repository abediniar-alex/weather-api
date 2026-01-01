import { createClient } from "redis";
import { env } from "./env";

export const redisClient = createClient({
    socket: {
        host: env.REDIS_HOST,
        port: env.REDIS_PORT,
    },
    password: env.REDIS_PASSWORD,
});

redisClient.on("connect", () => {
    console.log("🔴 Redis connected");
});

redisClient.on("error", (err) => {
    console.error("Redis error:", err);
});
