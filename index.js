import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import routes from "./route/productRoutes.js";

dotenv.config();

const DB_URL = process.env.MONGODB_URL;
const PORT = process.env.PORT;

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use("/api", routes);

mongoose
  .connect(DB_URL)
  .then(() => {
    console.log("DB connected successfully");
  })
  .catch((err) => {
    console.log("Error in connecting to DB", err);
  });

app.listen(PORT, () => {
  console.log("Server live on", PORT);
});
