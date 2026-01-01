import { Request, Response } from "express";
import { WeatherService } from "./weather.service";
import {BadRequestError, NotFoundError} from "../../utils/httpError";

const service = new WeatherService();

export class WeatherController {
    static getAll = async (_: Request, res: Response) =>
        res.json(await service.findAll());

    static getOne = async (req: Request, res: Response) => {
        const weather = await service.findOne(req.params.id);
        res.status(200).json(weather);
    };

    static create = async (req: Request, res: Response) =>
        res.status(201).json(
            await service.create(req.body.cityName, req.body.country)
        );

    static update = async (req: Request, res: Response) => {
        const { id } = req.params;

        if (!id || id === 'undefined' || id.trim() === '') {
            throw new BadRequestError('Valid weather ID is required');
        }

        if (Object.keys(req.body).length === 0) {
            throw new BadRequestError('No update data provided');
        }

        const updatedWeather = await service.update(id, req.body);

        if (!updatedWeather) {
            throw new NotFoundError('Weather record not found');
        }

        res.status(200).json(updatedWeather);
    };

    static delete = async (req: Request, res: Response) => {
        await service.delete(req.params.id);
        res.status(204).send();
    };

    static latest = async (req: Request, res: Response) =>
        res.json(await service.latestByCity(req.params.cityName));
}
