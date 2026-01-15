const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const pinoHttp = require("pino-http");
const swaggerUi = require("swagger-ui-express");
const YAML = require("yamljs");

const logger = require("./utils/logger");

const correlationId = require("./middlewares/correlationId.middleware");
const notFound = require("./middlewares/notFound.middleware");
const errorHandler = require("./middlewares/error.middleware");
const generalLimiter = require("./middlewares/rateLimit.middleware");

const systemRoutes = require("./routes/system.routes");
const authRoutes = require("./routes/auth.routes");
const articlesRoutes = require("./routes/articles.routes");

const openapiSpec = YAML.load("./src/docs/openapi.yaml");

const app = express();

/* =======================
   Core Parsers
======================= */
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));

/* =======================
   Security & Rate Limit
======================= */
app.use(
  cors({
    origin: "*", // untuk praktikum, ganti whitelist di production
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "x-correlation-id",
    ],
  })
);

app.use(helmet());
app.use(generalLimiter); // global rate limit

/* =======================
   Observability
======================= */
app.use(correlationId); // harus sebelum logger

app.use(
  pinoHttp({
    logger,
    customProps: (req) => ({
      cid: req.correlationId,
      userId: req.user?.id,
    }),
  })
);

/* =======================
   Routes
======================= */
app.use(systemRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/articles", articlesRoutes);

/* =======================
   API Docs
======================= */
app.use("/docs", swaggerUi.serve, swaggerUi.setup(openapiSpec));

/* =======================
   Error Handling
======================= */
app.use(notFound);
app.use(errorHandler);

module.exports = app;
