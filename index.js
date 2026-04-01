require("dotenv").config();
const { Groq } = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function run() {
  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "developer",
          content: "whats capital of india",
        },
      ],
      model: "openai/gpt-oss-120b",
      temperature: 1,
      max_tokens: 1024,
      top_p: 1,
      stream: true,
    });
    for await (const chunk of chatCompletion) {
      process.stdout.write(chunk.choices[0]?.delta?.content || "");
    }
  } catch (err) {
    console.error("Error:", err.message);
  }
}

run();
