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

/**
 * @swagger
 * /login:
 *   post:
 *     summary: Autentica um usuário
 *     description: Envia e-mail e senha para gerar um Token JWT.
 *     tags: [Autenticação]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: "carlos.souza@email.com"
 *               password:
 *                 type: string
 *                 example: "minhasenha123"
 *     responses:
 *       200:
 *         description: Login efetuado com sucesso. Retorna o token.
 *         content:
 *           application/json:
 *             schema:
 *               type: string
 *               example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *       403:
 *         description: Erro de credenciais.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "email ou password não esta registrado"
 */
routesUsers.post("/login", authenticateController.handle);

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Cadastra um novo usuário
 *     description: Cria um usuário validando CPF, e-mail e criptografando a senha.
 *     tags: [Usuários]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - cpf
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Carlos Souza"
 *               cpf:
 *                 type: string
 *                 example: "123.456.789-00"
 *               email:
 *                 type: string
 *                 example: "carlos.souza@email.com"
 *               password:
 *                 type: string
 *                 example: "minhasenha123"
 *     responses:
 *       201:
 *         description: Usuário criado com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       400:
 *         description: Erro de validação nos campos do Zod.
 */
routesUsers.post("/users", registerUserController.handle);

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Lista todos os usuários
 *     tags: [Usuários]
 *     responses:
 *       200:
 *         description: Retorna o array de usuários cadastrados.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/User'
 */
routesUsers.get("/users", verifyToken, getUserAllController.handle);

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Busca usuário por ID
 *     tags: [Usuários]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID do usuário
 *     responses:
 *       200:
 *         description: Dados do usuário localizados.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 */
routesUsers.get("/users/:id", verifyToken, getUserByIdController.handle);

/**
 * @swagger
 * /users/{id}:
 *   put:
 *     summary: Atualiza dados cadastrais
 *     tags: [Usuários]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               cpf:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Registro modificado com sucesso.
 */
routesUsers.put("/users/:id", verifyToken, updateUserController.handle);

/**
 * @swagger
 * /users:
 *   delete:
 *     summary: Exclui a conta do usuário logado
 *     description: Remove o registro do usuário ativo com base no token JWT enviado (usa request.userId interno).
 *     tags: [Usuários]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       204:
 *         description: Conta excluída permanentemente.
 *       401:
 *         description: Token não fornecido ou inválido.
 */
routesUsers.delete("/users", verifyToken, deleteUserController.handle);

/**
 * @swagger
 * /me/avatar:
 *   patch:
 *     summary: Atualiza foto de perfil do usuário
 *     description: Envia um arquivo de imagem pelo campo 'avatar' usando multipart/form-data. Protegido por JWT.
 *     tags: [Usuários]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - avatar
 *             properties:
 *               avatar:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Imagem alterada. Retorna o usuário com a URL estática montada de '/uploads/userImg'.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       400:
 *         description: Arquivo não foi enviado.
 */
routesUsers.patch(
  "/me/avatar",
  verifyToken,
  uploadMulterUser.single("avatar"),
  updateAvatarController.handle,
);

export { routesUsers };
