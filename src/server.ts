import "./@types/express.d.ts";

import express from "express";

import registerUserController from "./controllers/registerUserController.ts";
import getUserAllController from "./controllers/getUserAllController.ts";
import getUserByIdController from "./controllers/getUserByIdController.ts";
import updateUserController from "./controllers/updateUserController.ts";
import deleteUserController from "./controllers/deleteUserController.ts";

// autenticação controller
import authenticateController from "./controllers/authenticateController.ts";
import { verifyToken } from "./middlewares/verifyToken.ts";

const server = express();
server.use(express.json());

//rota autenticação
server.post("/login", authenticateController.handle);

//rotas do crud usuário
server.post("/users", registerUserController.handle);
server.get("/users", verifyToken, getUserAllController.handle);
server.get("/users/:id", verifyToken, getUserByIdController.handle);
server.put("/users/:id", verifyToken, updateUserController.handle);
server.delete("/users", verifyToken, deleteUserController.handle);

server.listen(3333, () => {
  console.log("servidor online na porta 3333");
});
