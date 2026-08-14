import express from "express";
import cors from "cors";
import "dotenv/config";
import { clerkMiddleware } from "@clerk/express";
import { connectDB } from "./config/db.js";
import userRoutes from "./routes/user.route.js";
import adminRoutes from "./routes/admin.route.js";
import resultRoutes from "./routes/result.route.js";

const app = express();
const PORT = process.env.PORT;

// middlewares
app.use(clerkMiddleware());
app.use(cors());
app.use(express.json());
app.use("/api/users", userRoutes);

// db
connectDB();

//ROUTES
app.use("/api/admin", adminRoutes);
app.use("/api/result", resultRoutes);

app.get("/", (req, res) => {
  res.send("API Working");
});

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
