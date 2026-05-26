import express from "express";

import registerUserController from "./controllers/registerUserController.ts";
import getUserAllController from "./controllers/getUserAllController.ts";
import getUserByIdController from "./controllers/getUserByIdController.ts";
import updateUserController from "./controllers/updateUserController.ts";
import deleteUserController from "./controllers/deleteUserController.ts";

const server = express();
server.use(express.json());

server.post("/users", registerUserController.handle);
server.get("/users", getUserAllController.handle);
server.get("/users/:id", getUserByIdController.handle);
server.put("/users/:id", updateUserController.handle);
server.delete("/users/:id", deleteUserController.handle);

server.listen(3333, () => {
  console.log("servidor online na porta 3333");
});
