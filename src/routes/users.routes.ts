import { Router } from "express";
import multer from "multer";

import registerUserController from "../controllers/registerUserController.ts";
import getUserAllController from "../controllers/getUserAllController.ts";
import getUserByIdController from "../controllers/getUserByIdController.ts";
import updateUserController from "../controllers/updateUserController.ts";
import deleteUserController from "../controllers/deleteUserController.ts";
import authenticateController from "../controllers/authenticateController.ts";
import updateAvatarController from "../controllers/updateAvatarController.ts";

import { verifyToken } from "../middlewares/verifyToken.ts";

import config from "../config/upload.ts";


const uploadMulterUser = multer(config.upload("uploads/userImg"));


const routesUsers = Router();

//rota upload de arquivo do usuário
routesUsers.patch(
  "/me/avatar",
  verifyToken,
  uploadMulterUser.single("avatar"),
  updateAvatarController.handle,
);
//rota autenticação
routesUsers.post("/login", authenticateController.handle);

//rotas do crud usuário
routesUsers.post("/users", registerUserController.handle);
routesUsers.get("/users", verifyToken, getUserAllController.handle);
routesUsers.get("/users/:id", verifyToken, getUserByIdController.handle);
routesUsers.put("/users/:id", verifyToken, updateUserController.handle);
routesUsers.delete("/users", verifyToken, deleteUserController.handle);

export { routesUsers };
