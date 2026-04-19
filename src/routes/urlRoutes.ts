import * as urlController from "#/controllers/urlController";
import { validateRequest } from "#/middlewares/validateRequest";
import { UrlSchema } from "#/validators/urlValidator";
import { Router } from "express";

const router = Router();

router.post("/shorten", validateRequest(UrlSchema), urlController.createUrl);

export default router;
