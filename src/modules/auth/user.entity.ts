import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
} from "typeorm";
import { IsEmail, IsString } from "class-validator";

@Entity("users")
export class User {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column({ unique: true })
    @IsEmail()
    email!: string;

    @Column()
    @IsString()
    password!: string;

    @CreateDateColumn()
    createdAt!: Date;
}
