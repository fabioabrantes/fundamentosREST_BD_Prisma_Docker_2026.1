import crypto from "node:crypto";
import multer from "multer";
import { resolve } from "node:path";
import type { Request } from "express";
import type { FileFilterCallback } from "multer";

const config = {
  upload(folder: string) {
    return {
      storage: multer.diskStorage({
        destination: resolve(process.cwd(), folder),
        filename: (request, file, callback) => {
          const fileHash = crypto.randomBytes(16).toString("hex");
          const filename = `${fileHash}-${file.originalname}`;

          return callback(null, filename);
        },
      }),
      limits: {
        fileSize: 5 * 1024 * 1024, // 5MB
      },
      fileFilter: (
        req: Request,
        file: Express.Multer.File,
        cb: FileFilterCallback,
      ) => {
        const allowed = [
          "image/jpeg",
          "image/png",
          "image/webp",
          "application/pdf",
        ];
        if (!allowed.includes(file.mimetype)) {
          cb(new Error("Tipo de arquivo inválido"));
          return;
        }
        cb(null, true);
      },
    };
  },
};

export default config;
