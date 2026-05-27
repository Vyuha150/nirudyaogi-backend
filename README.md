# Nirudyogi Hub Backend

Backend API for the Nirudyogi Hub employment community platform.

## Tech Stack

- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Cloudinary (for image uploads)

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file based on `.env.example` and update with your values:

   - MongoDB Atlas connection string
   - JWT secret
   - Cloudinary credentials

3. Start the development server:

```bash
npm run dev
```

4. Start the production server:

```bash
npm start
```

## Project Structure

```
backend/
├── src/
│   ├── config/         # Configuration files (database, etc.)
│   ├── controllers/    # Route controllers
│   ├── models/         # Mongoose models
│   ├── routes/         # API routes
│   ├── middleware/     # Custom middleware
│   └── utils/          # Utility functions
├── server.js           # Entry point
├── package.json
└── .env
```

## API Endpoints

### Health Check

- `GET /` - Welcome message
- `GET /api/health` - Health check endpoint

## API Documentation

Full endpoint documentation, including request and response structures, is available in [docs/API_DOCUMENTATION.md](docs/API_DOCUMENTATION.md).

## Environment Variables

See `.env.example` for all required environment variables.
