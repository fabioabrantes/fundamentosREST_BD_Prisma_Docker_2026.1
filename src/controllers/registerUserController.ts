import type { Request, Response } from "express";
import { hash } from "bcryptjs";
import type { UserEntity } from "../domain/User/entity/User.ts";
import registerUserUseCase from "../domain/User/usecases/registerUserUseCase.ts";

class RegisterUserController {
  async handle(request: Request, response: Response) {
    const dados = request.body as UserEntity;
    // validar os formatos dos dados

    // alterar o formato do password para ser criptografado
    let passwordCrypto = await hash(dados.password, 4);

    const result = await registerUserUseCase.execute({
      name: dados.name,
      cpf: dados.cpf,
      email: dados.email,
      password: passwordCrypto,
    });
    return response.status(result.status).json(result.message);
  }
}

export default new RegisterUserController();
