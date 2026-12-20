
import { useState } from "react";
import {
  Bot,
  Send,
  Plus,
  Sparkles,
  User,
} from "lucide-react";

function Assistant() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! I'm NexusAI. How can I help you today?",
    },
  ]);

  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", content: input },
    ]);

    setInput("");
  };

  return (
    <div className="flex flex-col h-screen bg-[#0b1020] text-white">
      <header className="h-20 border-b border-gray-800 px-8 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">AI Assistant</h1>
          <p className="text-sm text-gray-500">Your intelligent workspace</p>
        </div>

        <button
          onClick={() =>
            setMessages([
              {
                role: "assistant",
                content: "Hello! I'm NexusAI. How can I help you today?",
              },
            ])
          }
          className="flex items-center gap-2 bg-violet-600 px-4 py-2 rounded-lg"
        >
          <Plus size={18} />
          New Chat
        </button>
      </header>

      <main className="flex-1 overflow-y-auto p-8">
        <div className="max-w-3xl mx-auto space-y-6">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex gap-4 ${
                message.role === "user" ? "justify-end" : ""
              }`}
            >
              {message.role === "assistant" && (
                <div className="bg-violet-600 p-3 rounded-xl h-fit">
                  <Bot size={20} />
                </div>
              )}

              <div
                className={`max-w-xl p-4 rounded-2xl ${
                  message.role === "user"
                    ? "bg-violet-600"
                    : "bg-[#111827] border border-gray-800"
                }`}
              >
                {message.content}
              </div>

              {message.role === "user" && (
                <div className="bg-gray-700 p-3 rounded-xl h-fit">
                  <User size={20} />
                </div>
              )}
            </div>
          ))}
        </div>
      </main>

      <footer className="p-6 border-t border-gray-800">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-2 bg-[#111827] border border-gray-700 rounded-xl p-3">
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") sendMessage();
              }}
              placeholder="Ask NexusAI anything..."
              className="flex-1 bg-transparent outline-none text-white px-2"
            />

            <button
              onClick={sendMessage}
              className="bg-violet-600 p-3 rounded-lg"
            >
              <Send size={18} />
            </button>
          </div>

          <p className="text-center text-gray-500 text-xs mt-3">
            <Sparkles size={12} className="inline mr-1" />
            NexusAI can make mistakes. Verify important information.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Assistant;    
