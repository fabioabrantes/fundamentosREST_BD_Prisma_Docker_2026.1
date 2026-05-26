import type { Request, Response } from "express";
import getUserByIdUseCase from "../domain/User/usecases/getUserById.ts";

type ParamsRouteType = {
  id: string;
};

class GetUserByIdController {
  async handle(request: Request, response: Response) {
    const { id } = request.params as ParamsRouteType;
    const result = await getUserByIdUseCase.execute(id);

    response.status(result.status).json(result.message);
    return;
  }
}
export default new GetUserByIdController();
