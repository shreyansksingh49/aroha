import express from "express";
import supabase from "../config/supabase.js";

const router = express.Router();

// Get all PG listings
router.get("/", async (req, res) => {
    try {
        const { data, error } = await supabase
            .from("pgs")
            .select("*")
            .order("id", { ascending: true });

        if (error) throw error;

        res.json(data);

    } catch (error) {
        console.error("PG fetch error:", error.message);

        res.status(500).json({
            message: "Unable to fetch PG listings."
        });
    }
});

// Get a single PG by ID
router.get("/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid PG ID."
            });
        }

        const { data, error } = await supabase
            .from("pgs")
            .select("*")
            .eq("id", id)
            .maybeSingle();

        if (error) throw error;

        if (!data) {
            return res.status(404).json({
                message: "PG not found."
            });
        }

        res.json(data);

    } catch (error) {
        console.error("PG details error:", error.message);

        res.status(500).json({
            message: "Unable to fetch PG details."
        });
    }
});

export default router;