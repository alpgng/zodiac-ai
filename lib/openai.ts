// src/lib/openai.ts
import OpenAI from "openai";

if (!process.env.OPENAI_API_KEY) {
  throw new Error("OPENAI_API_KEY env değişkeni eksik");
}

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Free trial için kullanacağımız tip
export type FreeReadingResponse = {
  title: string;
  summary: string;
  personality: string;
  love: string;
  career: string;
  strengths: string[];
  challenges: string[];
  advice: string;
};
