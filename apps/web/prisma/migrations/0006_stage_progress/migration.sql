-- CreateTable
CREATE TABLE "stage_progress" (
    "user_id" TEXT NOT NULL,
    "topic_id" TEXT NOT NULL,
    "step" INTEGER NOT NULL DEFAULT 0,
    "completed" BOOLEAN NOT NULL DEFAULT false,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "stage_progress_pkey" PRIMARY KEY ("user_id","topic_id")
);

-- AddForeignKey
ALTER TABLE "stage_progress" ADD CONSTRAINT "stage_progress_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

