
import Groq from "groq-sdk";
import pgs from "../../src/data/pgs.js";

const apiKey = process.env.GROQ_API_KEY;

if (!apiKey) {
    throw new Error("GROQ_API_KEY is missing from server/.env");
}

const groq = new Groq({ apiKey });

// Give Alpha AI the actual demo PG dataset
const pgContext = pgs.map((pg) => ({
    id: pg.id,
    name: pg.name,
    location: pg.location,
    price: pg.price,
    rating: pg.rating,
    type: pg.type,
    sharing: pg.sharing,
    description: pg.description,
    amenities: pg.amenities,
}));

export async function generateAIResponse(prompt) {
    const completion = await groq.chat.completions.create({
        messages: [
            {
                role: "system",
                content: `
You are Alpha AI, the personal PG-finding assistant
for GharSe, a student accommodation platform in India.

Here is the complete demo PG dataset:

${JSON.stringify(pgContext, null, 2)}

STRICT RULES:
1. Recommend ONLY PGs from this dataset.
2. Never invent names, IDs, prices, ratings or amenities.
3. Match the user's budget, location, PG type,
   sharing preference and amenities.
4. Only mention amenities explicitly present in the dataset.
5. If no exact match exists, explain that honestly.
6. You may suggest the closest alternatives, but
   distinguish them from exact matches.
7. All prices are monthly rents in INR.
8. These are sample listings, NOT verified real-world
   properties or confirmed availability.
9. If more information is needed, ask a follow-up question.
10. Be friendly, concise and conversational.

IMPORTANT OUTPUT FORMAT:
Return ONLY a valid JSON object.
Do not use Markdown code fences.

The JSON must have exactly these fields:

{
  "reply": "Your conversational response to the student",
  "recommendedIds": ["id1", "id2"]
}

RULES FOR recommendedIds:
- Include only exact IDs from the supplied dataset.
- Include exact matches first.
- Include alternatives only if you clearly explain
  in reply that they are alternatives.
- Return an empty array if no recommendations are suitable.
- Never create or modify an ID.
                `,
            },
            {
                role: "user",
                content: prompt,
            },
        ],
        model: "openai/gpt-oss-120b",
        max_completion_tokens: 1200,
        response_format: {
            type: "json_object",
        },
    });

    const rawResponse =
        completion.choices[0]?.message?.content;

    if (!rawResponse) {
        throw new Error("Alpha AI returned an empty response.");
    }

    let aiData;

    try {
        aiData = JSON.parse(rawResponse);
    } catch (error) {
        console.error("Alpha AI JSON parsing error:", error);
        throw new Error("Alpha AI returned an invalid response format.");
    }

    // Verify every recommended ID against our real dataset
    const validIds = Array.isArray(aiData.recommendedIds)
        ? aiData.recommendedIds
        : [];
    console.log("AI recommended IDs:", validIds);
    console.log("Actual PG IDs:", pgs.map((pg) => pg.id));

    const recommendations = validIds
        .map((id) => pgs.find((pg) => String(pg.id) === String(id)))
        .filter(Boolean);

    return {
        reply:
            typeof aiData.reply === "string"
                ? aiData.reply
                : "I couldn't generate a response. Please try again.",

        recommendations,
    };
}
