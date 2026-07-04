import express from "express"
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import userRouter from "./routes/user.route.js";
import bookRouter from "./routes/book.route.js";
import aiRouter from "./routes/ai.route.js";
import exportRouter from "./routes/export.route.js";

const app = express();

//middlewares
app.use(cors({
    credentials: true
}))
app.use(express.json({limit: "100kb"}))


//api declaration
app.use('/api/user',userRouter);
app.use('/api/book',bookRouter);
app.use('/api/ai',aiRouter);
app.use('/api/export',exportRouter);

export {app}