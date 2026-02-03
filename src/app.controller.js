import dotenv from "dotenv";
import { connectDB, synctables} from "./DB/connection.js";
import "./DB/Models/associations.js";

import { postRouter, userRouter, commentRouter } from "./Modules/index.js"
dotenv.config({ path: "./src/config/dev.env" })

const bootstrap = async (app, express) => {
    app.use(express.json());

    await connectDB();
    await synctables();

    app.use("/posts", postRouter);
    app.use("/users", userRouter);
    app.use("/comments", commentRouter);
};

export default bootstrap;