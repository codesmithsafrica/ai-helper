import { NextResponse } from "next/server";

export async function GET() {
  try {
    // List of actually available Google Gemini models based on API v1beta
    const availableModels = [
      {
        name: "gemini-1.5-flash",
        description: "Fast and efficient model for quick responses",
        maxTokens: 1000000,
        contextWindow: "1M tokens",
        recommended: true,
        supported: true
      },
      {
        name: "gemini-1.5-flash-8b",
        description: "Lighter version of flash model",
        maxTokens: 1000000,
        contextWindow: "1M tokens",
        recommended: false,
        supported: true
      },
      {
        name: "gemini-1.5-pro",
        description: "More capable model (may not be available in all regions)",
        maxTokens: 2000000,
        contextWindow: "2M tokens",
        recommended: false,
        supported: false,
        note: "Not available for generateContent in v1beta API"
      },
      {
        name: "gemini-1.0-pro",
        description: "Legacy model",
        maxTokens: 30720,
        contextWindow: "30K tokens",
        recommended: false,
        supported: false,
        note: "Deprecated model"
      }
    ];

    // Test if we can access the API with the current key
    const apiKey = process.env.GOOGLE_GEMINI_API_KEY;
    const apiKeyStatus = apiKey ? {
      configured: true,
      length: apiKey.length,
      startsWith: apiKey.substring(0, 10) + "..."
    } : {
      configured: false,
      message: "API key not found in environment variables"
    };

    return NextResponse.json({
      success: true,
      apiKeyStatus,
      availableModels,
      usage: {
        recommended: "Use gemini-1.5-flash for best performance and cost efficiency",
        testing: "Try different models if you encounter issues"
      }
    });

  } catch (error) {
    console.error("Error in models API:", error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
      availableModels: [
        {
          name: "gemini-1.5-flash",
          description: "Fast and efficient model for quick responses",
          maxTokens: 1000000,
          contextWindow: "1M tokens",
          recommended: true
        }
      ]
    }, { status: 500 });
  }
}
