const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const app = express();

// Global middleware MUST come first, before any routes
app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get("/health", (req, res) => res.json({ status: "ok" }));

// Routes come after middleware is set up
app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/public", require("./routes/public.routes"));
app.use("/api/pages", require("./routes/pages.routes"));

module.exports = app;