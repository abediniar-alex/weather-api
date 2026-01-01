import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
} from "typeorm";
import {
    IsString,
    IsNotEmpty,
    IsNumber,
    Min,
    Max,
} from "class-validator";

@Entity("weather")
export class Weather {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column()
    @IsString()
    @IsNotEmpty()
    cityName!: string;

    @Column()
    @IsString()
    @IsNotEmpty()
    country!: string;

    @Column("float")
    @IsNumber()
    temperature!: number;

    @Column()
    @IsString()
    description!: string;

    @Column("int")
    @Min(0)
    @Max(100)
    humidity!: number;

    @Column("float")
    @Min(0)
    windSpeed!: number;

    @Column()
    fetchedAt!: Date;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
}
