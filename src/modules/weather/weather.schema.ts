import { z } from "zod";

export const createWeatherSchema = z.object({
    body: z.object({
        cityName: z.string().min(1),
        country: z.string().min(1),
    }),
});

export const updateWeatherSchema = z.object({
    body: z.object({
        temperature: z.number().optional(),
        description: z.string().optional(),
        humidity: z.number().min(0).max(100).optional(),
        windSpeed: z.number().min(0).optional(),
    }),
});

export const weatherIdParamSchema = z.object({
    params: z.object({
        id: z.string().uuid(),
    }),
});

export const latestWeatherParamSchema = z.object({
    params: z.object({
        cityName: z.string().min(1),
    }),
});
