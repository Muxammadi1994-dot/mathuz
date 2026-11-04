-- CreateTable
CREATE TABLE "concept_lessons" (
    "skill_id" TEXT NOT NULL,
    "locale" TEXT NOT NULL,
    "content_json" JSONB NOT NULL,
    "mock" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "concept_lessons_pkey" PRIMARY KEY ("skill_id","locale")
);

-- AddForeignKey
ALTER TABLE "concept_lessons" ADD CONSTRAINT "concept_lessons_skill_id_fkey" FOREIGN KEY ("skill_id") REFERENCES "skills"("id") ON DELETE CASCADE ON UPDATE CASCADE;
