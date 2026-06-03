import { compare } from "bcryptjs";
import jwt from "jsonwebtoken";

import repositoryUserPrisma from "../../../repositories/repositoryUserPrisma.ts";

type ParamsBody = {
  email: string;
  password: string;
};

class Authenticate {
  async execute({ email, password }: ParamsBody) {
    ///validação verificando se o usario já está cadastrrado
    const userExist = await repositoryUserPrisma.findByEmail(email);
    if(!userExist){
      return {status:403, message:"email ou password não esta registrado"}
    }

    const passwordExist = await compare(password,userExist.password);
    if(!passwordExist){
      return {status:403, message:"email ou password não esta registrado"}
    }

    const token = jwt.sign({sub:userExist.id}, process.env.TOKEN_KEY!)
    return { message: token, status: 200 };
  }
}

export default new Authenticate();
