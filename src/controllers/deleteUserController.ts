import type { Request, Response } from "express";
import deleteUserUseCase from "../domain/User/usecases/deleteUser.ts";

type ParamsRouteType = {
  id: string;
};

class DeleteUserController {
  async handle(request: Request, response: Response) {
    /* const { id } = request.params as ParamsRouteType; */
    const id = request.userId;
    const result = await deleteUserUseCase.execute(id);
    if (result.status === 204) {
      return response.sendStatus(204);
    }
    response.status(result.status).json(result.message);

    return;
  }
}

export default new DeleteUserController();
