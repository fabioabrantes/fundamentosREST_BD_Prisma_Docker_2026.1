import userRepositoryPrisma from "../../../repositories/repositoryUserPrisma.ts";
import type { UserEntity } from "../entity/User.ts";

class UpdateUserUseCase {
  async execute(id: string, userParams: Omit<UserEntity, "id">) {
    let userExist = await userRepositoryPrisma.findById(id);

    if (!userExist) {
      return { status: 400, message: "error: cliente não existe" };
    }

    const userUpdated = await userRepositoryPrisma.update(id, userParams);
    return { status: 200, message: userUpdated };
  }
}

export default new UpdateUserUseCase();
