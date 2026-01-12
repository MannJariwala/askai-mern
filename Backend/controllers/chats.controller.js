import Chat from "../models/chats.model.js";

export async function handleGetChats(req, res) {
  const chats = await Chat.find({});

  res.status(200).json(chats);
}
