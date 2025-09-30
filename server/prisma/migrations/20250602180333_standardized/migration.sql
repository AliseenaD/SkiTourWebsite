/*
  Warnings:

  - You are about to drop the column `trailArea` on the `Mountain` table. All the data in the column will be lost.
  - You are about to drop the column `trailCount` on the `Mountain` table. All the data in the column will be lost.
  - The `snowfall` column on the `Mountain` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "Mountain" DROP COLUMN "trailArea",
DROP COLUMN "trailCount",
ADD COLUMN     "area" INTEGER,
ADD COLUMN     "base" INTEGER,
ADD COLUMN     "drop" INTEGER,
ADD COLUMN     "lifts" INTEGER,
ADD COLUMN     "summit" INTEGER,
ADD COLUMN     "trails" INTEGER,
DROP COLUMN "snowfall",
ADD COLUMN     "snowfall" INTEGER;
