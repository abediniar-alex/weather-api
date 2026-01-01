import { Request, Response } from "express";
import { AuthService } from "./auth.service";

const service = new AuthService();

export class AuthController {
    static register = async (req: Request, res: Response) => {
        const user = await service.register(req.body.email, req.body.password);
        res.status(201).json(user);
    };

    static login = async (req: Request, res: Response) => {
        const token = await service.login(req.body.email, req.body.password);
        res.json(token);
    };
}
