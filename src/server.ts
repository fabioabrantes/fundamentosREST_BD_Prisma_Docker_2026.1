import path from "node:path";
import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";

import { routes } from "./routes/index.ts";
import { tratadorErros } from "./middlewares/handleErrors.ts";

import { swaggerDocs } from "./config/swagger.ts";

const server = express();
server.use(express.json());
server.use(cors());

server.use(routes);

server.use(
  "/uploads/userImg",
  express.static(path.resolve(process.cwd(), "uploads", "userImg")),
);

server.use(
  "/uploads/bookImgs",
  express.static(path.resolve(process.cwd(), "uploads", "bookImgs")),
);

server.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

server.use(tratadorErros);

server.listen(3333, () => {
  console.log("servidor online na porta 3333");
});
