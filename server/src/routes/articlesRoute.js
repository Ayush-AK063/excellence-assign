import express from "express";
import * as articleController from "../controllers/articleController.js";
import auth from "../middleware/authMiddleware.js";
import { permit } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.use(auth);

router.post("/", articleController.createArticle);
router.get("/", articleController.getAll);
router.get("/:id", articleController.getOne);
router.put("/:id", articleController.updateArticle);

// summarize route
router.post("/:id/summarize", articleController.summarize);

// delete (admin only)
router.delete("/:id", permit("admin"), articleController.deleteArticle);

export default router;

