import type { BookEntity } from "../../Book/entity/Book";

export type UserEntity = {
  id: string;
  name: string;
  cpf: string;
  email: string;
  password: string;
  avatar?: string;
  book?: BookEntity[];
};
