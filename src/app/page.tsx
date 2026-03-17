"use client";

import { useState, useRef, useEffect } from "react";
import { ChatMessage } from "@/components/ChatMessage";
import { ChatInput } from "@/components/ChatInput";
import { ExampleQuestions } from "@/components/ExampleQuestions";
import { ModelTester } from "@/components/ModelTester";
import { generateTutorResponse } from "@/lib/chat";
import { Brain, BookOpen, Calculator, Settings } from "lucide-react";

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: "Hi! I'm your Grade 7 Math & Science tutor. I can help you with algebra, geometry, biology, chemistry, and more! What would you like to learn about today?",
      isUser: false,
      timestamp: new Date(),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [showModelTester, setShowModelTester] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (message: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      content: message,
      isUser: true,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    console.log("reached", message);
    try {

      const response = await generateTutorResponse(message);
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: response,
        isUser: false,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "Sorry, I'm having trouble answering right now. Please try again or ask your question differently.",
        isUser: false,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleExampleQuestion = (question: string) => {
    handleSendMessage(question);
  };

  const handleModelSelect = (modelName: string) => {
    console.log("Selected model:", modelName);
    // You could update the model in the chat configuration here
    setShowModelTester(false);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 p-6 hidden lg:block">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Grade 7 Tutor</h1>
            <p className="text-sm text-gray-600">Math & Science Helper</p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <Calculator className="w-4 h-4" />
              Math Topics
            </h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Algebra & Expressions</li>
              <li>• Ratios & Proportions</li>
              <li>• Geometry Basics</li>
              <li>• Statistics & Probability</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Science Topics
            </h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Biology & Cells</li>
              <li>• Chemistry Basics</li>
              <li>• Physics Concepts</li>
              <li>• Earth Science</li>
            </ul>
          </div>
        </div>

        {/* Model Tester Section */}
        <div className="mt-6">
          <button
            onClick={() => setShowModelTester(!showModelTester)}
            className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center justify-center gap-2"
          >
            <Settings className="w-4 h-4" />
            {showModelTester ? "Hide" : "Show"} Model Tester
          </button>
          
          {showModelTester && (
            <div className="mt-4">
              <ModelTester onModelSelect={handleModelSelect} />
            </div>
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 p-4 lg:hidden">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">Grade 7 Tutor</h1>
              <p className="text-sm text-gray-600">Math & Science Helper</p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto">
            {messages.map((message) => (
              <ChatMessage
                key={message.id}
                message={message.content}
                isUser={message.isUser}
                timestamp={message.timestamp}
              />
            ))}
            {isLoading && (
              <div className="flex gap-3 p-4 rounded-lg bg-gray-50 mr-auto max-w-[80%]">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <Brain className="w-5 h-5 text-white animate-pulse" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600 mb-1">Tutor • Thinking...</p>
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Example Questions (only show when no messages beyond welcome) */}
        {messages.length === 1 && !isLoading && (
          <ExampleQuestions onSelectQuestion={handleExampleQuestion} />
        )}

        {/* Input */}
        <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </div>
    </div>
  );
}
