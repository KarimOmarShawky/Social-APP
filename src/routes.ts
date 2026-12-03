import { Router } from "express";
import authRouter from "./app/auth/auth.routes";

export const router: Router = Router();

router.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

router.use("/auth", authRouter);
