/*
  Warnings:

  - Added the required column `adminId` to the `DownVotes` table without a default value. This is not possible if the table is not empty.
  - Added the required column `adminId` to the `UpVotes` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "DownVotes" ADD COLUMN     "adminId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "UpVotes" ADD COLUMN     "adminId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "UpVotes" ADD CONSTRAINT "UpVotes_adminId_fkey" FOREIGN KEY ("adminId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DownVotes" ADD CONSTRAINT "DownVotes_adminId_fkey" FOREIGN KEY ("adminId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
