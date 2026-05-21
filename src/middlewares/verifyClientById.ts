import type { Request, Response, NextFunction } from "express";
/* import { clients } from "../server.ts"; */
export function verifyClientById(
  req: Request,
  resp: Response,
  next: NextFunction,
) {
  /* const { id } = req.headers;
  const ClientExists = clients.find((client) => client.id === id);

  if (!ClientExists) {
    return resp.status(400).json({ message: "Error: not client exists" });
  }
  req.client = ClientExists; */
  next();
}
