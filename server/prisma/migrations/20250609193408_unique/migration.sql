/*
  Warnings:

  - A unique constraint covering the columns `[authorId,reviewId]` on the table `ReviewLike` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "ReviewLike_authorId_reviewId_key" ON "ReviewLike"("authorId", "reviewId");
