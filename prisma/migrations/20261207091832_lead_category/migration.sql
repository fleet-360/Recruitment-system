-- AlterEnum
ALTER TYPE "ListKey" ADD VALUE 'lead_category';

-- AlterTable
ALTER TABLE "Candidate" ADD COLUMN     "categoryId" TEXT;

-- AddForeignKey
ALTER TABLE "Candidate" ADD CONSTRAINT "Candidate_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "LookupValue"("id") ON DELETE SET NULL ON UPDATE CASCADE;
