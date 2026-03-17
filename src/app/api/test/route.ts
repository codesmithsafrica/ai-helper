import { NextRequest, NextResponse } from "next/server";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { HumanMessage } from "@langchain/core/messages";

export async function POST(request: NextRequest) {
  try {
    const { modelName = "gemini-1.5-flash", message = "Hello, can you respond with a simple greeting?" } = await request.json();

    const apiKey = process.env.GOOGLE_GEMINI_API_KEY;
    
    if (!apiKey) {
      return NextResponse.json({
        success: false,
        error: "API key not configured",
        details: "Please set GOOGLE_GEMINI_API_KEY in your environment variables"
      }, { status: 400 });
    }

    console.log(`Testing model: ${modelName}`);
    console.log(`API Key length: ${apiKey.length}`);

    const model = new ChatGoogleGenerativeAI({
      model: modelName,
      apiKey: apiKey,
      temperature: 0.7,
      maxOutputTokens: 100,
    });

    const response = await model.invoke([new HumanMessage(message)]);

    return NextResponse.json({
      success: true,
      modelName,
      message: response.content,
      metadata: {
        responseLength: typeof response.content === 'string' ? response.content.length : 0,
        timestamp: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error("Test API error:", error);
    
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
      details: {
        stack: error instanceof Error ? error.stack : undefined,
        timestamp: new Date().toISOString()
      }
    }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    message: "Test endpoint for Gemini models",
    usage: "POST with { modelName: string, message: string }",
    example: {
      modelName: "gemini-1.5-flash",
      message: "What is 2+2?"
    }
  });
}
