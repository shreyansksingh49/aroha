
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config({ path: "./server/.env" });

// Import AI routes after loading environment variables
const { default: aiRoutes } = await import("./routes/aiRoutes.js");

const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "GharSe AI Backend is running!",
    });
});

// AI routes
app.use("/api/ai", aiRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`GharSe backend running at http://localhost:${PORT}`);
    console.log("GharSe AI routes connected!");
});
