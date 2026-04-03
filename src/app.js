const express = require("express");
const cors = require("cors");

const imageRoutes = require("./routes/imageRoutes");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();

const corsOrigin = process.env.CORS_ORIGIN || "*";

app.use(
  cors({
    origin: corsOrigin === "*" ? true : corsOrigin,
  })
);
app.use(express.json({ limit: "1mb" }));

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    data: { status: "ok" },
  });
});

app.use("/api", imageRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;