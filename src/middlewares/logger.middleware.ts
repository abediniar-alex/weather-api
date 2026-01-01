import morgan from "morgan";
import { stream } from "../config/logger";

export const loggerMiddleware = morgan(
    ":method :url :status :res[content-length] - :response-time ms",
    { stream }
);
