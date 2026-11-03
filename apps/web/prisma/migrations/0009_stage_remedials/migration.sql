-- CreateTable
CREATE TABLE "stage_remedials" (
    "key" TEXT NOT NULL,
    "content" JSONB NOT NULL,
    "mock" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "stage_remedials_pkey" PRIMARY KEY ("key")
);
