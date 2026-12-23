import {
  CategoryId,
  CollectionItem,
  FaqItem,
  Product,
  Testimonial,
} from '../types/boutique';

export const HERO_CAMPAIGN_IMAGE =
  '/src/assets/images/ramis_couture_hero_v2_1798038693375.jpg';

const IMG_BURGUNDY_VELVET =
  '/src/assets/images/ramis_couture_velvet_v2_1798038693067.jpg';
const IMG_CHAMPAGNE_SATIN =
  '/src/assets/images/ramis_couture_champagne_v2_1798038694688.jpg';
const IMG_PLUM_LACE =
  '/src/assets/images/ramis_couture_plum_lace_v2_1798038694979.jpg';
const IMG_ROSEGOLD_EMBROIDERY =
  '/src/assets/images/ramis_couture_rosegold_v2_1798038696013.jpg';
const IMG_NOIR_MINIMAL =
  '/src/assets/images/ramis_couture_noir_cape_v3_1798038937433.jpg';

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'همه مدل‌ها' },
  { id: 'evening', label: 'لباس شب' },
  { id: 'formal', label: 'لباس مجلسی' },
  { id: 'engagement', label: 'لباس نامزدی' },
  { id: 'party', label: 'لباس مهمانی' },
  { id: 'signature', label: 'خاص و کارشده' },
];

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'evening',
    title: 'لباس شب',
    englishTitle: 'Evening Gowns',
    subtitle: 'سیلوئت‌های بلند با مخمل، کرپ و برش‌های کلاسیک',
    count: 2,
    image: IMG_BURGUNDY_VELVET,
    imageAlt: 'لباس شب مخمل شرابی رامیس با برش مجسمه‌گونه',
  },
  {
    id: 'engagement',
    title: 'لباس نامزدی',
    englishTitle: 'Engagement Couture',
    subtitle: 'درخشش آرام ساتن شامپاینی و ابریشم طبیعی',
    count: 2,
    image: IMG_CHAMPAGNE_SATIN,
    imageAlt: 'لباس نامزدی ساتن شامپاینی رامیس با یقه پیلی‌دار',
  },
  {
    id: 'signature',
    title: 'لباس‌های خاص و کارشده',
    englishTitle: 'Embroidered Atelier',
    subtitle: 'سنگ‌دوزی و ملیله‌دوزی دستی با الهام از هنر فاخر',
    count: 2,
    image: IMG_ROSEGOLD_EMBROIDERY,
    imageAlt: 'لباس خاص و کارشده رزگلد رامیس با دست‌دوزی ظریف',
  },
  {
    id: 'formal',
    title: 'لباس مجلسی',
    englishTitle: 'Formal Elegance',
    subtitle: 'گیپور و دانتل آلوئی برای محافل رسمی و باشکوه',
    count: 2,
    image: IMG_PLUM_LACE,
    imageAlt: 'لباس مجلسی گیپور آلویی رامیس با آستین بلند',
  },
  {
    id: 'party',
    title: 'لباس مهمانی',
    englishTitle: 'Modern Soirée',
    subtitle: 'طراحی‌های مینیمال با شنل‌های دراپه و جزییات مدرن',
    count: 2,
    image: IMG_NOIR_MINIMAL,
    imageAlt: 'لباس مهمانی مینیمال مشکی بادمجانی رامیس با شنل نامتقارن',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'ramis-velvet-royal',
    code: 'RM-0104',
    name: 'پیراهن شب مخمل دل‌نواز',
    englishName: 'Delnavaz Velvet Gown',
    category: 'evening',
    categoryLabel: 'لباس شب',
    price: 18500000,
    originalPrice: 21000000,
    description:
      'دوخته شده از مخمل ابریشمی درجه‌یک با دراپه‌بندی مجسمه‌گونه در ناحیه بالاتنه و قفل تزیینی رزگلد مات در کمر. تن‌خور کشیده و متعادل برای حضور در ضیافت‌های شبانه و رسمی.',
    fabric: 'مخمل ابریشم طبیعی با آستر ساتن ایتالیایی',
    careNote: 'خشکشویی تخصصی؛ اتوکشی با بخار ملایم از پشت کار',
    sizes: ['۳۶', '۳۸', '۴۰', '۴۲', '۴۴'],
    colors: [
      { id: 'burgundy', name: 'شرابی سلطنتی', hex: '#713B50' },
      { id: 'plum', name: 'آلویی تیره', hex: '#321D2B' },
      { id: 'black', name: 'مشکی مخملی', hex: '#1F171C' },
    ],
    inStock: true,
    stockCount: 4,
    isNew: true,
    isSignature: true,
    popularity: 98,
    image: IMG_BURGUNDY_VELVET,
    imageAlt: 'پیراهن شب مخمل شرابی سلطنتی رامیس با سگک رزگلد',
  },
  {
    id: 'ramis-champagne-satin',
    code: 'RM-0108',
    name: 'پیراهن نامزدی ساتن مهتاب',
    englishName: 'Mahtab Silk Satin Gown',
    category: 'engagement',
    categoryLabel: 'لباس نامزدی',
    price: 22900000,
    description:
      'ساتن ابریشمی روان در تناژ شامپاینی عاجی با چین‌دوزی دستی روی بالاتنه و سرشانه‌های افتاده لطیف. انتخابی جاودان و آرام برای مراسم نامزدی و عقد رسمی.',
    fabric: 'ساتن دوشس ابریشم با زیرساز ارگانزا سبک',
    careNote: 'نگهداری در کاور پارچه‌ای تنفس‌پذیر و خشکشویی حرفه‌ای',
    sizes: ['۳۶', '۳۸', '۴۰', '۴۲'],
    colors: [
      { id: 'champagne', name: 'شامپاینی روشن', hex: '#E8D8C8' },
      { id: 'ivory', name: 'عاجی گرم', hex: '#F7F0E8' },
      { id: 'rosegold', name: 'رزگلد لطیف', hex: '#C79F8A' },
    ],
    inStock: true,
    stockCount: 3,
    isNew: true,
    popularity: 95,
    image: IMG_CHAMPAGNE_SATIN,
    imageAlt: 'پیراهن نامزدی ساتن شامپاینی رامیس کنار پنجره طاق‌دار',
  },
  {
    id: 'ramis-plum-lace',
    code: 'RM-0112',
    name: 'پیراهن مجلسی گیپور ارغوان',
    englishName: 'Arghavan Lace Couture',
    category: 'formal',
    categoryLabel: 'لباس مجلسی',
    price: 26400000,
    originalPrice: 29500000,
    description:
      'ترکیب لطیف دانتل گل‌برجسته فرانسوی با تورهای لایه‌ای هم‌رنگ و کمربند ظریف دست‌دوز. طراحی اصیل با آستین‌های نیمه‌شفاف برای سلیقه‌های اشرافی و باوقار.',
    fabric: 'گیپور فرانسوی با تور ابریشمی چندلایه',
    careNote: 'خشکشویی بدون فشار مکانیکی و نگهداری آویزان',
    sizes: ['۳۶', '۳۸', '۴۰', '۴۲', '۴۴'],
    colors: [
      { id: 'plum', name: 'آلویی عمیق', hex: '#321D2B' },
      { id: 'burgundy', name: 'زرشکی تیره', hex: '#632F43' },
    ],
    inStock: true,
    stockCount: 2,
    isNew: true,
    popularity: 93,
    image: IMG_PLUM_LACE,
    imageAlt: 'پیراهن مجلسی گیپور آلویی تیره رامیس با آستین بلند',
  },
  {
    id: 'ramis-rosegold-artisan',
    code: 'RM-0115',
    name: 'پیراهن کارشده رزگلد سیما',
    englishName: 'Sima Embroidered Gown',
    category: 'signature',
    categoryLabel: 'خاص و کارشده',
    price: 34800000,
    description:
      'شاهکار آتلیه رامیس؛ بیش از صد ساعت ملیله‌دوزی، مرواریددوزی و سنگ‌دوزی دست روی تور نامرئی در طیف رزگلد مات و شامپاینی. طراحی‌شده برای لحظاتی که در خاطر می‌مانند.',
    fabric: 'تور ابریشمی با دست‌دوزی نخ متالیک و کریستال مات',
    careNote: 'خشکشویی تخصصی ویژه لباس‌های سنگ‌دوزی شده',
    sizes: ['۳۶', '۳۸', '۴۰', '۴۲'],
    colors: [
      { id: 'rosegold', name: 'رزگلد شامپاینی', hex: '#B58A72' },
      { id: 'champagne', name: 'کرم مرواریدی', hex: '#DFCBB8' },
    ],
    inStock: true,
    stockCount: 2,
    isNew: true,
    isSignature: true,
    popularity: 99,
    image: IMG_ROSEGOLD_EMBROIDERY,
    imageAlt: 'پیراهن خاص و کارشده رزگلد رامیس روی پله سنگی کلاسیک',
  },
  {
    id: 'ramis-noir-cape',
    code: 'RM-0119',
    name: 'پیراهن مهمانی شنل‌دار شب‌رخ',
    englishName: 'Shabrokh Asymmetric Dress',
    category: 'party',
    categoryLabel: 'لباس مهمانی',
    price: 16200000,
    description:
      'برش مدرن و مینیمال با شنل نامتقارن روی یک شانه که خطوط اندام را با وقار معماری قاب می‌گیرد. دوخته‌شده از کرپ مات با ایستایی بی‌نقص در کل طول مهمانی.',
    fabric: 'کرپ مروی سنگین درجه‌یک با آستر ویسکوز لطیف',
    careNote: 'خشکشویی استاندارد؛ نگهداری روی چوب‌لباسی پهن',
    sizes: ['۳۶', '۳۸', '۴۰', '۴۲', '۴۴'],
    colors: [
      { id: 'aubergine', name: 'بادمجانی مشکی', hex: '#281A24' },
      { id: 'burgundy', name: 'شرابی مات', hex: '#713B50' },
    ],
    inStock: true,
    stockCount: 5,
    isNew: false,
    popularity: 91,
    image: IMG_NOIR_MINIMAL,
    imageAlt: 'پیراهن مهمانی مینیمال مشکی بادمجانی رامیس با شنل دراپه',
  },
  // Secondary Atelier Archive Editions (crafted with luxury textile swatch plates)
  {
    id: 'ramis-atelier-orchid',
    code: 'RM-0201',
    name: 'پیراهن شب ساتن ارکیده',
    englishName: 'Orchid Silk Column',
    category: 'evening',
    categoryLabel: 'لباس شب',
    price: 17400000,
    originalPrice: 19800000,
    description:
      'نسخه آرشیو آتلیه رامیس با سیلوئت ستونی بلند و برش چپ‌وراست ظریف در خط گردن. دوخته‌شده با سفارش محدود از پارچه ساتن ابریشمی با جلای مرواریدی ملایم.',
    fabric: 'ساتن شارموز ابریشم طبیعی با ریزش سیال',
    careNote: 'خشکشویی تخصصی؛ اتوکشی با بخار ملایم',
    sizes: ['۳۶', '۳۸', '۴۰', '۴۲'],
    colors: [
      { id: 'burgundy', name: 'شرابی تیره', hex: '#683146' },
      { id: 'champagne', name: 'شامپاینی گرم', hex: '#E1CFC0' },
    ],
    inStock: true,
    stockCount: 3,
    popularity: 84,
    atelierVisual: {
      editionNumber: 'Edition 06',
      fabricLabel: 'ساتن شارموز ابریشم',
      silhouetteNote: 'فرم ستونی بلند · یقه دراپه',
      texture: 'silk',
      primaryColor: '#5B2C3E',
      secondaryColor: '#321D2B',
      highlightColor: '#C49A83',
      englishSubtitle: 'Silk Charmeuse Archive',
    },
  },
  {
    id: 'ramis-atelier-pearl',
    code: 'RM-0204',
    name: 'پیراهن نامزدی حریر مروارید',
    englishName: 'Pearl Organza Gown',
    category: 'engagement',
    categoryLabel: 'لباس نامزدی',
    price: 21500000,
    description:
      'دامن حجیم و سبک از ارگانزای ابریشم با بالاتنه گن‌دوزی‌شده نامرئی و نوار دکمه‌های مرواریدی در پشت کار. نسخه سفارش اختصاصی آتلیه رامیس.',
    fabric: 'ارگانزای ابریشمی مات و آستر کرپ نرم',
    careNote: 'نگهداری در کاور پارچه‌ای بدون تاخوردگی',
    sizes: ['۳۶', '۳۸', '۴۰', '۴۲'],
    colors: [
      { id: 'ivory', name: 'عاجی صدفی', hex: '#F3EAE0' },
      { id: 'champagne', name: 'بژ شامپاینی', hex: '#E2D0BE' },
    ],
    inStock: true,
    stockCount: 2,
    popularity: 82,
    atelierVisual: {
      editionNumber: 'Edition 07',
      fabricLabel: 'ارگانزای ابریشمی مات',
      silhouetteNote: 'دامن پیلی‌دار · گن‌دوزی داخلی',
      texture: 'pleat',
      primaryColor: '#C8B09C',
      secondaryColor: '#8B6756',
      highlightColor: '#F7F0E8',
      englishSubtitle: 'Bridal Silk Organza',
    },
  },
  {
    id: 'ramis-atelier-velvet-midi',
    code: 'RM-0209',
    name: 'پیراهن مهمانی میدی یاقوت',
    englishName: 'Yaghoot Cocktail Midi',
    category: 'party',
    categoryLabel: 'لباس مهمانی',
    price: 13800000,
    description:
      'پیراهن میدی شیک با یقه مربعی کلاسیک و برش دقیق کمر که آزادی حرکت را در مهمانی‌های صمیمی و رسمی حفظ می‌کند. نسخه سفارشی آتلیه.',
    fabric: 'مخمل کوبیده ابریشم با انعطاف ملایم',
    careNote: 'خشکشویی بدون حرارت مستقیم',
    sizes: ['۳۶', '۳۸', '۴۰', '۴۲', '۴۴'],
    colors: [
      { id: 'burgundy', name: 'یاقوتی شرابی', hex: '#713B50' },
      { id: 'plum', name: 'آلویی شب', hex: '#3D2234' },
    ],
    inStock: true,
    stockCount: 4,
    popularity: 79,
    atelierVisual: {
      editionNumber: 'Edition 08',
      fabricLabel: 'مخمل کوبیده ابریشم',
      silhouetteNote: 'قد میدی کلاسیک · یقه مربعی',
      texture: 'silk',
      primaryColor: '#713B50',
      secondaryColor: '#3D2030',
      highlightColor: '#D8B8A4',
      englishSubtitle: 'Crushed Silk Velvet',
    },
  },
  {
    id: 'ramis-atelier-chantilly',
    code: 'RM-0213',
    name: 'پیراهن مجلسی دانتل ماهور',
    englishName: 'Mahoor Chantilly Dress',
    category: 'formal',
    categoryLabel: 'لباس مجلسی',
    price: 24200000,
    description:
      'دوخت دقیق از دانتل شانتیی با آستر هم‌رنگ و سرآستین‌های مرواریددوزی‌شده. طراحی فاخر برای مجالس رسمی، عقد و مهمانی‌های خانوادگی ویژه.',
    fabric: 'دانتل شانتیی فرانسوی روی کرپ ابریشم',
    careNote: 'خشکشویی ویژه پارچه‌های توری ظریف',
    sizes: ['۳۶', '۳۸', '۴۰', '۴۲'],
    colors: [
      { id: 'plum', name: 'آلویی خاکستری', hex: '#4B3242' },
      { id: 'rosegold', name: 'رز خاکی', hex: '#B58A72' },
    ],
    inStock: false,
    stockCount: 0,
    popularity: 76,
    atelierVisual: {
      editionNumber: 'Edition 09',
      fabricLabel: 'دانتل شانتیی فرانسوی',
      silhouetteNote: 'قد ماکسی · سرآستین مرواریدی',
      texture: 'lace',
      primaryColor: '#482B3D',
      secondaryColor: '#2B1825',
      highlightColor: '#E8D8C8',
      englishSubtitle: 'French Chantilly Lace',
    },
  },
  {
    id: 'ramis-atelier-bronze',
    code: 'RM-0218',
    name: 'پیراهن کارشده برنز ترنم',
    englishName: 'Taranom Beaded Gown',
    category: 'signature',
    categoryLabel: 'خاص و کارشده',
    price: 31500000,
    description:
      'طرح هندسی منجوق و ملیله در طیف رزگلد دودی و شامپاینی روی پارچه ژورژت سبک با خط کمر برش‌خورده. مناسب مجالس بسیار ویژه.',
    fabric: 'ژورژت ابریشم با ملیله‌دوزی دست‌ساز',
    careNote: 'خشکشویی تخصصی؛ نگهداری افقی در جعبه',
    sizes: ['۳۸', '۴۰', '۴۲'],
    colors: [
      { id: 'bronze', name: 'رزگلد دودی', hex: '#9E735D' },
      { id: 'plum', name: 'آلویی برنزی', hex: '#422634' },
    ],
    inStock: true,
    stockCount: 1,
    isSignature: true,
    popularity: 88,
    atelierVisual: {
      editionNumber: 'Edition 10',
      fabricLabel: 'ژورژت ابریشم و ملیله‌دوزی',
      silhouetteNote: 'برش A-Line · نقش هندسی دستی',
      texture: 'lace',
      primaryColor: '#8E6652',
      secondaryColor: '#3B212D',
      highlightColor: '#E8D8C8',
      englishSubtitle: 'Hand-Beaded Atelier',
    },
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    author: 'نگار فرهادی',
    city: 'تهران',
    occasion: 'مراسم نامزدی',
    quote:
      'تن‌خور پیراهن ساتن شامپاینی فراتر از انتظارم بود؛ دوخت بسیار تمیز و رنگ آرام پارچه در نور شب بی‌نهایت باشکوه به نظر می‌رسید.',
  },
  {
    id: 't2',
    author: 'مهسا شریفی',
    city: 'اصفهان',
    occasion: 'ضیافت رسمی',
    quote:
      'کیفیت مخمل و ظرافت سگک رزگلد روی پیراهن دل‌نواز دقیقاً حس یک خانه مد اصیل را منتقل می‌کند. بسته‌بندی نیز بسیار منظم و شیک بود.',
  },
  {
    id: 't3',
    author: 'سارا معتمدی',
    city: 'شیراز',
    occasion: 'مراسم عروسی',
    quote:
      'پیش از انتخاب سایز از راهنمای اندازه استفاده کردم و لباس بدون نیاز به تغییر اضافه دقیقاً اندازه بود. حتماً برای مناسبت‌های بعدی رامیس را انتخاب می‌کنم.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'چگونه می‌توانم سفارش خود را ثبت کنم؟',
    answer:
      'در این نسخه نمایشی می‌توانید مدل دلخواه را انتخاب کرده، سایز و رنگ را مشخص نمایید و به سبد خرید بیفزایید. فرآیند پرداخت و ثبت نهایی در این وب‌سایت صرفاً برای نمایش تجربه کاربری پیاده‌سازی شده است.',
  },
  {
    id: 'faq-2',
    question: 'راهنمای انتخاب سایز دقیق لباس‌های رامیس چگونه است؟',
    answer:
      'سایزبندی رامیس بر اساس استاندارد بین‌المللی ۳۶ تا ۴۴ طراحی می‌شود. برای انتخاب دقیق‌تر، دور سینه، دور کمر و دور باسن خود را با جدول راهنمای آتلیه مقایسه کنید. در صورت قرار گرفتن بین دو سایز، انتخاب سایز بزرگ‌تر برای راحتی در برش‌های مجلسی توصیه می‌شود.',
  },
  {
    id: 'faq-3',
    question: 'زمان و نحوه ارسال سفارش‌ها به چه صورت است؟',
    answer:
      'به صورت نمونه، سفارش‌های داخل شهر تهران بین ۱ تا ۲ روز کاری و سفارش‌های سایر شهرها طی ۳ تا ۵ روز کاری با بسته‌بندی پارچه‌ای محافظ و جعبه اختصاصی رامیس ارسال می‌شوند.',
  },
  {
    id: 'faq-4',
    question: 'شرایط تعویض سایز یا بازگشت کالا چیست؟',
    answer:
      'بر اساس سیاست نمونه فروشگاه، امکان درخواست تعویض سایز تا ۴۸ ساعت پس از تحویل (در صورت حفظ سلامت لباس، اتیکت و بسته‌بندی اصلی) وجود دارد. لباس‌های دوخت سفارشی پس از نهایی‌شدن اندازه‌ها قابل مرجوع نیستند.',
  },
  {
    id: 'faq-5',
    question: 'در صورت ناموجود شدن یک مدل، امکان سفارش دوباره وجود دارد؟',
    answer:
      'برخی از طرح‌های محدود و کارشده به تعداد اندک تولید می‌شوند. مدل‌هایی که با وضعیت «ناموجود» نمایش داده می‌شوند، در صورت موجود بودن پارچه اصلی از طریق هماهنگی با آتلیه قابل بررسی برای دوخت مجدد خواهند بود.',
  },
];

export const DEMO_CONTACT = {
  address: 'تهران، خیابان فرشته، مجتمع نمایشی رامیس، طبقه سوم (نشانی فرضی جهت دمو)',
  phone: '۰۲۱-۲۲۰۰۰۰۰۰',
  email: 'atelier@ramis-demo.ir',
  hours: 'شنبه تا پنج‌شنبه، ۱۱:۰۰ تا ۲۰:۳۰',
  instagram: '@ramis.maison.demo',
};
