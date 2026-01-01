import { Router } from "express";
import { WeatherController } from "./weather.controller";
import { authenticateJWT } from "../../middlewares/auth.middleware";
import { validate } from "../../middlewares/zod.middleware";
import {
    createWeatherSchema,
    updateWeatherSchema,
    weatherIdParamSchema,
    latestWeatherParamSchema,
} from "./weather.schema";

const router = Router();

router.get("/", WeatherController.getAll);
router.get("/:id", 
    validate(weatherIdParamSchema),
    WeatherController.getOne);
router.get("/latest/:cityName",
    validate(latestWeatherParamSchema),
    WeatherController.latest);


router.post("/", 
    authenticateJWT,
    validate(createWeatherSchema),
    WeatherController.create);

router.put("/:id",
    validate(updateWeatherSchema),
    authenticateJWT, WeatherController.update);

router.delete("/:id", 
    authenticateJWT,
    validate(weatherIdParamSchema),
    WeatherController.delete);

export default router;
