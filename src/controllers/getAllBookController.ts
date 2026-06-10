import type { Request, Response } from "express";

import getAllBooksUseCase from "../domain/Book/usecases/getAllBooks.ts";

class GetAllBooksController {
  async handle(request: Request, response: Response) {
    const id = request.userId;

    const result = await getAllBooksUseCase.execute(id);

    const URL_IMGS_BOOK = process.env.URL_IMGS_BOOK!;
    
    const booksView = result.message.map((book) => ({
      ...book,
      images: book.images.map((image) => ({
        pictureName: image.pictureName,
        url: `${URL_IMGS_BOOK}/${image.pictureName}`,
      })),
    }));

    response.status(result.status).json(booksView);
  }
}

export default new GetAllBooksController();
