import { useEffect, useRef, useState } from "react";
import axios from "axios";
import Markdown from "react-markdown";
import Sidebar from "./Sidebar";
import { useChat } from "./context/ChatContext";

export default function App() {
  const { chats, activeChatId, refetchChats } = useChat();

  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [fullResponse, setFullResponse] = useState("");
  const [displayedResponse, setDisplayedResponse] = useState("");

  const bottomRef = useRef(null);

  /* Load selected chat */
  useEffect(() => {
    if (!activeChatId || chats.length === 0) {
      setPrompt("");
      setFullResponse("");
      setDisplayedResponse("");
      return;
    }

    const onechat = chats.find((chat) => chat._id === activeChatId);
    if (!onechat) return;

    setPrompt(onechat.question);
    setFullResponse(onechat.answer || "");
    animateText(onechat.answer || "");
  }, [activeChatId, chats]);

  /* Auto scroll while animating */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [displayedResponse]);

  const sendPrompt = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setFullResponse("");
    setDisplayedResponse("");

    try {
      const res = await axios.post("http://localhost:8000/api/ai", {
        prompt,
        chatId: activeChatId,
      });

      const text = res.data.reply;
      refetchChats();
      setFullResponse(text);
      animateText(text);
    } catch (err) {
      setDisplayedResponse("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const animateText = (text) => {
    if (!text) return;

    const words = text.split(" ");
    let index = 0;

    const interval = setInterval(() => {
      setDisplayedResponse((prev) => prev + words[index] + " ");
      index++;

      if (index >= words.length) {
        clearInterval(interval);
      }
    }, 10);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-start">
      <Sidebar />

      {/* Main Chat */}
      <div className="flex-1 flex justify-center">
        <div className="w-full max-w-3xl bg-white rounded-xl shadow-lg p-6 relative mt-6">
          <h1 className="text-2xl font-semibold text-gray-800 mb-4">
            AI Assistant
          </h1>

          {/* Input */}
          <textarea
            className="w-full min-h-32 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-gray-100"
            placeholder="Ask something..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            disabled={loading}
          />

          {/* Button */}
          <div className="mt-4 flex justify-end">
            <button
              onClick={sendPrompt}
              disabled={loading}
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition disabled:opacity-50"
            >
              {loading ? "Thinking..." : "Ask AI"}
            </button>
          </div>

          {/* Response */}
          {displayedResponse && (
            <div className="mt-6 p-4 bg-indigo-50 border border-indigo-100 rounded-lg markdown-body max-h-96 overflow-y-auto">
              <Markdown>{displayedResponse}</Markdown>
              <div ref={bottomRef} />
            </div>
          )}

          {/* Loader */}
          {loading && (
            <div className="absolute inset-0 bg-white/80 flex flex-col items-center justify-center rounded-xl">
              <div className="w-10 h-10 border-4 border-indigo-300 border-t-indigo-600 rounded-full animate-spin"></div>
              <p className="mt-3 text-gray-600 text-sm">
                AI is generating response...
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
