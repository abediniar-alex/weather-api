import axios from "axios";
import { env } from "../config/env";

export class OpenWeatherClient {
    static async getCurrentWeather(city: string, country: string) {
        const url = `https://api.openweathermap.org/data/2.5/weather`;

        const response = await axios.get(url, {
            params: {
                q: `${city},${country}`,
                appid: env.OPENWEATHER_API_KEY,
                units: "metric",
            },
        });

        return response.data;
    }
}
