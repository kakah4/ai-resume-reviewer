import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const { resume } = await req.json();

    if (!resume) {
      return NextResponse.json({ error: "No resume provided" }, { status: 400 });
    }

    const message = await client.messages.create({
      model: "claude-opus-4-6",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: `You are an expert resume reviewer. Review the following resume and provide structured feedback with these sections:
          
1. Overall Score (out of 10)
2. Strengths (3-5 bullet points)
3. Areas for Improvement (3-5 bullet points)
4. Quick Wins (2-3 specific changes to make immediately)

Resume:
${resume}`,
        },
      ],
    });

    const feedback = message.content[0].type === "text" ? message.content[0].text : "";

    return NextResponse.json({ feedback });
  } catch (error) {
    return NextResponse.json({ error: "Failed to analyze resume" }, { status: 500 });
  }
}