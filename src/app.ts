import express, { type Express } from "express";
import "./lib/db/connect";
import {router} from "./routes";

const routes = express.Router();

routes.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

export function createApp(): Express {
  const app = express();

  app.use(express.json());
  app.use("/api", router);

  return app;
}


