/*
  Warnings:

  - The values [meccah,madinah] on the enum `RevelationType` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "RevelationType_new" AS ENUM ('Meccan', 'Medinan');
ALTER TABLE "surahs" ALTER COLUMN "revelation_type" TYPE "RevelationType_new" USING ("revelation_type"::text::"RevelationType_new");
ALTER TYPE "RevelationType" RENAME TO "RevelationType_old";
ALTER TYPE "RevelationType_new" RENAME TO "RevelationType";
DROP TYPE "public"."RevelationType_old";
COMMIT;
