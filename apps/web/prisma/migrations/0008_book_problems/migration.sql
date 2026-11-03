-- CreateTable
CREATE TABLE "book_problems" (
    "id" TEXT NOT NULL,
    "book_id" TEXT NOT NULL,
    "lesson_idx" INTEGER NOT NULL,
    "page_no" INTEGER NOT NULL,
    "order" INTEGER NOT NULL,
    "label" TEXT NOT NULL,
    "statement" TEXT NOT NULL,
    "choices" TEXT[],
    "steps" TEXT[],
    "answer" TEXT NOT NULL,
    "verify" TEXT NOT NULL DEFAULT '',
    "verified" BOOLEAN,
    "locale" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "book_problems_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "book_problems_book_id_lesson_idx_order_idx" ON "book_problems"("book_id", "lesson_idx", "order");

-- AddForeignKey
ALTER TABLE "book_problems" ADD CONSTRAINT "book_problems_book_id_fkey" FOREIGN KEY ("book_id") REFERENCES "books"("id") ON DELETE CASCADE ON UPDATE CASCADE;
