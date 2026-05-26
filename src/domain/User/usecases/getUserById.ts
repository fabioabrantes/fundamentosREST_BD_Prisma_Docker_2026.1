import userRepositoryPrisma from "../../../repositories/repositoryUserPrisma.ts";

class GetUserByIdUseCase {
  async execute(id: string) {
    let userExist = await userRepositoryPrisma.findById(id);
    if (!userExist) {
      return { status: 400, message: "error: cliente não existe" };
    }
    return { status: 200, message: userExist };
  }
}

export default new GetUserByIdUseCase();
