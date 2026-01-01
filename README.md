# Weather API

**Version:** 1.0.0  
**OAS:** 3.0  
**Description:** REST API for fetching and storing weather data using OpenWeatherMap.

---

## Table of Contents

- [Features](#features)
- [Environment Variables](#environment-variables)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Authentication](#authentication)
- [Weather Endpoints](#weather-endpoints)
- [Redis Caching](#redis-caching)
- [Testing](#testing)
- [Logging](#logging)
- [License](#license)

---

## Features

- User registration and authentication (JWT)
- Weather CRUD operations
- Fetch live weather from OpenWeatherMap API
- Redis caching for fast data retrieval
- Swagger UI documentation
- PostgreSQL database integration
- Environment-based configuration
- Configurable logging

---

## Environment Variables

Create a `.env` file with the following content:

```env
# General
NODE_ENV=development
PORT=3000
LOG_LEVEL=info

# PostgreSQL Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_NAME=weather_db

# OpenWeather API
OPENWEATHER_API_KEY=784ad553ffb94ab38475bfebb42b279b

# JWT
JWT_SECRET=e3b9c1f4a6c8d2f0b5e9b1a7c3d6f8a2e4c9b7d1a5f6c8e9b0d2f4a7c1e6
JWT_EXPIRES_IN=1d

# Redis
REDIS_HOST=redis-10532.c52.us-east-1-4.ec2.cloud.redislabs.com
REDIS_PORT=10532
REDIS_PASSWORD=oSWsBqZqw6ysplAetR6k9C7yt0i87XRo
REDIS_TTL=600
