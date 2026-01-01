import request from "supertest";
import { app } from "../app";

describe("Auth API", () => {
    it("should register a user", async () => {
        const res = await request(app).post("/auth/register").send({
            email: "auth@test.com",
            password: "password123",
        });

        expect(res.status).toBe(201);
        expect(res.body.email).toBe("auth@test.com");
    });

    it("should login and return JWT", async () => {
        const res = await request(app).post("/auth/login").send({
            email: "auth@test.com",
            password: "password123",
        });

        expect(res.status).toBe(200);
        expect(res.body.token).toBeDefined();
    });
});
