import express from "express";
import { v4 as uuidv4 } from "uuid";

import { getBalance } from "./utils/balancedTransactions.ts";
import { verifyClientById } from "./middlewares/verifyClientById.ts";
import { prismaService } from "./services/prisma.ts";

export type Transaction = {
  operation: "credit" | "debit";
  date: Date;
  amount: number;
  id: string;
};

type Client = {
  cpf: string;
  name: string;
  id: string;
  email: string;
  password: string;
  transactions: Transaction[];
};
const clients = [];
const server = express();
server.use(express.json());

server.get("/users", async (request, response) => {
  const clients = await prismaService.user.findMany({
    select: {
      id: true,
      name: true,
      cpf: true,
      email: true,
    },
    orderBy: {
      name: "asc",
    },
  });

  return response.status(200).json(clients);
});

server.post("/users", async (request, response) => {
  const { cpf, name, email, password } = request.body as Client;
  console.log(cpf);
  // validações do nome
  if (name.trim() === "") {
    return response.status(400).json({
      message: "Nome é obrigatório e válido",
    });
  }

  // validação do formato do cpf e válido
  //validação do email e password

  const newClient = await prismaService.user.create({
    data: {
      cpf,
      email,
      name,
      password,
    },
    select: {
      id: true,
      email: true,
      cpf: true,
      name: true,
    },
  });

  return response.status(201).json(newClient);
});
/*
server.get("/users/:id", verifyClientById, (request, response) => {
  return response.status(200).json("request.client");
});

server.delete("/ users/:id", (request, response) => {
  const { id } = request.params;

  const ClientFoundedIndex = clients.findIndex((client) => client.id === id);
  if (ClientFoundedIndex === -1) {
    return response.status(404).json({ message: "cliente não encontrado" });
  }

  clients.splice(ClientFoundedIndex, 1);

  return response.status(204).json();
});

server.put("/users/:id", (request, response) => {
  const { id } = request.params;
  const { name, cpf } = request.body;

  /// validações do nome
  if (name.trim() === "") {
    return response.status(400).json({
      message: "Nome é obrigatório e válido",
    });
  }

  // validação do formato do cpf e válido

  const ClientFoundedIndex = clients.findIndex((client) => client.id === id);

  if (ClientFoundedIndex === -1) {
    return response.status(404).json({
      message: "Cliente não encontrado",
    });
  }

  clients[ClientFoundedIndex] = {
    ...clients[ClientFoundedIndex],
    name,
    cpf,
  };

  return response.status(200).json(clients[ClientFoundedIndex]);
});


server.post("/users/:id/transactions", (request, response) => {
  const { id } = request.params;
  const { amount, operation } = request.body;

  // validação das entradas
  if (operation !== "credit" && operation !== "debit") {
    return response.status(400).json({
      message: "Operação inválida",
    });
  }

  if (amount <= 0) {
    return response.status(400).json({
      message: "Valor inválido",
    });
  }
  const ClientFoundIndex = clients.findIndex((client) => client.id === id);
  if (ClientFoundIndex === -1) {
    return response.status(404).json({
      message: "Usuário não encontrado",
    });
  }

  const transactionNew: Transaction = {
    id: uuidv4(),
    operation,
    date: new Date(),
    amount,
  };

  if (operation === "debit") {
    const balance = getBalance(clients[ClientFoundIndex].transactions);

    if (balance < amount) {
      return response.status(400).json({
        message: "Saldo insuficiente",
      });
    }
  }
  clients[ClientFoundIndex].transactions.push(transactionNew);

  return response.status(201).json(transactionNew);
});

server.get("/users/:id/transactions", (request, response) => {
  const { id } = request.params;

  //validação do id

  const ClientFoundIndex = clients.findIndex((client) => client.id === id);
  if (ClientFoundIndex === -1) {
    return response.status(404).json({
      message: "Usuário não encontrado",
    });
  }

  return response.status(200).json(clients[ClientFoundIndex].transactions);
});

server.get("/users/:id/summary", (request, response) => {
  const { id } = request.params;

  const ClientFoundIndex = clients.findIndex((client) => client.id === id);
  if (ClientFoundIndex === -1) {
    return response.status(404).json({
      message: "Usuário não encontrado",
    });
  }

  const balance = getBalance(clients[ClientFoundIndex].transactions);

  return response.status(200).json({ balance });
});
*/
server.listen(3333, () => {
  console.log("servidor online na porta 3333");
});
