-- CreateEnum
CREATE TYPE "RevelationType" AS ENUM ('meccah', 'madinah');

-- CreateEnum
CREATE TYPE "RecitationStyle" AS ENUM ('murattal', 'mujawwad');

-- CreateEnum
CREATE TYPE "PlaybackMode" AS ENUM ('verse_by_verse', 'full_surah');

-- CreateTable
CREATE TABLE "surahs" (
    "id" SERIAL NOT NULL,
    "number" INTEGER NOT NULL,
    "name_ar" TEXT NOT NULL,
    "name_en" TEXT NOT NULL,
    "ayah_count" INTEGER NOT NULL,
    "revelation_type" "RevelationType" NOT NULL,

    CONSTRAINT "surahs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ayahs" (
    "id" SERIAL NOT NULL,
    "surah_id" INTEGER NOT NULL,
    "juz_number" INTEGER NOT NULL,
    "ayah_number_in_surah" INTEGER NOT NULL,
    "global_ayah_number" INTEGER NOT NULL,
    "text_uthmani" TEXT NOT NULL,
    "text_clean" TEXT NOT NULL,
    "page_number" INTEGER NOT NULL,

    CONSTRAINT "ayahs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "reciters" (
    "id" SERIAL NOT NULL,
    "slug" TEXT NOT NULL,
    "name_ar" TEXT NOT NULL,
    "name_en" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "reciters_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "recitations" (
    "id" SERIAL NOT NULL,
    "reciter_id" INTEGER NOT NULL,
    "style" "RecitationStyle" NOT NULL,
    "riwayah" TEXT NOT NULL,
    "playback_mode" "PlaybackMode" NOT NULL,
    "audio_base_url" TEXT,
    "url_pattern" TEXT NOT NULL,
    "has_timestamps" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "recitations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ayah_timings" (
    "id" SERIAL NOT NULL,
    "ayah_id" INTEGER NOT NULL,
    "recitation_id" INTEGER NOT NULL,
    "start_ms" INTEGER NOT NULL,
    "end_ms" INTEGER NOT NULL,

    CONSTRAINT "ayah_timings_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "surahs_number_key" ON "surahs"("number");

-- CreateIndex
CREATE UNIQUE INDEX "ayahs_global_ayah_number_key" ON "ayahs"("global_ayah_number");

-- CreateIndex
CREATE INDEX "ayahs_surah_id_idx" ON "ayahs"("surah_id");

-- CreateIndex
CREATE INDEX "ayahs_text_clean_idx" ON "ayahs"("text_clean");

-- CreateIndex
CREATE UNIQUE INDEX "ayahs_surah_id_ayah_number_in_surah_key" ON "ayahs"("surah_id", "ayah_number_in_surah");

-- CreateIndex
CREATE UNIQUE INDEX "reciters_slug_key" ON "reciters"("slug");

-- CreateIndex
CREATE INDEX "recitations_reciter_id_idx" ON "recitations"("reciter_id");

-- CreateIndex
CREATE INDEX "recitations_style_idx" ON "recitations"("style");

-- CreateIndex
CREATE INDEX "ayah_timings_recitation_id_idx" ON "ayah_timings"("recitation_id");

-- CreateIndex
CREATE INDEX "ayah_timings_ayah_id_idx" ON "ayah_timings"("ayah_id");

-- CreateIndex
CREATE UNIQUE INDEX "ayah_timings_recitation_id_ayah_id_key" ON "ayah_timings"("recitation_id", "ayah_id");

-- AddForeignKey
ALTER TABLE "ayahs" ADD CONSTRAINT "ayahs_surah_id_fkey" FOREIGN KEY ("surah_id") REFERENCES "surahs"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "recitations" ADD CONSTRAINT "recitations_reciter_id_fkey" FOREIGN KEY ("reciter_id") REFERENCES "reciters"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ayah_timings" ADD CONSTRAINT "ayah_timings_ayah_id_fkey" FOREIGN KEY ("ayah_id") REFERENCES "ayahs"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ayah_timings" ADD CONSTRAINT "ayah_timings_recitation_id_fkey" FOREIGN KEY ("recitation_id") REFERENCES "recitations"("id") ON DELETE CASCADE ON UPDATE CASCADE;
