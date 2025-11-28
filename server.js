const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const path = require("path");
require("dotenv").config();

const app = express();
const port = 3000;

// CORS
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
const authRoutes = require("./routes/authRoutes");
const applicantRoutes = require("./routes/applicantRoutes");
const recruiterRoutes = require("./routes/recruiterRoutes");
const adminRoutes = require("./routes/authRoutes");
const jobRoutes = require("./routes/jobRoutes");
const applicationRoutes = require("./routes/applicationRoutes");

app.use("/auth", authRoutes);
app.use("/applicant", applicantRoutes);
app.use("/recruiter", recruiterRoutes);
app.use("/admin", adminRoutes);
app.use("/jobs", jobRoutes);
app.use("/applications", applicationRoutes);

app.get("/", (req, res) => res.send("Backend running successfully 🚀"));

app.listen(port, () =>
  console.log(`🚀 Server running on http://localhost:${port}`)
);
