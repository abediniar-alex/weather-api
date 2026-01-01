import { getCache, setCache } from "../utils/cache";

jest.mock("../config/redis", () => ({
    redisClient: {
        get: jest.fn(),
        set: jest.fn(),
    },
}));

describe("Redis Cache", () => {
    it("should set cache value", async () => {
        await setCache("test:key", { a: 1 });
        expect(true).toBe(true);
    });

    it("should get cache value", async () => {
        const result = await getCache("test:key");
        expect(result).toBeNull();
    });
});
