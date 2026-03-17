import { exampleQuestions } from "@/lib/chat";

interface ExampleQuestionsProps {
  onSelectQuestion: (question: string) => void;
}

export function ExampleQuestions({ onSelectQuestion }: ExampleQuestionsProps) {
  return (
    <div className="p-4 bg-gray-50 border-b">
      <h3 className="text-sm font-semibold text-gray-700 mb-3">
        Need some ideas? Try these questions:
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {exampleQuestions.map((question, index) => (
          <button
            key={index}
            onClick={() => onSelectQuestion(question)}
            className="text-left p-3 bg-white border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors text-sm text-gray-700"
          >
            {question}
          </button>
        ))}
      </div>
    </div>
  );
}
