/*
  Warnings:

  - The values [LEAD,PROPOSAL,NEGOTIATION,WON,CANCELLED] on the enum `ProspectStatus` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "ProspectStatus_new" AS ENUM ('NEW', 'FOLLOW_UP', 'SURVEY_SCHEDULED', 'QUALIFIED', 'CONVERTED', 'LOST');
ALTER TABLE "public"."prospects" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "prospects" ALTER COLUMN "status" TYPE "ProspectStatus_new" USING ("status"::text::"ProspectStatus_new");
ALTER TYPE "ProspectStatus" RENAME TO "ProspectStatus_old";
ALTER TYPE "ProspectStatus_new" RENAME TO "ProspectStatus";
DROP TYPE "public"."ProspectStatus_old";
ALTER TABLE "prospects" ALTER COLUMN "status" SET DEFAULT 'NEW';
COMMIT;

-- AlterTable
ALTER TABLE "prospects" ALTER COLUMN "status" SET DEFAULT 'NEW';
