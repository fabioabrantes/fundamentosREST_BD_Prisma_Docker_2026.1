import type { UserEntity } from "../entity/User.ts";
import userRepositoryPrisma from "../../../repositories/repositoryUserPrisma.ts";
import { AppErrosCustom } from "../../../errors/errorsAplications.ts";
class RegisterUserUseCase {
  async execute(userParam: Omit<UserEntity, "id">) {
    // rregra negócio: verificar se existe o sua´rio bd
    let userExist = await userRepositoryPrisma.findByCpf(userParam.cpf);
    if (userExist) {
      throw new AppErrosCustom(
        "error: Cpf ou email do cliente já está cadastrado",
        400,
      );
    }

    const emailExist = await userRepositoryPrisma.findByEmail(userParam.email);

    if (emailExist) {
      throw new AppErrosCustom(
        "error: Cpf ou email do cliente já está cadastrado",
        400,
      );
    }

    const userCreated = await userRepositoryPrisma.create(userParam);
    return { status: 201, message: userCreated };
  }
}

export default new RegisterUserUseCase();
