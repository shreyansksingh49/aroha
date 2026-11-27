import express from "express";
import rateLimit from "express-rate-limit";
import { generateAIResponse } from "../services/gemini.js";

const router = express.Router();

// Limit repeated AI requests
const aiLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 10,
    standardHeaders: "draft-7",
    legacyHeaders: false,

    message: {
        success: false,
        message: "Too many requests. Please wait a minute and try again."
    }
});

router.post("/chat", aiLimiter, async (req, res) => {
    try {
        const { message } = req.body || {};

        if (
            !message ||
            typeof message !== "string" ||
            !message.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid message."
            });
        }

        if (message.trim().length > 1000) {
            return res.status(400).json({
                success: false,
                message: "Please keep your message under 1000 characters."
            });
        }

        const result = await generateAIResponse(message.trim());

        res.json({
            success: true,
            reply: result.reply,
            recommendations: result.recommendations
        });

    } catch (error) {
        console.error("Alpha AI Error:", error);

        res.status(500).json({
            success: false,
            message: "Alpha AI could not process your request."
        });
    }
});

export default router;