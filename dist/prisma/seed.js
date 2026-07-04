"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    const featured = await prisma.featuredStory.upsert({
        where: { id: 'mohammed-ghloum-50-years' },
        update: {},
        create: {
            id: 'mohammed-ghloum-50-years',
            eyebrow: 'الأستاذ محمد غلوم',
            titleLine1: 'سيد المسرح الكويتي:',
            titleLine2: 'خمسون عاماً من الإبداع',
            description: 'رحلة عبر الزمن في تاريخ المسرح الخليجي، تستعرض أهم المحطات الفنية للفنان القدير محمد غلوم، من كواليس العصر الذهبي إلى منصات التتويج العالمية.',
            primaryCta: 'التفاصيل',
            secondaryCta: 'شاهد الآن',
        },
    });
    console.log('Seeded featured story:', featured.id);
    const videoCards = [
        { id: 'greatest-play', title: 'المسرحية الأكبر في التاريخ', duration: '١:٤٦:٣٣', timeAgo: 'منذ ٨ أشهر', views: '١٣١K', tone: 'neutral' },
        { id: 'leila-wal-nadeeb', title: 'ليلى والنديب - رؤية نقدية', duration: '٣٢:١٥', timeAgo: 'منذ ٧ أشهر', views: '٢٦K', tone: 'neutral' },
        { id: 'unique-debut', title: 'الأول من نوعه - تحليل', duration: '١٢:٣٩', timeAgo: 'منذ ٥ أشهر', views: '٣٢K', tone: 'gold' },
        { id: 'salih-son', title: 'لأنه غاتم الصالح', duration: '١٤:١٩', timeAgo: 'منذ شهر', views: '٦٧K', tone: 'neutral' },
    ];
    for (const vc of videoCards) {
        await prisma.videoCard.upsert({
            where: { id: vc.id },
            update: {},
            create: vc,
        });
    }
    console.log(`Seeded ${videoCards.length} video cards`);
    const visionFeatures = [
        { id: 'memory-preservation', icon: 'archive', title: 'حفظ الذاكرة المسرحية', description: 'توثيق العروض النادرة وأعمال الكواليس التي لم يشاهدها الجمهور من قبل، ضماناً لاستمرارية الإبداع للأجيال القادمة.' },
        { id: 'digital-academy', icon: 'academy', title: 'أكاديمية علوم الرقمية', description: 'دروس احترافية لأداء المسرحي، الإخراج، وتطوير الشخصية الفنية بمنظور رائد المسرح الكويتي.' },
    ];
    for (const vf of visionFeatures) {
        await prisma.visionFeature.upsert({
            where: { id: vf.id },
            update: {},
            create: vf,
        });
    }
    console.log(`Seeded ${visionFeatures.length} vision features`);
    const visionTiles = [
        { id: 'lighting-philosophy', size: 'small', title: 'فلسفة الإضاءة', description: 'كيف يطلق محمد غلوم العوالم النفسية بالضوء؟' },
        { id: 'costumes-ornaments', size: 'small', title: 'الأزياء والزخرفة', description: 'دلالات الثياب في المسرح التراثي الكويتي.' },
        { id: 'behind-the-scenes', size: 'large', title: 'خلف الكواليس: سر اللعبة المسرحية', description: 'لقطات نادرة من تمارين مسرحية "تحليل الأول من نوعه" ونقاشات غلوم مع طاقم العمل.', badge: 'بث مباشر', cta: 'مشاهدة الوثائقي' },
    ];
    for (const vt of visionTiles) {
        await prisma.visionTile.upsert({
            where: { id: vt.id },
            update: {},
            create: vt,
        });
    }
    console.log(`Seeded ${visionTiles.length} vision tiles`);
}
main()
    .then(() => {
    console.log('Seed completed successfully');
    return prisma.$disconnect();
})
    .catch((e) => {
    console.error('Seed failed:', e);
    return prisma.$disconnect().then(() => process.exit(1));
});
//# sourceMappingURL=seed.js.map