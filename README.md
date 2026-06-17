# User Service

## Overview
This repository contains a dummy User Service application used to test a GitHub tech stack extractor. It simulates a small microservice in a ride-sharing platform and is intentionally simple, predictable, and easy to analyze for tooling validation.

## Features
- Exposes a basic user API endpoint.
- Returns sample user data for integration testing.
- Uses a lightweight Express.js server setup.
- Includes MongoDB connection scaffolding via Mongoose.
- Packaged with Docker support for consistent local execution.

## Tech Stack
- Frontend
	- React 18.3.1
- Backend
	- Node.js 22.3.0
	- Express.js 4.19.2
	- Python 3.12.4
	- FastAPI 0.112.0
- Database
	- MongoDB 7.0 current service implementation
	- PostgreSQL 16.3
- DevOps
	- Docker 27.0.3
	- AWS 2026.06
	- GitHub Actions v4
- Testing
	- Jest 29.7.0
	- Pytest 8.3.2

## Project Structure
```text
.
├── Dockerfile
├── README.md
└── src
		├── app.js
		├── package.json
		├── db
		│   └── mongo.js
		└── routes
				└── userRoutes.js
```

## Installation
1. Clone the repository.
2. Move into the project directory.
3. Install dependencies:

```bash
cd src
npm install
```

## Usage
1. Start MongoDB locally (default expected at `mongodb://localhost:27017/users`).
2. Start the service:

```bash
cd src
node app.js
```

3. The API will run on `http://localhost:3000`.

## API Endpoints (if applicable)
- `GET /users`
	- Description: Returns a sample list of users.
	- Example response:

```json
[
	{ "name": "John" },
	{ "name": "Alice" }
]
```

## Environment Variables
This dummy service currently uses hardcoded defaults, but the following variables are recommended for standardization:

- `PORT` (default: `3000`)
- `MONGO_URI` (default: `mongodb://localhost:27017/users`)
- `NODE_ENV` (example: `development`, `test`, `production`)

## Testing
No automated tests are currently included in this repository.

Suggested next steps:
- Add unit tests for routes using Jest and Supertest.
- Add integration tests for database behavior.
- Add optional Python-side validation tests using Pytest for extractor workflows.

## Roadmap
- Externalize runtime configuration via environment variables.
- Add request validation and consistent error handling.
- Add user model and CRUD operations.
- Add automated test coverage and CI pipelines.
- Expand the dummy app into a multi-service test fixture.

## License
This project is provided for educational and testing purposes. Use an appropriate open-source license (for example, MIT) if distributing publicly.