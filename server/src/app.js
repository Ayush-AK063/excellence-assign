import express from "express";
import bodyParser from "body-parser";
import cors from "cors";

import authRoutes from "./routes/authRoute.js";
import articleRoutes from "./routes/articlesRoute.js";

const app = express();

app.use(cors());
app.use(bodyParser.json({ limit: "5mb" }));

app.use("/auth", authRoutes);
app.use("/articles", articleRoutes);

app.get("/", (req, res) => res.send({ status: "ok" }));

export default app;
