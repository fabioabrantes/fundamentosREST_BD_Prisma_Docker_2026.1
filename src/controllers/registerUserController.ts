import type { Request, Response } from "express";
import { hash } from "bcryptjs";

import type { UserEntity } from "../domain/User/entity/User.ts";
import registerUserUseCase from "../domain/User/usecases/registerUserUseCase.ts";

import { validateZodUser } from "../utils/ValidateZod.ts";
import { AppErrorsZod } from "../errors/errorsZod.ts";

class RegisterUserController {
  async handle(request: Request, response: Response) {
    const {cpf,email,name,password} = request.body as Omit<UserEntity, "id">;
    // validar os formatos dos dados
    const validacao = validateZodUser({cpf,email,name,password});
    if(validacao){
      throw new AppErrorsZod(validacao.fieldErrors,400)
    }
    // alterar o formato do password para ser criptografado
    let passwordCrypto = await hash(password, 4);

    const result = await registerUserUseCase.execute({
      name,
      cpf,
      email,
      password: passwordCrypto,
    });
    return response.status(result.status).json(result.message);
  }
}

export default new RegisterUserController();
