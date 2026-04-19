import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { connectDB } from "#/config/db";
import { ENV } from "#/config/env";
import { rateLimiter } from "./middlewares/rateLimiter";
import errorHandler from "#/middlewares/errorHandler";
import urlroutes from "#/routes/urlRoutes";
import { redirectToOriginalUrl } from "./controllers/urlController";
const app = express();
connectDB();
app.use(helmet()); //security best practices
app.use(morgan("dev")); //logging middleware
//app.use(cors({ origin: ENV.FRONTEND_URL })); //enable CORS for frontend URL
app.use(express.json()); //parses json request bodies
app.use(express.urlencoded({ extended: true })); //parses urlencoded request bodies
app.disable("x-powered-by"); //security best practice - hide Express usage
app.use(rateLimiter); //apply rate limiting middleware
app.use("/api/v1", urlroutes);
app.get("/:shortCode", redirectToOriginalUrl); //redirect route for short codes
app.get("/", (req, res) => {
  res.json({ message: "Hello via Bun!" });
});
app.use(errorHandler); //global error handler

export default app;
