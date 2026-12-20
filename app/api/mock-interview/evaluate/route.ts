
import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function POST(request: Request) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "Gemini API key is not configured." },
        { status: 500 }
      );
    }

    const body = await request.json();

    const { question, answer, category, difficulty, topic } = body;

    if (
      typeof question !== "string" ||
      typeof answer !== "string" ||
      typeof category !== "string" ||
      typeof difficulty !== "string" ||
      typeof topic !== "string"
    ) {
      return NextResponse.json(
        { error: "Invalid evaluation request." },
        { status: 400 }
      );
    }

    if (
      !question.trim() ||
      !answer.trim() ||
      answer.length > 10000 ||
      question.length > 1000 ||
      !["Technical", "HR"].includes(category) ||
      !["Beginner", "Intermediate", "Advanced"].includes(difficulty)
    ) {
      return NextResponse.json(
        { error: "Please provide a valid interview question and answer." },
        { status: 400 }
      );
    }

    const difficultyInstructions: Record<string, string> = {
      Beginner: `
Evaluate at a beginner level.
Focus on fundamental knowledge, basic understanding,
simple explanations and relevant examples.
Do not expect advanced technical knowledge.
`,
      Intermediate: `
Evaluate at an intermediate level.
Focus on deeper understanding, practical application,
problem-solving ability and clear technical explanations.
Expect relevant examples and reasoning.
`,
      Advanced: `
Evaluate at an advanced level.
Focus on technical depth, analytical reasoning,
complex problem-solving, trade-offs and practical implementation.
Expect detailed and well-structured explanations.
`,
    };

    const prompt = `
You are an experienced software engineering interviewer and career coach.

Evaluate the following student's interview answer.

Interview category: ${category}
Difficulty level: ${difficulty}
Topic: ${topic}

Difficulty-specific evaluation instructions:
${difficultyInstructions[difficulty]}

Interview question:
${question}

Student's answer:
${answer}

Evaluate the answer fairly according to the selected difficulty.
Do not reward keyword stuffing.
Do not penalize a beginner for not knowing advanced concepts.

Consider:
1. Technical or conceptual accuracy.
2. Understanding of the topic.
3. Completeness of the explanation.
4. Clarity and communication.
5. Problem-solving ability appropriate to the selected level.

Return ONLY valid JSON using exactly this structure:

{
  "score": 0,
  "accuracy": "Feedback about correctness",
  "understanding": "Feedback about concept understanding",
  "communication": "Feedback about clarity",
  "strengths": ["Strength 1", "Strength 2"],
  "improvements": ["Improvement 1", "Improvement 2"],
  "modelAnswer": "A clear example of a strong answer appropriate to the selected difficulty",
  "followUpQuestion": "One relevant follow-up interview question at the selected difficulty"
}

Score must be an integer from 0 to 100.
Be constructive, specific and appropriate for a college student.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.3,
      },
    });

    if (!response.text) {
      throw new Error("Gemini returned an empty response.");
    }

    const evaluation = JSON.parse(response.text);

    const score = Number(evaluation.score);

    if (
      !Number.isInteger(score) ||
      score < 0 ||
      score > 100 ||
      typeof evaluation.accuracy !== "string" ||
      typeof evaluation.understanding !== "string" ||
      typeof evaluation.communication !== "string" ||
      !Array.isArray(evaluation.strengths) ||
      !Array.isArray(evaluation.improvements) ||
      typeof evaluation.modelAnswer !== "string" ||
      typeof evaluation.followUpQuestion !== "string"
    ) {
      throw new Error("Gemini returned an invalid evaluation format.");
    }

    return NextResponse.json({
      success: true,
      evaluation,
    });

  } catch (error) {
    console.error("Mock interview evaluation error:", error);

    const errorMessage =
      error instanceof Error ? error.message : "Unknown server error";

    return NextResponse.json(
      {
        error:
          process.env.NODE_ENV === "development"
            ? errorMessage
            : "Unable to evaluate your answer. Please try again.",
      },
      { status: 500 }
    );
  }
}
