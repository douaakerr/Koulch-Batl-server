import express from "express";

import {
  createContact,
  deleteContact,
  getContact,
  getContacts,
  updateContact,
} from "../../controllers/formcController.js";

const router = express.Router();

router.post("/", createContact);

router.get("/", getContacts);

router.get("/:id", getContact);

router.put("/:id", updateContact);

router.delete("/:id", deleteContact);

export default router;
