import { IsString, IsNotEmpty } from "class-validator";

export class CreateWeatherDto {
    @IsString()
    @IsNotEmpty()
    cityName!: string;

    @IsString()
    @IsNotEmpty()
    country!: string;
}
