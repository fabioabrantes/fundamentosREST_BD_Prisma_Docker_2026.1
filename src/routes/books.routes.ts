import { Router } from "express";
import multer from "multer";

import registerBookController from "../controllers/registerBookController.ts";
import getAllBookController from "../controllers/getAllBookController.ts";

import { verifyToken } from "../middlewares/verifyToken.ts";
import config from "../config/upload.ts";

const uploadMulterBook = multer(config.upload("uploads/bookImgs"));

const routesBooks = Router();

// rotas do livros
routesBooks.post(
  "/books",
  verifyToken,
  uploadMulterBook.array("pictureName"),
  registerBookController.handle,
);
routesBooks.get("/books", verifyToken, getAllBookController.handle);

export { routesBooks };
