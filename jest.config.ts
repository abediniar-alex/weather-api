import type { Config } from "jest";

const config: Config = {
    preset: "ts-jest",
    testEnvironment: "node",
    roots: ["<rootDir>/src/tests"],
    moduleFileExtensions: ["ts", "js"],
    setupFilesAfterEnv: ["<rootDir>/src/tests/setup.ts"],
};

export default config;
