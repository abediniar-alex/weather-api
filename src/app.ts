import "reflect-metadata";
import express, { Application, Request, Response } from "express";
import cors from "cors"; 
import weatherRoutes from "./modules/weather/weather.routes";
import authRoutes from "./modules/auth/auth.routes";
import { errorMiddleware } from "./middlewares/error.middleware";
import { loggerMiddleware } from "./middlewares/logger.middleware";
import { swaggerSetup } from "./config/swagger";

export const app: Application = express();

const corsOptions = {
    origin: "http://localhost:3001",
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
    credentials: true, 
    optionsSuccessStatus: 204
};

app.use(cors(corsOptions)); 
app.use(express.json());
app.use(loggerMiddleware);

app.get("/api-docs.json", (req: Request, res: Response) => {
    res.json(swaggerSetup.document);
});

app.use("/api-docs", swaggerSetup.serve, swaggerSetup.setup);

app.use("/auth", authRoutes);
app.use("/weather", weatherRoutes);

app.use(errorMiddleware);