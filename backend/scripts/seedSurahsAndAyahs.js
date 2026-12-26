import dotenv from "dotenv";
import prisma from '../src/config/db.js'
import { normalizeArabic } from "../src/utils/normalizeArabic.js";
dotenv.config();

const UTHMANI_URL = "https://api.alquran.cloud/v1/quran/quran-uthmani";
const CLEAN_URL = "https://api.alquran.cloud/v1/quran/quran-simple-clean";



async function fetchEdition(url) {
    const res = await fetch(url);
    if(!res.ok)throw new Error(`Failed to fetch ${url}: ${res.status} ${res.statusText}`);
    const json = await res.json();
    if(json.code!==200 || !json.data?.surahs){
        throw new Error(`Unexpected response from ${url}`);
    }
    return json.data.surahs;
}

async function main() {
    console.log("Fetching quraan API data...");
    const [uthmaniSurahs, cleanSurahs] = await Promise.all([
        fetchEdition(UTHMANI_URL),
        fetchEdition(CLEAN_URL),
    ]);
    
    const cleanTextByGlobal = new Map();
    for(const surah of cleanSurahs){
        for(const ayah of surah.ayahs){
            cleanTextByGlobal.set(ayah.number, normalizeArabic(ayah.text));
        }
    }
    console.log(`Seeding ${uthmaniSurahs.length} surahs and ayahs...`);
    let totalAyahs = 0;
    for (const surah of uthmaniSurahs){
        const revelationType = surah.revelationType.toLowerCase()=== "medinan" ? "Medinan" : "Meccan";
        const savedSurahs = await prisma.surah.upsert({
            where: {number: surah.number},
            update: {
                nameAr: surah.name,
                nameArNormalized: normalizeArabic(surah.name),
                nameEn: surah.englishName,
                revelationType: revelationType,
                ayahCount: surah.ayahs.length
            },
            create: {
                number: surah.number,
                nameAr: surah.name,
                nameEn: surah.englishName,
                revelationType: revelationType,
                ayahCount: surah.ayahs.length
            },
        });
        await Promise.all(
            surah.ayahs.map((ayah) =>
                prisma.ayah.upsert ({
                    where: {globalAyahNumber: ayah.number},
                    update:{
                        surahId: savedSurahs.id,
                        ayahNumberInSurah: ayah.numberInSurah,
                        textUthmani: ayah.text,
                        textClean: cleanTextByGlobal.get(ayah.number) ?? normalizeArabic(ayah.text),
                        pageNumber: ayah.page,
                        juzNumber: ayah.juz,
                    },
                    create: {
                        globalAyahNumber: ayah.number,
                        surahId: savedSurahs.id,
                        ayahNumberInSurah: ayah.numberInSurah,
                        textUthmani: ayah.text,
                        textClean: cleanTextByGlobal.get(ayah.number) ?? normalizeArabic(ayah.text),
                        pageNumber: ayah.page,
                        juzNumber: ayah.juz,
                    },
                })
            )
        );
        totalAyahs += surah.ayahs.length;
    }

    console.log(`Done! Seeded ${uthmaniSurahs.length} surahs and ${totalAyahs} ayahs.`);
}

main().catch((err)=>{
    console.error('send failed', err);
    process.exitCode = 1;
}).finally(async ()=>{
    await prisma.$disconnect();
});

