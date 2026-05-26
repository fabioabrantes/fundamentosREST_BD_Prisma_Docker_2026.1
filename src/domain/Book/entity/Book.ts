export type BookEntity = {
  id: string;
  title: string;
  author: string;
  description?: string;
  userIdFK: string;
};
