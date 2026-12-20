
import { Brain, Sparkles, Zap } from "lucide-react";

const models = [
  {
    name: "NexusGPT",
    description: "General-purpose AI assistant for everyday tasks.",
    category: "Language Model",
    status: "Available",
  },
  {
    name: "NexusVision",
    description: "AI-powered image understanding and analysis.",
    category: "Vision Model",
    status: "Coming Soon",
  },
  {
    name: "NexusCode",
    description: "Intelligent coding and programming assistant.",
    category: "Coding Model",
    status: "Coming Soon",
  },
];

function Models() {
  return (
    <div className="min-h-screen bg-[#0b1020] text-white p-8">
      <div className="flex items-center gap-3 mb-2">
        <Brain className="text-violet-400" size={30} />
        <h1 className="text-3xl font-bold">AI Models</h1>
      </div>

      <p className="text-gray-400 mb-8">
        Explore the intelligent models available in NexusAI.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {models.map((model) => (
          <div
            key={model.name}
            className="bg-[#111827] border border-gray-800 rounded-2xl p-6"
          >
            <div className="bg-violet-500/10 text-violet-400 p-3 rounded-xl w-fit">
              <Sparkles size={25} />
            </div>

            <h2 className="text-xl font-bold mt-5">{model.name}</h2>

            <p className="text-gray-400 text-sm mt-2">
              {model.description}
            </p>

            <div className="flex justify-between items-center mt-6">
              <span className="text-xs text-gray-500">
                {model.category}
              </span>

              <span className="text-xs text-violet-400">
                {model.status}
              </span>
            </div>

            <button
              disabled={model.status !== "Available"}
              className="w-full mt-6 bg-violet-600 disabled:bg-gray-700 disabled:text-gray-400 p-3 rounded-xl flex items-center justify-center gap-2"
            >
              <Zap size={16} />
              {model.status === "Available" ? "Use Model" : "Coming Soon"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Models;  
