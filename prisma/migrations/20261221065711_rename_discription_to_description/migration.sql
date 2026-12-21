/*
  Warnings:

  - You are about to drop the column `discription` on the `Department` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Department" DROP COLUMN "discription",
ADD COLUMN     "description" TEXT;
