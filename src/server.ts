import path from "node:path";

import express from "express";
import multer from "multer";
import cors from "cors";

import registerUserController from "./controllers/registerUserController.ts";
import getUserAllController from "./controllers/getUserAllController.ts";
import getUserByIdController from "./controllers/getUserByIdController.ts";
import updateUserController from "./controllers/updateUserController.ts";
import deleteUserController from "./controllers/deleteUserController.ts";
// autenticação controller
import authenticateController from "./controllers/authenticateController.ts";
// upload de arquivo do usuario
import updateAvatarController from "./controllers/updateAvatarController.ts";

import { verifyToken } from "./middlewares/verifyToken.ts";
import { tratadorErros } from "./middlewares/handleErrors.ts";

import config from "./config/upload.ts";
const uploadMulter = multer(config.upload("uploads/userImg"));

const server = express();
server.use(express.json());
server.use(cors());

//rota upload de arquivo do usuário
server.patch(
  "/me/avatar",
  verifyToken,
  uploadMulter.single("avatar"),
  updateAvatarController.handle,
);
//rota autenticação
server.post("/login", authenticateController.handle);

//rotas do crud usuário

server.post("/users", registerUserController.handle);
server.get("/users", verifyToken, getUserAllController.handle);
server.get("/users/:id", verifyToken, getUserByIdController.handle);
server.put("/users/:id", verifyToken, updateUserController.handle);
server.delete("/users", verifyToken, deleteUserController.handle);
server.use(
  "/uploads/userImg",
  express.static(path.resolve(process.cwd(), "uploads", "userImg")),
);

server.use(tratadorErros);

server.listen(3333, () => {
  console.log("servidor online na porta 3333");
});
