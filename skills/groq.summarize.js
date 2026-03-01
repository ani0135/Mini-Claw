import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

export async function run({ emails }) {
  if (!emails) {
    throw new Error("No emails passed to groq.summarize");
  }

  const response = await axios.post(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: "Summarize the following emails clearly and concisely."
        },
        {
          role: "user",
          content: emails
        }
      ]
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json"
      }
    }
  );

  return response.data.choices[0].message.content;
}