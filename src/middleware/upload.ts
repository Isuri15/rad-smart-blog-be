// multer middleware
import multer, { Multer } from "multer";

// save the RAM (store file in memory)
const storage = multer.memoryStorage();

export const upload = multer({ storage });
