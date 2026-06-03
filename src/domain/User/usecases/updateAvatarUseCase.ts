import userRepositoryPrisma from "../../../repositories/repositoryUserPrisma.ts";

interface UpdateAvatarDTO {
  userId: string;
  avatar: string;
}
class UpdateAvatarUseCase {
  async execute({ userId, avatar }: UpdateAvatarDTO) {
    const user = await userRepositoryPrisma.findById(userId);

    const updatedAvatar = await userRepositoryPrisma.updateAvatar(
      userId,
      avatar,
    );
    

    return { status: 200, message: updatedAvatar };
  }
}

export default new UpdateAvatarUseCase();
