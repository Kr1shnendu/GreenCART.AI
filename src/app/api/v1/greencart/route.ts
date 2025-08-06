// app/api/greencart/route.ts
import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { productLink } = body;

    if (!productLink) {
      return NextResponse.json(
        { error: "Product link is required" },
        { status: 400 }
      );
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `
You are an Eco-consumption expert. Analyze this product:
"${productLink}"

Tasks:
1. Sustainability analysis (carbon footprint, packaging, brand ethics) under 400 characters in bullet points.
2. Suggest 3 greener alternatives with less carbon footprint comparing:
  - Carbon emissions
  - Packaging recyclability
  - Ethical manufacturing
  under 400 characters in bullet points.
3. Provide a concise comparison table.
    `;

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.5
      },
    });

    const responseText = result.response.text().trim();

    return NextResponse.json({ result: responseText });
  } catch (error) {
    console.error("Error generating alternatives:", error);
    return NextResponse.json(
      { error: "Failed to generate alternatives" },
      { status: 500 }
    );
  }
}
