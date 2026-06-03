import type { Request, Response } from "express";
import updateAvatarUseCase from "../domain/User/usecases/updateAvatarUseCase.ts";

class UpdateAvatarController {
  async handle(req: Request, res: Response) {
    const userId = req.userId;
    const avatar = req.file as Express.Multer.File | undefined;

    if (!avatar) {
      return res.status(400).json({
        message: "Arquivo não enviado",
      });
    }

    const updatedAvatar = await updateAvatarUseCase.execute({
      userId,
      avatar: avatar.filename,
    });

    updatedAvatar.message.avatar = `${process.env.URL_IMG_USER}/${updatedAvatar.message.avatar}`;

    return res.status(updatedAvatar.status).json(updatedAvatar.message);
  }
}

export default new UpdateAvatarController();
