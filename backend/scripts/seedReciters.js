import 'dotenv/config';
import prisma from '../src/config/db.js';

const RECITERS = [
    {
        slug: 'mahmoud-khalil-al-hussary',
        nameAr: 'محمود خليل الحصري',
        nameEn: 'Mahmoud Khalil Al-Hussary',
        recitations:[
            {
                style: "murattal",
                riwayah: "حفص عن عاصم",
                playbackMode: 'verse_by_verse',
                audioBaseUrl: 'https://everyayah.com/data/Husary_128kbps',
                urlPattern: '{surah3}{ayah3}.mp3',
                hasTimestamps: false
            },
            {
                style: "murattal",
                riwayah: "حفص عن عاصم",
                playbackMode: 'full_surah',
                audioBaseUrl: 'https://server13.mp3quran.net/husr',
                urlPattern: '{surah3}.mp3',
                hasTimestamps: false
            },
        ],
    },
    {
        slug: 'mishary-rashid-alafasy',
        nameAr: 'مشاري راشد العفاسي',
        nameEn: 'Mishary Rashid Alafasy',
        recitations: [
          {
            style: 'murattal',
            riwayah: 'حفص عن عاصم',
            playbackMode: 'verse_by_verse',
            audioBaseUrl: 'https://everyayah.com/data/Alafasy_128kbps',
            urlPattern: '{surah3}{ayah3}.mp3',
            hasTimestamps: false,
          },
          {
            style: 'murattal',
            riwayah: 'حفص عن عاصم',
            playbackMode: 'full_surah',
            audioBaseUrl: 'https://server8.mp3quran.net/afs',
            urlPattern: '{surah3}.mp3',
            hasTimestamps: false,
          },
        ],
      },
      {
        slug: 'muhammad-siddiq-al-minshawi',
        nameAr: 'محمد صديق المنشاوي',
        nameEn: 'Muhammad Siddiq Al-Minshawi',
        recitations: [
          {
            style: 'murattal',
            riwayah: 'حفص عن عاصم',
            playbackMode: 'verse_by_verse',
            audioBaseUrl: 'https://everyayah.com/data/Minshawy_Murattal_128kbps',
            urlPattern: '{surah3}{ayah3}.mp3',
            hasTimestamps: false,
          },
        ],
      },
      {
        slug: 'abdul-basit-abdus-samad',
        nameAr: 'عبد الباسط عبد الصمد',
        nameEn: 'Abdul Basit Abdus Samad',
        recitations: [
          {
            style: 'mujawwad',
            riwayah: 'حفص عن عاصم',
            playbackMode: 'verse_by_verse',
            audioBaseUrl: 'https://everyayah.com/data/Abdul_Basit_Mujawwad_128kbps',
            urlPattern: '{surah3}{ayah3}.mp3',
            hasTimestamps: false,
          },
        ],
      },
];

async function main() {
    for(const data of RECITERS){
        const reciter = await prisma.reciter.upsert({
            where: {slug: data.slug},
            update: {
                nameAr: data.nameAr,
                nameEn: data.nameEn,
                isActive: true,
            },
            create:{
                slug: data.slug,
                nameAr: data.nameAr,
                nameEn: data.nameEn,
                isActive: true,
            },
        });
        for( const r of data.recitations){
            const existing = await prisma.recitation.findFirst({
                where: {
                    reciterId: reciter.id,
                    style: r.style,
                    riwayah: r.riwayah,
                    playbackMode: r.playbackMode,
                },
            });
            if(existing){
                await prisma.recitation.update({
                    where: {id:existing.id},
                    data:{
                        audioBaseUrl: r.audioBaseUrl,
                        urlPattern: r.urlPattern,
                    },
                });

            }else{
                await prisma.recitation.create({
                    data: {
                        reciterId: reciter.id,
                        ...r,
                    },
                });
            }
        }
    }
    console.log('Done! Seeded reciters and recitations.');
}

main()
  .catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });