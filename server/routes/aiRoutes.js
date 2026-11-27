
import express from "express";
import { generateAIResponse } from "../services/gemini.js";

const router = express.Router();

router.post("/chat", async (req, res) => {
    try {
        const { message } = req.body;

        if (
            !message ||
            typeof message !== "string" ||
            !message.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid message.",
            });
        }

        const result = await generateAIResponse(message.trim());

        res.json({
            success: true,
            reply: result.reply,
            recommendations: result.recommendations,
        });

    } catch (error) {
        console.error("Alpha AI Error:", error);

        res.status(500).json({
            success: false,
            message: "Alpha AI could not process your request.",
        });
    }
});

export default router;
