import {Weather} from './weather.entity';
import {WeatherRepository} from './weather.repository';
import {OpenWeatherClient} from '../../integrations/openweather.client';
import {getCache, setCache, deleteCache} from '../../utils/cache';
import {logger} from '../../config/logger';
import {NotFoundError} from "../../utils/httpError";

export class WeatherService {
    private weatherRepo = new WeatherRepository();

    async create(cityName: string, country: string): Promise<Weather> {
        const cacheKey = `weather:${cityName}:${country}`;

        const cached = await getCache<Weather>(cacheKey);
        if (cached) {
            logger.info(`Cache hit for ${cacheKey}`);
            return cached;
        }

        logger.info(`Fetching weather from OpenWeatherMap: ${cityName}, ${country}`);

        const data = await OpenWeatherClient.getCurrentWeather(cityName, country);

        const weather = await this.weatherRepo.create({
            cityName,
            country,
            temperature: data.main.temp,
            description: data.weather[0].description,
            humidity: data.main.humidity,
            windSpeed: data.wind.speed,
            fetchedAt: new Date(),
        });

        await setCache(cacheKey, weather);
        logger.info(`Weather data saved & cached: ${cacheKey}`);

        return weather;
    }

    findAll(): Promise<Weather[]> {
        return this.weatherRepo.findAll();
    }

    async findOne(id: string): Promise<Weather | null> {
        const weather = await this.weatherRepo.findById(id);
        if (!weather) {
            throw new NotFoundError('Weather record not found');
        }
        return weather;
    }

    async update(
        id: string,
        payload: Partial<Weather>,
    ): Promise<Weather | null> {
        const existing = await this.weatherRepo.findById(id);
        if (!existing) {
            return null; 
        }

        const updated = await this.weatherRepo.update(id, payload);

        const cacheKey = `weather:${existing.cityName}:${existing.country}`;
        await deleteCache(cacheKey);

        logger.info(`Weather updated, cache cleared: ${cacheKey}`);

        return updated;
    }

    async delete(id: string): Promise<boolean> {
        const existing = await this.weatherRepo.findById(id);
        if (!existing){
            throw new NotFoundError('Weather record not found');
        }

        const cacheKey = `weather:${existing.cityName}:${existing.country}`;
        await deleteCache(cacheKey);

        logger.info(`Weather deleted, cache cleared: ${cacheKey}`);

        return this.weatherRepo.delete(id);
    }

    latestByCity(cityName: string): Promise<Weather | null> {
        return this.weatherRepo.findLatestByCity(cityName);
    }
}
