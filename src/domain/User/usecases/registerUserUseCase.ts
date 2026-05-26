import type { UserEntity } from "../entity/User";
import userRepositoryPrisma from "../../../repositories/repositoryUserPrisma.ts";
class RegisterUserUseCase {
  async execute(userParam: Omit<UserEntity, "id">) {
    // rregra negócio: verificar se existe o sua´rio bd
    let userExist = await userRepositoryPrisma.findByCpf(userParam.cpf);
    if (userExist) {
      return {
        message: "error: Cpf do cliente já está cadastrado",
        status: 400,
      };
    }

    const emailExist = await userRepositoryPrisma.findByEmail(userParam.email);

    if (emailExist) {
      return {
        status: 400,
        message: "error: Email do cliente já está cadastrado",
      };
    }

    const userCreated = await userRepositoryPrisma.create(userParam);
    return { status: 201, message: userCreated };
  }
}

export default new RegisterUserUseCase();
