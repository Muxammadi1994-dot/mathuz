-- Teachers are platform staff (model A): per-lesson rates, monthly payouts, and a log of what each one does.

-- CreateTable
CREATE TABLE "teacher_rates" (
    "teacher_id" TEXT NOT NULL,
    "individual" INTEGER NOT NULL DEFAULT 0,
    "small_group" INTEGER NOT NULL DEFAULT 0,
    "group" INTEGER NOT NULL DEFAULT 0,
    "per_student" INTEGER NOT NULL DEFAULT 0,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_by_id" TEXT,

    CONSTRAINT "teacher_rates_pkey" PRIMARY KEY ("teacher_id")
);

-- CreateTable
CREATE TABLE "teacher_payouts" (
    "id" TEXT NOT NULL,
    "teacher_id" TEXT NOT NULL,
    "period" TEXT NOT NULL,
    "amount" INTEGER NOT NULL,
    "lessons" INTEGER NOT NULL,
    "note" TEXT,
    "paid_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "paid_by_id" TEXT NOT NULL,

    CONSTRAINT "teacher_payouts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "staff_events" (
    "id" TEXT NOT NULL,
    "actor_id" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "target" TEXT,
    "meta" JSONB,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "staff_events_pkey" PRIMARY KEY ("id")
);

-- AlterTable
ALTER TABLE "teacher_slots" ADD COLUMN "payout_id" TEXT,
ADD COLUMN "cancelled_at" TIMESTAMP(3);

-- CreateIndex
CREATE INDEX "teacher_payouts_teacher_id_paid_at_idx" ON "teacher_payouts"("teacher_id", "paid_at");

-- CreateIndex
CREATE INDEX "staff_events_actor_id_created_at_idx" ON "staff_events"("actor_id", "created_at");

-- CreateIndex
CREATE INDEX "teacher_slots_payout_id_idx" ON "teacher_slots"("payout_id");
