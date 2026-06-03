import type { UserEntity } from "../domain/User/entity/User.ts";
import { prismaService } from "../services/prisma.ts";

class UserRepositoryPrisma {
  async findAll() {
    const listUser = await prismaService.user.findMany({
      select: { id: true, name: true, email: true, cpf: true },
      orderBy: { name: "asc" },
    });
    return listUser;
  }

  async findById(id: string) {
    return await prismaService.user.findFirst({
      where: {
        id,
      },
      include: {
        books: {
          select: {
            id: true,
            title: true,
            author: true,
            description: true,
          },
        },
      },
    });
  }

  async findByCpf(cpf: string) {
    return await prismaService.user.findUnique({
      where: {
        cpf,
      },
    });
  }
  async findByEmail(email: string) {
    return await prismaService.user.findUnique({
      where: {
        email,
      },
    });
  }
  async create(user: Omit<UserEntity, "id">) {
    const newUser = await prismaService.user.create({
      data: {
        name: user.name,
        cpf: user.cpf,
        email: user.email,
        password: user.password,
      },
    });
    return newUser;
  }

  async update(id: string, updatedUser: Omit<UserEntity, "id">) {
    const userUpdated = await prismaService.user.update({
      where: {
        id,
      },
      data: {
        name: updatedUser.name,
        cpf: updatedUser.cpf,
        email: updatedUser.email,
        password: updatedUser.password,
      },
    });
    return userUpdated;
  }

  async delete(id: string) {
    await prismaService.user.delete({
      where: {
        id,
      },
    });
  }

  async updateAvatar(userId: string, avatar: string) {
    const updatedAvatar = await prismaService.user.update({
      where: {
        id: userId,
      },
      data: {
        avatar,
      },
      select: {
        id: true,
        name: true,
        avatar: true,
      },
    });
    return updatedAvatar;
  }
}
export default new UserRepositoryPrisma();
//
