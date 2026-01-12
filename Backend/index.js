import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import AIRoutes from "./routes/ai.routes.js";
import ChatRoutes from "./routes/chats.routes.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("Mongodb connected"))
  .catch((err) => console.log(err));

app.use("/api/ai", AIRoutes);
app.use("/chats", ChatRoutes);

const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`Server running at ${PORT}`));
