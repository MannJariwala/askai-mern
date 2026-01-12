import { useChat } from "./context/ChatContext";

const Sidebar = () => {
  const { chats, activeChatId, setActiveChatId, startNewChat, loadingChats } =
    useChat();

  return (
    <div className="w-72 h-screen bg-gray-200 flex flex-col sticky top-0">
      {/* Header */}
      <div className="p-4 border-b border-gray-300">
        <button
          onClick={startNewChat}
          className="w-full px-3 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-sm font-medium text-white transition"
        >
          + New Chat
        </button>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {loadingChats && (
          <p className="text-gray-500 text-sm text-center mt-4">
            Loading chats...
          </p>
        )}

        {!loadingChats && chats.length === 0 && (
          <p className="text-gray-500 text-sm text-center mt-4">No chats yet</p>
        )}

        {chats.map((chat) => (
          <button
            key={chat._id}
            onClick={() => setActiveChatId(chat._id)}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition truncate
              ${
                activeChatId === chat._id
                  ? "bg-indigo-600 text-white"
                  : "hover:bg-gray-300 text-gray-900"
              }
            `}
          >
            {chat.question || "Untitled Chat"}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
