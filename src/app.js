import cors from "cors";
import express from "express";
import morgan from "morgan";
import swaggerUi from "swagger-ui-express";
import { errorHandler } from "./middleware/errorHandler.js";
import filmsRouter from "./routes/films.js";
import reviewsRouter from "./routes/reviews.js";
import { openApiSpec } from "./swagger.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Route racine - information sur l'API
app.get("/", (req, res) => {
  res.json({
    message: "CineFast API",
    version: "1.0.0",
    endpoints: {
      health: "/health",
      films: "/films", 
      reviews: "/reviews/films/:id/reviews",
      documentation: "/api-docs"
    }
  });
});

// Healthcheck
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// Swagger UI
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openApiSpec));

// Routes REST
app.use("/films", filmsRouter);
app.use("/reviews", reviewsRouter);

// 404 pour routes inconnues
app.use((_req, res) => {
  res.status(404).json({ error: "Not Found" });
});

// Middleware global d'erreurs
app.use(errorHandler);

export default app;