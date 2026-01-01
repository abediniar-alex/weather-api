import bcrypt from "bcrypt";
import * as jwt from "jsonwebtoken";
import { AppDataSource } from "../../config/datasource";
import { User } from "./user.entity";
import { env } from "../../config/env";
import { logger } from "../../config/logger";

export class AuthService {
    private repo = AppDataSource.getRepository(User);

    async register(email: string, password: string) {
        const hashed = await bcrypt.hash(password, 10);

        const user = this.repo.create({
            email,
            password: hashed,
        });

        return this.repo.save(user);
    }

    async login(email: string, password: string) {
        const user = await this.repo.findOneBy({ email });
        if (!user) {
            logger.warn(`Failed login attempt: ${email}`);
            throw new Error("Invalid credentials");
        }

        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            logger.warn(`Failed login attempt: ${email}`);
            throw new Error("Invalid credentials");
        }

        logger.info(`User logged in: ${email}`);

        const secret = env.JWT_SECRET;
        if (!secret) {
            throw new Error("JWT_SECRET is not defined");
        }

        const token = jwt.sign(
            { userId: user.id, email: user.email },
            secret,
            {
                expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"]
            }
        );

        return { token };
    }
}