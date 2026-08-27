import { Router } from "express";
import { uploadImage } from "../../controllers/uploadImage.js";
import upload from "../../middleware/upload.js";
import Contactform from "../../routes/v1/contactform.js";
import Product from "../v1/product.js";
import category from "./category.js";
import newsletter from "./newsLetter.js";
import users from "./users.js";

const router = Router();

router.use("/products", Product);
router.use("/users", users);
router.use("/category", category);
router.use("/newsletter", newsletter);
router.use("/form", Contactform);
router.post("/profile-image", upload.single("profileImage"), uploadImage);

export default router;
