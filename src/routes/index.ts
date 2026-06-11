import { Router } from "express";

import { routesUsers } from "./users.routes.ts";
import { routesBooks } from "./books.routes.ts";

const routes = Router();

routes.use(routesUsers);
routes.use(routesBooks);
export { routes };
