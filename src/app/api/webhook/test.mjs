import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

(async () => {
  try {
    const res = await client.chat.completions.create({
      model: "gpt-4o-realtime-preview",
      messages: [{ role: "user", content: "Bonjour, peux-tu parler ?" }],
    });
    console.log("Realtime API OK :", res);
  } catch (err) {
    console.error("Erreur Realtime API :", err);
  }
})();
