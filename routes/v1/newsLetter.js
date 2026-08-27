import { Router } from "express";

import {
  createNewsletter,
  getNewsletters,
  getNewsletter,
  updateNewsletter,
  deleteNewsletter,
} from "../../controllers/newslettercontroller.js";

const router = Router();


router.post("/", createNewsletter);
router.get("/", getNewsletters);
router.get("/:id", getNewsletter);
router.put("/:id", updateNewsletter);
router.delete("/:id", deleteNewsletter);

export default router;