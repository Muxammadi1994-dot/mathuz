-- SAT preparation: target score and exam date of a learner
CREATE TABLE "sat_goals" (
    "user_id" TEXT NOT NULL,
    "target" INTEGER NOT NULL DEFAULT 750,
    "exam_on" DATE NOT NULL,
    "minutes_per_day" INTEGER NOT NULL DEFAULT 60,
    "started_on" DATE NOT NULL,
    "mastery" JSONB NOT NULL DEFAULT '{}',

    CONSTRAINT "sat_goals_pkey" PRIMARY KEY ("user_id")
);
ALTER TABLE "sat_goals" ADD CONSTRAINT "sat_goals_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Spaced repetition of SAT words and phrases
CREATE TABLE "lexicon_cards" (
    "user_id" TEXT NOT NULL,
    "term_id" TEXT NOT NULL,
    "easiness" DOUBLE PRECISION NOT NULL DEFAULT 2.5,
    "interval_days" INTEGER NOT NULL DEFAULT 0,
    "repetitions" INTEGER NOT NULL DEFAULT 0,
    "due_on" DATE NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "lexicon_cards_pkey" PRIMARY KEY ("user_id", "term_id")
);
CREATE INDEX "lexicon_cards_user_id_due_on_idx" ON "lexicon_cards"("user_id", "due_on");
ALTER TABLE "lexicon_cards" ADD CONSTRAINT "lexicon_cards_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
