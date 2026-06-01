import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
export function verifyToken(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header) {
    return res.status(403).json({ message: "token nõa fornecido" });
  }
  try {
    const [Bearer, token] = header.split(" ");
    const payload = jwt.verify(token, process.env.TOKEN_KEY!);
    req.userId = payload.sub as string;

    next();
  } catch (error) {
    res.status(401).json({ message: "token invalido" });
  }
}
