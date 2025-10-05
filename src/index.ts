import express, { type Request, type Response } from "express";
import cors from "cors";
const app = express();

const { PORT } = process.env;

const tasks = [];

app.use(cors());
app.use(express.json());

app.listen(PORT || 3001, () => {
  console.log("Server is running ");
});

// health check
app.get("/health-check", (req: Request, res: Response) => {
  res.send("Server is healthy");
});

app.post("/api/task", (req: Request, res: Response) => {
  tasks.push(req.body);
  console.log("Synced task:", req.body);
  res.status(201).send({ success: true });
});
