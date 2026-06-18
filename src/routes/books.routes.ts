import { Router } from "express";
import multer from "multer";

import registerBookController from "../controllers/registerBookController.ts";
import getAllBookController from "../controllers/getAllBookController.ts";

import { verifyToken } from "../middlewares/verifyToken.ts";
import config from "../config/upload.ts";

const uploadMulterBook = multer(config.upload("uploads/bookImgs"));

const routesBooks = Router();

/**
 * @swagger
 * /books:
 *   post:
 *     summary: Cadastra um livro com imagens
 *     description: Salva os dados textuais do livro e anexa múltiplas fotos por meio do multer. Rota protegida por Token JWT.
 *     tags:
 *       - Livros
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - ISBN
 *               - title
 *               - author
 *               - description
 *               - pictureName
 *             properties:
 *               ISBN:
 *                 type: string
 *                 example: "978-85-333-0227-3"
 *               title:
 *                 type: string
 *                 example: "Código Limpo"
 *               author:
 *                 type: string
 *                 example: "Robert C. Martin"
 *               description:
 *                 type: string
 *                 example: "Princípios práticos de arquitetura de código."
 *               pictureName:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *                 description: Coleção de imagens enviadas através do campo pictureName.
 *     responses:
 *       201:
 *         description: Livro cadastrado com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Book'
 *       400:
 *         description: Arquivos não enviados ou falha na validação Zod.
 *       401:
 *         description: Não autorizado. Token JWT ausente ou inválido.
 */
routesBooks.post(
  "/books",
  verifyToken,
  uploadMulterBook.array("pictureName"),
  registerBookController.handle,
);

/**
 * @swagger
 * /books:
 *   get:
 *     summary: Lista os livros do usuário autenticado
 *     description: Lista todos os livros cujo userIdFK corresponda ao usuário autenticado pelo token JWT.
 *     tags:
 *       - Livros
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Retorna a coleção de livros mapeada.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Book'
 *       401:
 *         description: Não autorizado.
 */
routesBooks.get("/books", verifyToken, getAllBookController.handle);
export { routesBooks };
