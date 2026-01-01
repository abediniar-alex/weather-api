import request from "supertest";
import { app } from "../../app";

export async function getAuthToken() {
    await request(app).post("/auth/register").send({
        email: "test@test.com",
        password: "password123",
    });

    const res = await request(app).post("/auth/login").send({
        email: "test@test.com",
        password: "password123",
    });

    return res.body.token;
}
