/*
  Warnings:

  - A unique constraint covering the columns `[ISBN]` on the table `books` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `ISBN` to the `books` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "books" DROP CONSTRAINT "books_userIdFK_fkey";

-- AlterTable
ALTER TABLE "books" ADD COLUMN     "ISBN" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "images_book" (
    "id" TEXT NOT NULL,
    "picture_name" TEXT NOT NULL,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,
    "bookId" TEXT NOT NULL,

    CONSTRAINT "images_book_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "books_ISBN_key" ON "books"("ISBN");

-- AddForeignKey
ALTER TABLE "books" ADD CONSTRAINT "books_userIdFK_fkey" FOREIGN KEY ("userIdFK") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "images_book" ADD CONSTRAINT "images_book_bookId_fkey" FOREIGN KEY ("bookId") REFERENCES "books"("id") ON DELETE CASCADE ON UPDATE CASCADE;
