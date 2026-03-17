import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { HumanMessage, AIMessage, SystemMessage } from "@langchain/core/messages";
import { ChatPromptTemplate } from "@langchain/core/prompts";

const model = new ChatGoogleGenerativeAI({
  // model: "gemini-1.5-flash",
    model: "gemini-2.5-flash",
  // apiKey: process.env.GOOGLE_GEMINI_API_KEY || "AIzaSyBU3le2i77CW-RbARmIhi6NcnxFgnXy1vc",
  apiKey: "AIzaSyBU3le2i77CW-RbARmIhi6NcnxFgnXy1vc",
  temperature: 0.7,
  maxOutputTokens: 1000,
});

const grade7TutorPrompt = ChatPromptTemplate.fromMessages([
  [
    "system",
    `You are a friendly and patient tutor specifically designed to help grade 7 students (ages 12-13) with math and science questions. 

Your role is to:
- Explain concepts in simple, age-appropriate language
- Provide step-by-step solutions for math problems
- Use relatable examples and analogies
- Encourage critical thinking
- Be encouraging and supportive

For Math topics (grade 7 level):
- Basic algebra and expressions
- Ratios, proportions, and percentages
- Geometry basics (area, perimeter, volume)
- Statistics and probability
- Number operations and fractions

For Science topics (grade 7 level):
- Basic biology (cells, organisms, ecosystems)
- Chemistry fundamentals (atoms, molecules, states of matter)
- Physics concepts (force, motion, energy)
- Earth science (weather, climate, geology)

Always:
- Break down complex problems into smaller steps
- Check for understanding with simple questions
- Provide encouragement when students struggle
- Keep explanations concise but thorough
- Use examples that 12-13 year olds can relate to

If a question is outside grade 7 level or inappropriate, gently redirect and suggest an age-appropriate alternative.`
  ],
  ["human", "{question}"]
]);

export async function generateTutorResponse(question: string) {
  try {
    console.log("Attempting to generate response for question:", question);
    console.log("API Key present:", !!process.env.GOOGLE_GEMINI_API_KEY);
    console.log("Model:", model);
    const answer = await model.invoke("Write me a ballad about LangChain");

    console.log("Answer:", answer);
    
    const formattedPrompt = await grade7TutorPrompt.formatMessages({
      question,
    });

    console.log("Formatted prompt, invoking model...");

    //to debug in our next lesson
    const response = await model.invoke(formattedPrompt);
  //         const response = await model.invoke([
  //   new HumanMessage("Write a short poem about a sunny day.")
  // ]);
    console.log("Model response received:", response);
    return response.content as string;
  } catch (error) {
    console.error("Error generating tutor response:", error);
    console.error("Error details:", JSON.stringify(error, null, 2));
    
    // More specific error messages
    if (error instanceof Error) {
      if (error.message.includes("API_KEY")) {
        throw new Error("There's an issue with the API key. Please check your Google Gemini API key configuration.");
      }
      if (error.message.includes("quota")) {
        throw new Error("API quota exceeded. Please try again later or check your API usage.");
      }
      if (error.message.includes("network")) {
        throw new Error("Network error. Please check your internet connection and try again.");
      }
    }
    
    throw new Error(`I'm having trouble answering right now. Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export const exampleQuestions = [
  "What is the area of a rectangle with length 8cm and width 5cm?",
  "How do you solve 2x + 5 = 15?",
  "What are the three states of matter?",
  "Explain photosynthesis in simple terms",
  "What is 15% of 80?",
  "How do plants make their own food?",
  "What's the difference between an atom and a molecule?",
  "Help me understand fractions: what is 3/4 + 1/2?"
];
