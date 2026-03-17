import { useState } from "react";
import { TestTube, Loader2, CheckCircle, XCircle } from "lucide-react";

interface Model {
  name: string;
  description: string;
  maxTokens: number;
  contextWindow: string;
  recommended: boolean;
  supported: boolean;
  note?: string;
}

interface ModelTesterProps {
  onModelSelect?: (modelName: string) => void;
}

export function ModelTester({ onModelSelect }: ModelTesterProps) {
  const [models, setModels] = useState<Model[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [testResults, setTestResults] = useState<Record<string, { success: boolean; message: string }>>({});

  const fetchModels = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/models");
      const data = await response.json();
      
      if (data.success) {
        setModels(data.availableModels);
        console.log("API Key Status:", data.apiKeyStatus);
      } else {
        console.error("Failed to fetch models:", data.error);
      }
    } catch (error) {
      console.error("Error fetching models:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const testModel = async (modelName: string) => {
    setTestResults(prev => ({ ...prev, [modelName]: { success: false, message: "Testing..." } }));
    
    try {
      const response = await fetch("/api/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          modelName,
          message: "What is 2+2? Please answer in one sentence."
        })
      });

      const data = await response.json();
      
      if (data.success) {
        setTestResults(prev => ({ 
          ...prev, 
          [modelName]: { 
            success: true, 
            message: `✅ ${data.message}` 
          } 
        }));
      } else {
        setTestResults(prev => ({ 
          ...prev, 
          [modelName]: { 
            success: false, 
            message: `❌ ${data.error}` 
          } 
        }));
      }
    } catch (error) {
      setTestResults(prev => ({ 
        ...prev, 
        [modelName]: { 
          success: false, 
          message: `❌ Network error` 
        } 
      }));
    }
  };

  return (
    <div className="p-4 bg-white border rounded-lg">
      <div className="flex items-center gap-2 mb-4">
        <TestTube className="w-5 h-5 text-purple-600" />
        <h3 className="font-semibold text-gray-900">Model Testing</h3>
      </div>

      <button
        onClick={fetchModels}
        disabled={isLoading}
        className="mb-4 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-300 flex items-center gap-2"
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <TestTube className="w-4 h-4" />
        )}
        {isLoading ? "Loading..." : "Load Available Models"}
      </button>

      {models.length > 0 && (
        <div className="space-y-3">
          {models.map((model) => (
            <div key={model.name} className={`border rounded-lg p-3 ${!model.supported ? 'opacity-50' : ''}`}>
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4 className="font-medium text-gray-900 flex items-center gap-2">
                    {model.name}
                    {model.recommended && (
                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                        Recommended
                      </span>
                    )}
                    {!model.supported && (
                      <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
                        Not Supported
                      </span>
                    )}
                  </h4>
                  <p className="text-sm text-gray-600">{model.description}</p>
                  <p className="text-xs text-gray-500">
                    Context: {model.contextWindow} • Max: {model.maxTokens.toLocaleString()} tokens
                  </p>
                  {model.note && (
                    <p className="text-xs text-orange-600 mt-1">{model.note}</p>
                  )}
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => testModel(model.name)}
                  disabled={!model.supported}
                  className={`px-3 py-1 text-white text-sm rounded ${
                    model.supported 
                      ? 'bg-blue-600 hover:bg-blue-700' 
                      : 'bg-gray-400 cursor-not-allowed'
                  }`}
                >
                  Test Model
                </button>
                {onModelSelect && model.supported && (
                  <button
                    onClick={() => onModelSelect(model.name)}
                    className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700"
                  >
                    Use This Model
                  </button>
                )}
              </div>

              {testResults[model.name] && (
                <div className={`mt-2 p-2 rounded text-sm ${
                  testResults[model.name].success 
                    ? 'bg-green-50 text-green-800' 
                    : 'bg-red-50 text-red-800'
                }`}>
                  {testResults[model.name].message}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
