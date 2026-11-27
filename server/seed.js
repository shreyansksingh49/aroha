import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";
import pgs from "../src/data/pgs.js";

dotenv.config({ path: "./server/.env" });

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SECRET_KEY;

if (!supabaseUrl || !supabaseKey) {
    throw new Error("Supabase credentials are missing.");
}

const supabase = createClient(supabaseUrl, supabaseKey, {
    auth: {
        persistSession: false,
        autoRefreshToken: false
    }
});

async function seedDatabase() {
    console.log("Connecting to Aroha database...");

    const listings = pgs.map((pg) => ({
        ...pg,
        is_demo: true
    }));

    const { data, error } = await supabase
        .from("pgs")
        .upsert(listings, { onConflict: "id" })
        .select("id, name, price");

    if (error) {
        console.error("Database error:", error.message);
        process.exitCode = 1;
        return;
    }

    console.log("Database populated successfully!");
    console.table(data);
    console.log(`Total PG listings uploaded: ${data.length}`);
}

seedDatabase().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
});