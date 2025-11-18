console.log("Loaded JWT_SECRET =", process.env.JWT_SECRET);
import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 4000;

connectDB(process.env.MONGO_URI || "mongodb://localhost:27017/knowledge_hub")
  .then(() => {
    app.listen(PORT, () =>
      console.log(`Server running on port ${PORT}`)
    );
  })
  .catch((err) => {
    console.error("DB connect error", err);
    process.exit(1);
  });