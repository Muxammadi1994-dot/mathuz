-- CreateEnum
CREATE TYPE "CourseStatus" AS ENUM ('draft', 'published');

-- CreateEnum
CREATE TYPE "BookStatus" AS ENUM ('uploaded', 'extracted', 'analyzed', 'failed');

-- AlterTable
ALTER TABLE "live_rooms" ADD COLUMN     "slot_id" TEXT,
ALTER COLUMN "group_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "skills" ADD COLUMN     "aliases" TEXT[],
ADD COLUMN     "area" TEXT,
ADD COLUMN     "grade_from" INTEGER,
ADD COLUMN     "grade_to" INTEGER,
ADD COLUMN     "kind" TEXT NOT NULL DEFAULT 'skill',
ADD COLUMN     "source" TEXT NOT NULL DEFAULT 'seed',
ADD COLUMN     "source_ref" TEXT,
ADD COLUMN     "status" TEXT NOT NULL DEFAULT 'published',
ADD COLUMN     "summary" JSONB,
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "tracks" ADD COLUMN     "end_grade" INTEGER,
ADD COLUMN     "exam_format" JSONB,
ADD COLUMN     "kind" TEXT NOT NULL DEFAULT 'school',
ADD COLUMN     "start_grade" INTEGER,
ADD COLUMN     "status" TEXT NOT NULL DEFAULT 'published';

-- CreateTable
CREATE TABLE "skill_edges" (
    "from_id" TEXT NOT NULL,
    "to_id" TEXT NOT NULL,
    "kind" TEXT NOT NULL DEFAULT 'prerequisite',

    CONSTRAINT "skill_edges_pkey" PRIMARY KEY ("from_id","to_id","kind")
);

-- CreateTable
CREATE TABLE "topic_skills" (
    "topic_id" TEXT NOT NULL,
    "skill_id" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "topic_skills_pkey" PRIMARY KEY ("topic_id","skill_id")
);

-- CreateTable
CREATE TABLE "kb_items" (
    "id" TEXT NOT NULL,
    "skill_id" TEXT NOT NULL,
    "track_id" TEXT,
    "type" TEXT NOT NULL,
    "content" JSONB NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'published',
    "source" TEXT NOT NULL DEFAULT 'ai',
    "source_ref" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "kb_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "book_skills" (
    "book_id" TEXT NOT NULL,
    "skill_id" TEXT NOT NULL,
    "page_from" INTEGER NOT NULL,
    "page_to" INTEGER NOT NULL,

    CONSTRAINT "book_skills_pkey" PRIMARY KEY ("book_id","skill_id")
);

