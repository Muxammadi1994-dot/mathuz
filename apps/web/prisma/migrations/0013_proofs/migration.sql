-- CreateTable
CREATE TABLE "proof_tasks" (
    "id" TEXT NOT NULL,
    "skill_id" TEXT NOT NULL,
    "grade" INTEGER NOT NULL,
    "difficulty" INTEGER NOT NULL,
    "method" TEXT NOT NULL,
    "content" JSONB NOT NULL,
    "max_points" INTEGER NOT NULL,

    CONSTRAINT "proof_tasks_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "proof_attempts" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "task_id" TEXT NOT NULL,
    "text" TEXT,
    "via_photo" BOOLEAN NOT NULL DEFAULT false,
    "score" DOUBLE PRECISION NOT NULL,
    "max_points" INTEGER NOT NULL,
    "review" JSONB NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "proof_attempts_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "proof_tasks_skill_id_idx" ON "proof_tasks"("skill_id");

-- CreateIndex
CREATE INDEX "proof_attempts_user_id_task_id_idx" ON "proof_attempts"("user_id", "task_id");

-- AddForeignKey
ALTER TABLE "proof_tasks" ADD CONSTRAINT "proof_tasks_skill_id_fkey" FOREIGN KEY ("skill_id") REFERENCES "skills"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "proof_attempts" ADD CONSTRAINT "proof_attempts_task_id_fkey" FOREIGN KEY ("task_id") REFERENCES "proof_tasks"("id") ON DELETE CASCADE ON UPDATE CASCADE;
