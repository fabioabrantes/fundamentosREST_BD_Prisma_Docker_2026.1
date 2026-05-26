import userRepositoryPrisma from "../../../repositories/repositoryUserPrisma.ts";

class GetUsersAllUseCase {
  async execute() {
    let users = await userRepositoryPrisma.findAll();
    return { status: 200, message: users };
  }
}

export default new GetUsersAllUseCase();