-- CreateTable
CREATE TABLE "jobs" (
    "id" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "payload" JSONB NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'queued',
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "run_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "result" JSONB,
    "error" TEXT,
    "created_by" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "started_at" TIMESTAMP(3),
    "ended_at" TIMESTAMP(3),

    CONSTRAINT "jobs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "books" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "subject" TEXT NOT NULL DEFAULT 'math',
    "grade" INTEGER,
    "locale" TEXT NOT NULL DEFAULT 'uz',
    "file_key" TEXT NOT NULL,
    "page_count" INTEGER NOT NULL DEFAULT 0,
    "has_plan" BOOLEAN NOT NULL DEFAULT false,
    "plan" JSONB,
    "status" "BookStatus" NOT NULL DEFAULT 'uploaded',
    "error" TEXT,
    "created_by_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "books_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "book_pages" (
    "book_id" TEXT NOT NULL,
    "page_no" INTEGER NOT NULL,
    "text" TEXT NOT NULL,

    CONSTRAINT "book_pages_pkey" PRIMARY KEY ("book_id","page_no")
);

-- CreateTable
CREATE TABLE "courses" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "locales" TEXT[],
    "book_id" TEXT,
    "status" "CourseStatus" NOT NULL DEFAULT 'draft',
    "created_by_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "courses_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "course_lessons" (
    "id" TEXT NOT NULL,
    "course_id" TEXT NOT NULL,
    "order" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "objectives" TEXT[],
    "page_from" INTEGER,
    "page_to" INTEGER,
    "skill_ids" TEXT[],

    CONSTRAINT "course_lessons_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "course_lesson_contents" (
    "lesson_id" TEXT NOT NULL,
    "locale" TEXT NOT NULL,
    "content_json" JSONB NOT NULL,
    "mock" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "course_lesson_contents_pkey" PRIMARY KEY ("lesson_id","locale")
);

-- CreateTable
CREATE TABLE "course_enrollments" (
    "user_id" TEXT NOT NULL,
    "course_id" TEXT NOT NULL,
    "lesson_index" INTEGER NOT NULL DEFAULT 0,
    "step" INTEGER NOT NULL DEFAULT 0,
    "completed_lessons" INTEGER NOT NULL DEFAULT 0,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "course_enrollments_pkey" PRIMARY KEY ("user_id","course_id")
);

-- CreateTable
CREATE TABLE "program_enrollments" (
    "user_id" TEXT NOT NULL,
    "track_slug" TEXT NOT NULL,
    "start_grade" INTEGER,
    "exam_date" DATE,
    "weekly_minutes" INTEGER NOT NULL DEFAULT 150,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "program_enrollments_pkey" PRIMARY KEY ("user_id","track_slug")
);

-- CreateTable
CREATE TABLE "products" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    "title" JSONB NOT NULL,
    "description" JSONB NOT NULL,
    "mode" TEXT NOT NULL,
    "tier" "PlanTier" NOT NULL DEFAULT 'plus',
    "programs" TEXT[],
    "lessons_per_period" INTEGER NOT NULL DEFAULT 0,
    "group_size_max" INTEGER,
    "price" INTEGER NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "products_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_products" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "product_id" TEXT NOT NULL,
    "track_slug" TEXT,
    "status" TEXT NOT NULL DEFAULT 'active',
    "period_start" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "valid_until" TIMESTAMP(3) NOT NULL,
    "lessons_left" INTEGER NOT NULL DEFAULT 0,
    "provider" TEXT NOT NULL DEFAULT 'stub',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "user_products_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "teacher_slots" (
    "id" TEXT NOT NULL,
    "teacher_id" TEXT NOT NULL,
    "starts_at" TIMESTAMP(3) NOT NULL,
    "ends_at" TIMESTAMP(3) NOT NULL,
    "mode" TEXT NOT NULL,
    "capacity" INTEGER NOT NULL DEFAULT 1,
    "track_slug" TEXT,
    "group_id" TEXT,
    "topic" TEXT,
    "status" TEXT NOT NULL DEFAULT 'open',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "teacher_slots_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "bookings" (
    "id" TEXT NOT NULL,
    "slot_id" TEXT NOT NULL,
    "student_id" TEXT NOT NULL,
    "user_product_id" TEXT,
    "status" TEXT NOT NULL DEFAULT 'booked',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "bookings_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "skill_edges_to_id_idx" ON "skill_edges"("to_id");

-- CreateIndex
CREATE INDEX "kb_items_skill_id_type_idx" ON "kb_items"("skill_id", "type");

-- CreateIndex
CREATE INDEX "jobs_status_run_at_idx" ON "jobs"("status", "run_at");

-- CreateIndex
CREATE INDEX "course_lessons_course_id_order_idx" ON "course_lessons"("course_id", "order");

-- CreateIndex
CREATE UNIQUE INDEX "products_slug_key" ON "products"("slug");

-- CreateIndex
CREATE INDEX "user_products_user_id_status_idx" ON "user_products"("user_id", "status");

-- CreateIndex
CREATE INDEX "teacher_slots_teacher_id_starts_at_idx" ON "teacher_slots"("teacher_id", "starts_at");

-- CreateIndex
CREATE INDEX "teacher_slots_starts_at_status_idx" ON "teacher_slots"("starts_at", "status");

-- CreateIndex
CREATE UNIQUE INDEX "bookings_slot_id_student_id_key" ON "bookings"("slot_id", "student_id");

-- CreateIndex
CREATE UNIQUE INDEX "live_rooms_slot_id_key" ON "live_rooms"("slot_id");

-- CreateIndex
CREATE INDEX "skills_status_idx" ON "skills"("status");

-- AddForeignKey
ALTER TABLE "skill_edges" ADD CONSTRAINT "skill_edges_from_id_fkey" FOREIGN KEY ("from_id") REFERENCES "skills"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "skill_edges" ADD CONSTRAINT "skill_edges_to_id_fkey" FOREIGN KEY ("to_id") REFERENCES "skills"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "topic_skills" ADD CONSTRAINT "topic_skills_topic_id_fkey" FOREIGN KEY ("topic_id") REFERENCES "topics"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "topic_skills" ADD CONSTRAINT "topic_skills_skill_id_fkey" FOREIGN KEY ("skill_id") REFERENCES "skills"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "kb_items" ADD CONSTRAINT "kb_items_skill_id_fkey" FOREIGN KEY ("skill_id") REFERENCES "skills"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "kb_items" ADD CONSTRAINT "kb_items_track_id_fkey" FOREIGN KEY ("track_id") REFERENCES "tracks"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "book_skills" ADD CONSTRAINT "book_skills_book_id_fkey" FOREIGN KEY ("book_id") REFERENCES "books"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "book_skills" ADD CONSTRAINT "book_skills_skill_id_fkey" FOREIGN KEY ("skill_id") REFERENCES "skills"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "live_rooms" ADD CONSTRAINT "live_rooms_slot_id_fkey" FOREIGN KEY ("slot_id") REFERENCES "teacher_slots"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "book_pages" ADD CONSTRAINT "book_pages_book_id_fkey" FOREIGN KEY ("book_id") REFERENCES "books"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "courses" ADD CONSTRAINT "courses_book_id_fkey" FOREIGN KEY ("book_id") REFERENCES "books"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "course_lessons" ADD CONSTRAINT "course_lessons_course_id_fkey" FOREIGN KEY ("course_id") REFERENCES "courses"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "course_lesson_contents" ADD CONSTRAINT "course_lesson_contents_lesson_id_fkey" FOREIGN KEY ("lesson_id") REFERENCES "course_lessons"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "course_enrollments" ADD CONSTRAINT "course_enrollments_course_id_fkey" FOREIGN KEY ("course_id") REFERENCES "courses"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "program_enrollments" ADD CONSTRAINT "program_enrollments_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_products" ADD CONSTRAINT "user_products_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_products" ADD CONSTRAINT "user_products_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "teacher_slots" ADD CONSTRAINT "teacher_slots_teacher_id_fkey" FOREIGN KEY ("teacher_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "teacher_slots" ADD CONSTRAINT "teacher_slots_group_id_fkey" FOREIGN KEY ("group_id") REFERENCES "groups"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_slot_id_fkey" FOREIGN KEY ("slot_id") REFERENCES "teacher_slots"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_user_product_id_fkey" FOREIGN KEY ("user_product_id") REFERENCES "user_products"("id") ON DELETE SET NULL ON UPDATE CASCADE;

