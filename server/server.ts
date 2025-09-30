import * as dotenv from "dotenv";
dotenv.config()
import express, { type Express } from "express";
import cors from "cors";
import { setupSwagger } from "./middleware/openApiConfig";
import { Server } from "http";
import { errorHandler } from "./middleware/errorMiddleware";
import mountainRoutes from "./routes/mountains";
import userRoutes from "./routes/user";

const port: number = (process.env.PORT || 8000) as number;
const CLIENT_URL = process.env.CLIENT_URL || `http://localhost:3000`;

const app: Express = express();

// Apply middleware to allow for cross-origin requests from client url
app.use(
    cors({
        credentials: true,
        origin: [CLIENT_URL]
    })
);

// Set up JSON request bodies
app.use(express.json());

// Apply middleware for openapi validation
setupSwagger(app, __dirname);

// Setup server
const server: Server = app.listen(port, () => {
    console.log(`Server starts at http://localhost:${port}`);
});

// Apply error handling middleware
app.use(errorHandler);

// Apply the database function routes
app.use('/mountains', mountainRoutes);
app.use('/user', userRoutes);

module.exports = server;
export default app;