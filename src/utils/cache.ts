import { redisClient } from "../config/redis";
import { env } from "../config/env";

export async function getCache<T>(key: string): Promise<T | null> {
    const data = await redisClient.get(key);

    if (!data) return null;

    return JSON.parse(data) as T;
}

export async function setCache(
    key: string,
    value: any,
    ttl = env.REDIS_TTL
) {
    await redisClient.set(key, JSON.stringify(value), {
        EX: ttl,
    });
}

export async function deleteCache(key: string) {
    await redisClient.del(key);
}
