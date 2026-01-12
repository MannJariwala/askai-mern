import "dotenv/config";
import { GoogleGenAI } from "@google/genai";
import chatsModel from "../models/chats.model.js";

const ai = new GoogleGenAI({});

export async function handlePOSTRequest(req, res) {
  const { prompt } = req.body;
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  await chatsModel.create({ question: prompt, answer: response.text });
  
  res.status(201).json({ reply: response.text });
}
