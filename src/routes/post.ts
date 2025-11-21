import { Router } from "express";   
import { authenticate } from "../middleware/auth";
import { createPost, getAllPost, getMyPost } from "../controllers/post.controller";
import { requireRole } from "../middleware/role";
import { Role } from "../models/user.model";
import { upload } from "../middleware/upload";

const router = Router();

//api/v1/post/create
router.post(
  "/create",
  authenticate,
  requireRole(Role.AUTHOR),
  upload.single("image"), // <-- මෙය වැදගත්
  createPost
);
    

//api/v1/post/
router.get("/", getAllPost);

//api/v1/post/me
router.get("/me", authenticate, requireRole(Role.AUTHOR), getMyPost);  

export default router;  

