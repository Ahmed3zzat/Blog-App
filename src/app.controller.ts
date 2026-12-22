import express from "express";
import type { Express, NextFunction, Request, Response } from "express";
import { connectDB } from "./DB/connection.js";
import authRouter from "./modules/auth/auth.controller.js";
import { EmailService } from "./utils/email/email.service.js";
import blogRouter from "./modules/blog/blog.controller.js";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";

export const bootstrap = async (app: Express) => {
  const emailService = new EmailService();

  // Security Middleware
  app.use(helmet());

  // Rate Limiting
  app.use(
    rateLimit({
      windowMs: 15 * 60 * 1000, // 15 minutes
      limit: 100, // 100 requests per IP
      standardHeaders: "draft-8",
      legacyHeaders: false,
      message: {
        success: false,
        message: "Too many requests, please try again later.",
      },
    }),
  );

  app.use(express.json());

  await connectDB();

  // Email Connection
  try {
    await emailService.verifyConnection();
    console.log("Email connection established successfully");
  } catch (error) {
    console.error("Email connection failed:", error);
  }

  app.use("/auth", authRouter);
  app.use("/blog", blogRouter);

  app.get("/", (req: Request, res: Response, next: NextFunction) =>
    res.send("Hello Every"),
  );

  app.all("/{*splat}", (req: Request, res: Response, next: NextFunction) =>
    res.status(404).json({ message: "Hello Every" }),
  );

  app.use((error: Error, req: Request, res: Response, next: NextFunction) => {
    const statusCode = (error.cause as number) || 500;
    return res
      .status(statusCode)
      .json({ success: false, message: error.message, stact: error.stack });
  });
};
