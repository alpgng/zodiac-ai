// src/app/api/free/first-reading/route.ts
import { NextResponse } from "next/server";
import { z } from "zod";
import { openai, FreeReadingResponse } from "@/lib/openai";

const bodySchema = z.object({
  birthDate: z.string().min(4, "birthDate gerekli"),
  birthTime: z.string().optional().default(""),
  birthLocation: z.string().optional().default(""),
});

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = bodySchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "INVALID_BODY", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { birthDate, birthTime, birthLocation } = parsed.data;

    const systemPrompt =
      "Sen astroloji konusunda uzman bir asistansın. " +
      "Sadece **GEÇERLİ JSON** döndür. Açıklama ya da ek metin yazma. " +
      "Cevabın şu JSON şemasına UYMALI:\n" +
      `{
        "title": string,
        "summary": string,
        "personality": string,
        "love": string,
        "career": string,
        "strengths": string[],
        "challenges": string[],
        "advice": string
      }\n\n` +
      "Metinlerini samimi, motive edici ve kesin kader iddiası içermeyecek şekilde yaz. " +
      "Bunların sadece eğlence amaçlı astrolojik yorumlar olduğunu unutma.";

    const userPrompt = `
Kullanıcının doğum bilgileri:

- Doğum tarihi: ${birthDate}
- Doğum saati: ${birthTime || "bilinmiyor"}
- Doğum yeri: ${birthLocation || "bilinmiyor"}

Bu bilgilere göre, üstteki JSON şemasına uygun tek bir JSON nesnesi üret.
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.8,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
    });

    const content = completion.choices[0]?.message?.content;

    if (!content) {
      return NextResponse.json(
        { error: "NO_CONTENT_FROM_OPENAI" },
        { status: 500 }
      );
    }

    let data: FreeReadingResponse;
    try {
      data = JSON.parse(content) as FreeReadingResponse;
    } catch (err) {
      // Model bazen JSON dışına çıkarsa: fallback
      return NextResponse.json(
        {
          error: "INVALID_JSON_FROM_OPENAI",
          raw: content,
        },
        { status: 500 }
      );
    }

    // Burada istersen Supabase'e loglayabilirsin (free_readings tablosu vs.)
    // Şimdilik sadece response’u dönüyoruz.

    return NextResponse.json(data);
  } catch (err) {
    console.error("free/first-reading error:", err);
    return NextResponse.json(
      { error: "INTERNAL_SERVER_ERROR" },
      { status: 500 }
    );
  }
}
