-- AlterTable
ALTER TABLE "assignments" ADD COLUMN     "assignee_id" TEXT,
ADD COLUMN     "kind" TEXT NOT NULL DEFAULT 'group',
ADD COLUMN     "lesson_href" TEXT,
ADD COLUMN     "topic_id" TEXT,
ALTER COLUMN "group_id" DROP NOT NULL;

-- CreateTable
CREATE TABLE "learning_notes" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "ref" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "topic_id" TEXT,
    "href" TEXT,
    "resolved" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "resolved_at" TIMESTAMP(3),

    CONSTRAINT "learning_notes_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "learning_notes_user_id_resolved_idx" ON "learning_notes"("user_id", "resolved");

-- CreateIndex
CREATE UNIQUE INDEX "learning_notes_user_id_kind_ref_key" ON "learning_notes"("user_id", "kind", "ref");

-- CreateIndex
CREATE INDEX "assignments_assignee_id_idx" ON "assignments"("assignee_id");

-- AddForeignKey
ALTER TABLE "assignments" ADD CONSTRAINT "assignments_assignee_id_fkey" FOREIGN KEY ("assignee_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "learning_notes" ADD CONSTRAINT "learning_notes_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

