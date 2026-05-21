import "./env.js"; 
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import routerAuth from "./routes/users-routes/users_route.js";
import dotenv from "dotenv";
dotenv.config();

const DATABASE_URL = process.env.DATABASE_URL;

const app = express();

mongoose.connect(DATABASE_URL, {
  family: 4, // Force IPv4 instead of IPv6
  serverSelectionTimeoutMS: 5000,
})
  .then(() => {
    console.log("Connected!!");
  })
  .catch((err) => {
    console.error("MongoDB connection error:");
    console.error(err);
  });

app.use(cors());
app.use(express.json());

app.use("/api/auth", routerAuth);

export default app;