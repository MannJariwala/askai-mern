import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const ChatContext = createContext(null);

export const ChatProvider = ({ children }) => {
  const [chats, setChats] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [loadingChats, setLoadingChats] = useState(true);

  const fetchChats = async () => {
    try {
      const res = await axios.get("http://localhost:8000/chats");
      setChats(res.data);
      console.log(res.data);
    } catch (err) {
      console.error("Failed to fetch chats");
    } finally {
      setLoadingChats(false);
    }
  };

  const startNewChat = () => {
    setActiveChatId(null);
  };

  useEffect(() => {
    fetchChats();
  }, []);

  return (
    <ChatContext.Provider
      value={{
        chats,
        activeChatId,
        setActiveChatId,
        startNewChat,
        loadingChats,
        refetchChats: fetchChats,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error("useChat must be used inside ChatProvider");
  }
  return context;
};
