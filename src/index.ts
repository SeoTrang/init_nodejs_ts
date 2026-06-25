// src/index.ts
import express, { Express } from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";

import morgan from "morgan";

// Load environment variables
dotenv.config();

// Import router
import route from "./router/index.router";

import swaggerDocs from "./swagger/swagger";
import AppRoute from "./router/index.router";

// Initialize Express app
const app: Express = express();

// Port configuration
const port = process.env.PORT || 5000;

// Serve static files
app.use(express.static(__dirname + "/public"));

app.use(morgan("dev"));

// Use body-parser for JSON
app.use(bodyParser.json());

// Configure CORS
app.use(cors({ origin: "*" }));

// Define routes
// api v1
app.use("/api", AppRoute());



swaggerDocs(app, port);

// Start the server
app.listen(port, () => {
  console.log(
    `App running on ${process.env.NODE_ENV === "production" ? "https" : "http"}://localhost:${port}`,
  );
});
