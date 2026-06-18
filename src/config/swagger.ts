import swaggerJSDoc from "swagger-jsdoc";

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API de Livraria",
      description:
        "Sistema completo para gerenciamento de usuários, autenticação, upload de avatares e acervo de livros com fotos.",
      version: "1.0.0",
    },
    servers: [
      {
        url: "http://localhost:3333",
        description: "Servidor Local de Desenvolvimento",
      },
      {
        url: "http://ifpbcz.com",
        description: "Servidor de Produção (IFPB Cajazeiras)",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description:
            "Insira o token JWT gerado na rota /auth para acessar os endpoints protegidos.",
        },
      },
      schemas: {
        User: {
          type: "object",
          properties: {
            id: {
              type: "string",
              example: "608ba67d-9486-455c-a567-ff70f7e6dc90",
            },
            name: { type: "string", example: "Carlos Souza" },
            cpf: { type: "string", example: "123.456.789-00" },
            email: { type: "string", example: "carlos.souza@email.com" },
            avatar: {
              type: "string",
              example: "http://localhost:3333/uploads/userImg/avatar-17182.png",
            },
          },
        },
        Book: {
          type: "object",
          properties: {
            id: {
              type: "string",
              example: "28e75b7b-2311-477d-bb62-0985223e710d",
            },
            ISBN: { type: "string", example: "978-85-333-0227-3" },
            title: { type: "string", example: "Código Limpo" },
            author: { type: "string", example: "Robert C. Martin" },
            description: {
              type: "string",
              example: "Habilidades práticas do artesão de software.",
            },
            userIdFK: {
              type: "string",
              example: "608ba67d-9486-455c-a567-ff70f7e6dc90",
            },
            images: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  pictureName: { type: "string", example: "capa-17189.jpg" },
                  url: {
                    type: "string",
                    example:
                      "http://localhost:3333/uploads/bookImgs/capa-17189.jpg",
                  },
                },
              },
            },
          },
        },
      },
    },
  },
  // Mapeia arquivos TypeScript em subpastas ou na raiz de rotas
  apis: ["./src/routes/**/*.ts"],
};
export const swaggerDocs = swaggerJSDoc(swaggerOptions);
