export const WeatherRepository = jest.fn().mockImplementation(() => ({
    create: jest.fn(),
    findAll: jest.fn(),
    findById: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    findLatestByCity: jest.fn(),
}));
