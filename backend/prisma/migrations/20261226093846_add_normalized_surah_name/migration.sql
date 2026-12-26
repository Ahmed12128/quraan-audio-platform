/*
  Warnings:

  - Made the column `name_ar_normalized` on table `surahs` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "surahs" ALTER COLUMN "name_ar_normalized" SET NOT NULL;
