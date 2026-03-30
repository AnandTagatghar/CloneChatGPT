import {} from "@google/genai";
import ai from "../config/connect_to gemini.js";

export async function get_gemini_response(prompt, history_list) {
  const chats = ai.chats.create({
    model: "gemini-2.5-flash-lite",
    history: history_list || [],
  });

  const response = await chats.sendMessage({
    message: prompt,
  });

  return response.candidates[0].content;
}
