import userRepositoryPrisma from "../../../repositories/repositoryUserPrisma.ts";

class DeleteUserUseCase {
  async execute(id: string) {
    let userExist = await userRepositoryPrisma.findById(id);

    if (!userExist) {
      return { status: 400, message: "error: cliente não existe" };
    }

    userRepositoryPrisma.delete(id);

    return { status: 204 };
  }
}

export default new DeleteUserUseCase();
