-- AlterTable
ALTER TABLE "jobs" ADD COLUMN     "dedupe_key" TEXT;

-- AlterTable
ALTER TABLE "live_rooms" ADD COLUMN     "board_rev" INTEGER NOT NULL DEFAULT 0;

-- At most one queued / running job per dedupe key (expensive generations must not start twice).
-- Partial index: not expressible in schema.prisma, so it lives only in this migration.
CREATE UNIQUE INDEX "jobs_dedupe_key_active_key" ON "jobs"("dedupe_key") WHERE "status" IN ('queued', 'running');

-- Backfill the mirrored board revision of existing live rooms from their scene JSON.
UPDATE "live_rooms" r SET "board_rev" = COALESCE(("w"."scene"->>'rev')::INTEGER, 0)
FROM "whiteboards" w WHERE w."live_room_id" = r."id";
