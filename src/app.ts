import "dotenv/config";
import express, { Request, Response } from "express";
import cors from "cors";
import routes from "./routes";

const app = express();
app.use(express.json());
app.use(cors());

app.use(routes);

app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({ message: "Health is okay." });
});

export default app;
