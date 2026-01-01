import { AppDataSource } from '../../config/datasource';
import { Weather } from './weather.entity';

export class WeatherRepository {
    private repository = AppDataSource.getRepository(Weather);

    async create(data: Partial<Weather>): Promise<Weather> {
        const weather = this.repository.create(data);
        return this.repository.save(weather);
    }

    async findAll(): Promise<Weather[]> {
        return this.repository.find({
            order: { fetchedAt: 'DESC' },
        });
    }

    async findById(id: string): Promise<Weather | null> {
        return this.repository.findOne({
            where: { id },
        });
    }

    async update(
        id: string,
        data: Partial<Weather>,
    ): Promise<Weather | null> {
        const weather = await this.findById(id);
        if (!weather) return null;

        Object.assign(weather, data);
        return this.repository.save(weather);
    }

    async delete(id: string): Promise<boolean> {
        const result = await this.repository.delete(id);
        return result.affected !== 0;
    }

    async findLatestByCity(
        cityName: string,
    ): Promise<Weather | null> {
        return this.repository.findOne({
            where: { cityName },
            order: { fetchedAt: 'DESC' },
        });
    }
}
