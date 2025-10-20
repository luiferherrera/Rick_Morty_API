
# Rick and Morty GraphQL API

GraphQL API to search  Rick and Morty characteres, usin PostgreSQL, Redis, TypeScript, etc.

## Features

- API GraphQL with Express and Apollo Server
- PostgreSQL relational database with Sequelize ORM
- Cache with Redis
- Filter by: status, species, gender, name, origin
- Middleware for loggin info
- Decorator for performance measurement
- Cron Job for API Sync
- Migrations and seeders
- Docker Compose for PostgreSQL and Redis
- Desing patters: Singleton, Repository, Service Layer, decorator, etc.

## Tech Stack

- Node.js + TypeScript
- Express.js
- Apollo Server (GraphQL)
- Sequelize (ORM)
- PostgreSQL
- Redis (ioredis)
- Docker & Docker Compose


## Installation

1. **Clone git repo**
```bash
git clone <repo-url>
```

2. **Install dependencies**
```bash
npm install
```

4. **Run docker containers**
```bash
docker-compose up -d
```

5. **Run migrations**
```bash
npm run migrate
```

6. **Run seeders**
```bash
npm run seed
```

7. **Start server in dev mode**
```bash
npm run dev
```
## API Reference

- **GraphQL Playground**: `http://localhost:4000/graphql`
- **Health Check**: `http://localhost:4000/`


## Queries examples

#### Get all characters
```graphql
query {
  characters {
    id
    name
    status
    species
    gender
  }
}
```

#### Filter by status

```graphql
query {
  characters(filter: { status: "Alive" }) {
    id
    name
    status
    species
  }
}
```

#### Filter by name
```graphql
query {
  characters(filter: { name: "Rick" }) {
    id
    name
    status
    species
  }
}
```

#### Get characterb by ID
```graphql
query {
  character(id: 1) {
    id
    name
    status
    species
    gender
    origin
  }
}
```
## Environment Variables

To run this project, you will need to add the following environment variables to your .env file


`PORT`

`DB_HOST`

`DB_PORT`

`DB_NAME`

`DB_USER`

`DB_PASSWORD`

`REDIS_HOST`

`REDIS_PORT`

`REDIS_CACHE_EXPIRATION`

`RICK_MORTY_API_URL`

`SYNC_CRON_SCHEDULE`
## Autor

- [@Luis Herrera](https://github.com/luiferherrera)

