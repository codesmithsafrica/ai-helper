# Grade 7 Math & Science Tutor Chatbot

An intelligent chatbot application built with Next.js, TypeScript, and Tailwind CSS that helps grade 7 students with math and science questions using natural language processing powered by LangChain and Google Gemini.

## Features

- 🤖 AI-powered tutoring for grade 7 math and science
- 💬 Interactive chat interface with real-time responses
- 📱 Responsive design for mobile and desktop
- 🎯 Age-appropriate explanations and examples
- ⚡ Fast responses using Google Gemini API

## Setup

### Prerequisites

- Node.js 18+ installed
- Google Gemini API key

### Installation

1. Clone the repository and install dependencies:
```bash
npm install
```

2. Create a `.env.local` file in the root directory:
```env
GOOGLE_GEMINI_API_KEY=your_gemini_api_key_here
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Getting a Google Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Copy the key and add it to your `.env.local` file

## Usage

- Ask questions about grade 7 math topics (algebra, geometry, statistics)
- Get help with science concepts (biology, chemistry, physics)
- Receive step-by-step explanations for problem-solving
- Use example questions to get started

## Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **LangChain** - LLM framework
- **Google Gemini** - AI model
- **Lucide React** - Icons

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
