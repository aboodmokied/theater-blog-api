import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const featured = await prisma.featuredStory.upsert({
    where: { id: 'mohammed-ghloum-50-years' },
    update: {},
    create: {
      id: 'mohammed-ghloum-50-years',
      eyebrow: 'الأستاذ محمد غلوم',
      titleLine1: 'سيد المسرح الكويتي:',
      titleLine2: 'خمسون عاماً من الإبداع',
      description:
        'رحلة عبر الزمن في تاريخ المسرح الخليجي، تستعرض أهم المحطات الفنية للفنان القدير محمد غلوم، من كواليس العصر الذهبي إلى منصات التتويج العالمية.',
      primaryCta: 'التفاصيل',
      secondaryCta: 'شاهد الآن',
    },
  });
  console.log('Seeded featured story:', featured.id);

  const posts = [
    { title: 'المسرحية الأكبر في التاريخ', type: 'video', duration: '١:٤٦:٣٣', timeAgo: 'منذ ٨ أشهر', views: '١٣١K', tone: 'neutral' },
    { title: 'ليلى والنديب - رؤية نقدية', type: 'video', duration: '٣٢:١٥', timeAgo: 'منذ ٧ أشهر', views: '٢٦K', tone: 'neutral' },
    { title: 'الأول من نوعه - تحليل', type: 'video', duration: '١٢:٣٩', timeAgo: 'منذ ٥ أشهر', views: '٣٢K', tone: 'gold' },
    { title: 'لأنه غاتم الصالح', type: 'video', duration: '١٤:١٩', timeAgo: 'منذ شهر', views: '٦٧K', tone: 'neutral' },
  ];

  for (const p of posts) {
    const post = await prisma.post.create({ data: p });

    // Create a placeholder media record for each video post
    await prisma.media.create({
      data: {
        url: `/uploads/placeholder-${post.id}.mp4`,
        type: 'video',
        postId: post.id,
      },
    });
  }
  console.log(`Seeded ${posts.length} posts`);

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
