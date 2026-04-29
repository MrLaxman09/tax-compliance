const express = require("express");
const cors = require("cors");
const path = require("path");
const dotenv = require("dotenv");
const http = require("http");

dotenv.config();

// EXPRESS APP
const app = express();

// HTTP SERVER
const server = http.createServer(app);

// SOCKET
const {
  initializeSocket,
} = require("./socket/socketServer");

// DATABASE
const connectDB = require("./config/db");

// ROUTES
const authRoutes = require("./routes/authRoutes");
const documentRoutes = require("./routes/documentRoutes");
const filingRequestRoutes = require("./routes/filingRequestRoutes");
const userRoutes = require("./routes/userRoutes");

// CONNECT DB
connectDB();

// INITIALIZE SOCKET
initializeSocket(server);

// SECURITY
app.disable("x-powered-by");

// CORS
app.use(
  cors({
    origin:
      process.env.CLIENT_URL ||
      "http://localhost:5173",
    credentials: true,
  })
);

// BODY PARSER
app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  })
);

// STATIC FILES
app.use(
  "/uploads",
  express.static(
    path.join(__dirname, "uploads")
  )
);

// HEALTH CHECK
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message:
      "GST compliance server is running",
  });
});

// ROUTES
app.use("/api/auth", authRoutes);

app.use(
  "/api/docs",
  documentRoutes
);

app.use(
  "/api/filing-requests",
  filingRequestRoutes
);

app.use("/api/users", userRoutes);

// 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// ERROR HANDLER
app.use((err, req, res, next) => {

  const isMulterError =
    err.name === "MulterError";

  if (isMulterError) {

    return res.status(400).json({
      success: false,
      message:
        err.code ===
          "LIMIT_FILE_SIZE"
          ? "File size must be 10MB or less"
          : err.message,
    });
  }

  return res.status(
    err.status || 500
  ).json({
    success: false,
    message:
      err.message ||
      "Internal server error",
  });
});

// PORT
const PORT =
  process.env.PORT || 5000;

// SERVER START
server.listen(PORT, () => {

  console.log(
    `🚀 Server running on port ${PORT}`
  );
});