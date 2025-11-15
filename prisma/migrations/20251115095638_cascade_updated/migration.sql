-- DropForeignKey
ALTER TABLE "DownVotes" DROP CONSTRAINT "DownVotes_streamId_fkey";

-- DropForeignKey
ALTER TABLE "UpVotes" DROP CONSTRAINT "UpVotes_streamId_fkey";

-- AddForeignKey
ALTER TABLE "UpVotes" ADD CONSTRAINT "UpVotes_streamId_fkey" FOREIGN KEY ("streamId") REFERENCES "Stream"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DownVotes" ADD CONSTRAINT "DownVotes_streamId_fkey" FOREIGN KEY ("streamId") REFERENCES "Stream"("id") ON DELETE CASCADE ON UPDATE CASCADE;
