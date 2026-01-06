import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import connectDB from "./src/configs/db.config.js";

const PORT = process.env.PORT || 3000;

try {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
} catch (error) {
  console.error("Server startup failed");
  console.error(error.message);
  process.exit(1);
}
