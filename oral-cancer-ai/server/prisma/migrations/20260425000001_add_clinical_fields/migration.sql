-- AlterTable
ALTER TABLE "Patient" ADD COLUMN "gender" TEXT;
ALTER TABLE "Patient" ADD COLUMN "phone" TEXT;

-- Add Clinical Risk Factors
ALTER TABLE "Patient" ADD COLUMN "tobaccoUse" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "Patient" ADD COLUMN "alcoholConsumption" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "Patient" ADD COLUMN "hpvInfection" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "Patient" ADD COLUMN "betelQuidUse" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "Patient" ADD COLUMN "chronicSunExposure" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "Patient" ADD COLUMN "poorOralHygiene" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "Patient" ADD COLUMN "dietFruitsVegetables" TEXT;
ALTER TABLE "Patient" ADD COLUMN "familyHistoryCancer" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "Patient" ADD COLUMN "compromisedImmuneSystem" BOOLEAN NOT NULL DEFAULT false;

-- Add Clinical Symptoms
ALTER TABLE "Patient" ADD COLUMN "oralLesions" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "Patient" ADD COLUMN "unexplainedBleeding" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "Patient" ADD COLUMN "difficultySwallowing" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "Patient" ADD COLUMN "whiteRedPatches" BOOLEAN NOT NULL DEFAULT false;

-- Add Clinical Details
ALTER TABLE "Patient" ADD COLUMN "lesionSite" TEXT;
ALTER TABLE "Patient" ADD COLUMN "lesionSize" INTEGER;
ALTER TABLE "Patient" ADD COLUMN "lesionDuration" TEXT;
ALTER TABLE "Patient" ADD COLUMN "painPresent" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "Patient" ADD COLUMN "bleedingPresent" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "Patient" ADD COLUMN "lymphNodes" BOOLEAN NOT NULL DEFAULT false;

-- Add Genomic and Image Data
ALTER TABLE "Patient" ADD COLUMN "genomicData" TEXT;
ALTER TABLE "Patient" ADD COLUMN "imageUrl" TEXT;
