import { WeatherService } from '../../modules/weather/weather.service';
import { WeatherRepository } from '../../modules/weather/weather.repository';
import { OpenWeatherClient } from '../../integrations/openweather.client';
import { getCache, setCache, deleteCache } from '../../utils/cache';

describe('WeatherService (Unit)', () => {
    let service: WeatherService;
    let repo: jest.Mocked<any>;

    beforeEach(() => {
        jest.clearAllMocks();
        service = new WeatherService();
        repo = (WeatherRepository as jest.Mock).mock.results[0].value;
    });

    describe('create()', () => {
        it('returns cached weather if available', async () => {
            const cachedWeather = { id: '1', cityName: 'London' };
            (getCache as jest.Mock).mockResolvedValue(cachedWeather);

            const result = await service.create('London', 'UK');

            expect(result).toEqual(cachedWeather);
            expect(OpenWeatherClient.getCurrentWeather).not.toHaveBeenCalled();
        });

        it('fetches, saves, and caches weather when cache is empty', async () => {
            (getCache as jest.Mock).mockResolvedValue(null);

            (OpenWeatherClient.getCurrentWeather as jest.Mock).mockResolvedValue({
                main: { temp: 20, humidity: 60 },
                weather: [{ description: 'clear sky' }],
                wind: { speed: 3 },
            });

            repo.create.mockResolvedValue({
                id: '123',
                cityName: 'London',
                country: 'UK',
            });

            const result = await service.create('London', 'UK');

            expect(OpenWeatherClient.getCurrentWeather).toHaveBeenCalledWith(
                'London',
                'UK',
            );
            expect(repo.create).toHaveBeenCalled();
            expect(setCache).toHaveBeenCalled();
            expect(result.id).toBe('123');
        });
    });

    describe('update()', () => {
        it('returns null if weather not found', async () => {
            repo.findById.mockResolvedValue(null);

            const result = await service.update('invalid-id', {
                description: 'test',
            });

            expect(result).toBeNull();
        });

        it('updates weather and clears cache', async () => {
            repo.findById.mockResolvedValue({
                id: '1',
                cityName: 'London',
                country: 'UK',
            });

            repo.update.mockResolvedValue({
                id: '1',
                description: 'updated',
            });

            const result = await service.update('1', {
                description: 'updated',
            });

            expect(deleteCache).toHaveBeenCalledWith('weather:London:UK');
            expect(result?.description).toBe('updated');
        });
    });

    describe('delete()', () => {
        it('returns false if weather does not exist', async () => {
            repo.findById.mockResolvedValue(null);

            const result = await service.delete('invalid-id');

            expect(result).toBe(false);
        });

        it('deletes weather and clears cache', async () => {
            repo.findById.mockResolvedValue({
                id: '1',
                cityName: 'London',
                country: 'UK',
            });

            repo.delete.mockResolvedValue(true);

            const result = await service.delete('1');

            expect(deleteCache).toHaveBeenCalledWith('weather:London:UK');
            expect(result).toBe(true);
        });
    });

    describe('latestByCity()', () => {
        it('returns latest weather by city', async () => {
            repo.findLatestByCity.mockResolvedValue({
                cityName: 'London',
            });

            const result = await service.latestByCity('London');

            expect(repo.findLatestByCity).toHaveBeenCalledWith('London');
            expect(result?.cityName).toBe('London');
        });
    });
});
