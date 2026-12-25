import { existsSync } from "node:fs";

// In production the variables usually come from the server, so .env is optional.
if (existsSync(".env")) {
    process.loadEnvFile(".env");
}

export const env = {
    port: Number(process.env.PORT || 8000),
    corsOrigins: process.env.CORS_ORIGIN?.split(",").map((origin) => origin.trim()) ?? [],
};
