import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config({ path: "./server/.env" });

const { default: aiRoutes } = await import("./routes/aiRoutes.js");
const { default: pgRoutes } = await import("./routes/pgRoutes.js");

const app = express();
const PORT = process.env.PORT || 5000;

// Render reverse proxy configuration
if (process.env.RENDER === "true") {
    app.set("trust proxy", 1);
}

const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:4173",
    process.env.FRONTEND_URL,
    process.env.PREVIEW_FRONTEND_URL
].filter(Boolean);

// Allow requests from approved frontend URLs
app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Origin not allowed by CORS"));
        }
    }
}));

app.use(express.json({ limit: "16kb" }));

// Backend health check
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Aroha Backend is running!"
    });
});

// API routes
app.use("/api/ai", aiRoutes);
app.use("/api/pgs", pgRoutes);

// Start backend server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Aroha backend running on port ${PORT}`);
    console.log("Alpha AI routes connected!");
    console.log("PG database routes connected!");
});