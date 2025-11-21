import{ Router } from "express"
import { generateAi } from "../controllers/ai.controller";

const aiRouter = Router();
aiRouter.post("/generate",generateAi);
export default aiRouter;

