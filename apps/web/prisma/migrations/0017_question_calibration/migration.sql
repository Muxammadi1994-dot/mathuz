-- AlterTable
ALTER TABLE "questions" ADD COLUMN     "calib_n" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "calib_rate" DOUBLE PRECISION,
ADD COLUMN     "calibrated" BOOLEAN NOT NULL DEFAULT false;
