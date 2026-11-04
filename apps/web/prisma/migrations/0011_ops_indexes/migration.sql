-- AlterTable
ALTER TABLE "jobs" ADD COLUMN     "heartbeat_at" TIMESTAMP(3);

-- CreateIndex
CREATE INDEX "ai_messages_conversation_id_idx" ON "ai_messages"("conversation_id");

-- CreateIndex
CREATE INDEX "attempts_user_id_question_id_idx" ON "attempts"("user_id", "question_id");

-- CreateIndex
CREATE INDEX "attempts_user_id_context_context_id_idx" ON "attempts"("user_id", "context", "context_id");

-- CreateIndex
CREATE INDEX "bookings_student_id_idx" ON "bookings"("student_id");

-- CreateIndex
CREATE INDEX "jobs_type_status_idx" ON "jobs"("type", "status");

