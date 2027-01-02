export type Lang = 'ar' | 'en';

export interface ProductTranslation {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  image: string;
  summary: string;
  highlights: string[];
  reelIdea: string;
  storyIdea: string;
}

export interface SiteTranslations {
  meta: {
    pageTitle: string;
    ownerName: string;
    ownerSubtitle: string;
    programName: string;
    brandTagline: string;
  };
  intro: {
    finalSubtitle: string;
    skip: string;
  };
  nav: {
    ariaLabel: string;
    links: { href: string; label: string }[];
    fontPresets: { id: 'tech' | 'editorial' | 'royal'; label: string }[];
    fontButtonTitle: string;
    langSwitchLabel: string;
    langSwitchAria: string;
    dayModeLabel: string;
    nightModeLabel: string;
    switchToLightAria: string;
    switchToDarkAria: string;
  };
  hero: {
    canvasAria: string;
    badge: string;
    headlinePrefix: string;
    headlineHighlight: string;
    subheadlineBeforeOwner: string;
    subheadlineAfterOwner: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stats: {
      zeroLabel: string;
      commissionLabel: string;
      minutesValue: string;
      minutesLabel: string;
    };
    scrollHint: string;
    keepScrollingHint: string;
    jumpToContent: string;
    stages: {
      id: string;
      indexLabel: string;
      word: string;
      subtitle: string;
      description: string;
      start: number;
      end: number;
    }[];
  };
  marquee: {
    ariaLabel: string;
    items: string[];
  };
  creatorFit: {
    badge: string;
    titlePrefix: string;
    titleHighlight: string;
    titleSuffix: string;
    lead: string;
    profiles: { title: string; desc: string }[];
    reassuranceLead: string;
    reassuranceBody: string;
    cta: string;
  };
  transformation: {
    sectionLabel: string;
    titlePrefix: string;
    titleHighlight: string;
    lead: string;
    chartTitle: string;
    chartSubtitle: string;
    chartAria: string;
    topBadge: string;
    bottomBadge: string;
    timeline: string;
    reishiBadge: string;
    reishiTitlePrefix: string;
    reishiTitleHighlight: string;
    reishiDesc: string;
    reishiFeatures: { title: string; sub: string }[];
    productsTitle: string;
    productsSubtitle: string;
    productsBadge: string;
    quickViewLabel: string;
    reelIdeaLabel: string;
    storyIdeaLabel: string;
    closeModalAria: string;
    products: ProductTranslation[];
    comparisonTitlePrefix: string;
    comparisonTitleHighlight: string;
    comparisonTitleSuffix: string;
    colAxis: string;
    colTraditional: string;
    colSmip: string;
    colTraditionalShort: string;
    colSmipShort: string;
    comparisonRows: { axis: string; traditional: string; smip: string }[];
  };
  smip: {
    sectionLabel: string;
    titlePrefix: string;
    titleHighlight: string;
    lead: string;
    forYouBadge: string;
    valuesBadge: string;
    zeroInventoryTag: string;
    freeJoinTitle: string;
    freeJoinDesc: string;
    freeJoinPill: string;
    storefrontTitle: string;
    storefrontDesc: string;
    storefrontPills: string[];
    supportTitle: string;
    supportPoints: string[];
    valuesTitle: string;
    values: { title: string; desc: string }[];
    marketsLabel: string;
    pilotHeadline: string;
    eligibilityNote: string;
    comingSoonBadge: string;
    markets: string[];
    activeAccountsTitle: string;
    activeAccountsDesc: string;
  };
  store: {
    sectionLabel: string;
    titlePrefix: string;
    titleHighlight: string;
    lead: string;
    globalSkusLabel: string;
    globalSkusSub: string;
    healthSkusLabel: string;
    healthSkusSub: string;
    investorNote: string;
    investorSourceLinkLabel: string;
    zoomBtn: string;
    zoomHint: string;
    storeImgAlt: string;
    storeZoomAlt: string;
    closeZoomAria: string;
    turkeyNote: string;
    previewLabel: string;
    previewPlaceholder: string;
    previewBadge: string;
    previewRibbonPrefix: string;
    previewRibbonSuffix: string;
    previewRibbonSub: string;
    previewDefaultSlug: string;
    previewResetAria: string;
    steps: { num: string; title: string; desc: string }[];
  };
  earnings: {
    sectionLabel: string;
    titlePrefix: string;
    titleHighlight: string;
    leadStrong: string;
    leadRest: string;
    leadParagraph: string;
    retailJewelSub: string;
    retailJewelTitle: string;
    retailJewelDesc: string;
    teamJewelSub: string;
    teamJewelTitle: string;
    teamJewelDesc: string;
    commissionSub: string;
    commissionUpTo: string;
    commissionLabel: string;
    commissionDesc: string;
    twoStreamsBadge: string;
    twoStreamsHeading: string;
    streamCards: {
      retail: { label: string; headline: string; desc: string };
      plan: { label: string; headline: string; desc: string };
    };
    pillars: { badge: string; title: string; desc: string }[];
    calcBadge: string;
    calcTitle: string;
    calcDescBeforePct: string;
    calcDescBetween: string;
    calcDescAfterProfit: string;
    calcProductLabel: string;
    calcProducts: { id: string; name: string; profitPerOrder: number; profitLabel: string }[];
    buyerRateLabel: string;
    buyerRateUnit: string;
    audienceLabel: string;
    followersUnit: string;
    sliderAria: string;
    monthlyEstimateLabel: string;
    monthlyBuyersLabel: string;
    annualEstimateLabel: string;
    calcTeamBonusNote: string;
    disclaimerStrong: string;
    disclaimerBody: string;
  };
  roadmap: {
    sectionLabel: string;
    titlePrefix: string;
    titleHighlight: string;
    phases: {
      days: string;
      tag: string;
      title: string;
      points: string[];
    }[];
    aboutBadge: string;
    aboutMotto: string;
    aboutHeadlinePrefix: string;
    aboutHeadlineHighlight: string;
    aboutP1BeforeDxn: string;
    aboutP1Between: string;
    aboutP1AfterYear: string;
    aboutP1Reishi: string;
    aboutP1Rest: string;
    aboutP2BeforePhil: string;
    aboutP2Phil: string;
    aboutP2Between: string;
    aboutP2Program: string;
    aboutP2Rest: string;
    isoCerts: { code: string; label: string }[];
    certificatesBtn: string;
    awardsBtn: string;
    counters: {
      countriesLabel: string;
      membersLabel: string;
      globalSkusLabel: string;
      healthSkusLabel: string;
    };
  };
  faqApply: {
    faqSectionLabel: string;
    faqTitlePrefix: string;
    faqTitleHighlight: string;
    faqs: { q: string; a: string }[];
    admissionBadge: string;
    admissionTitlePrefix: string;
    admissionTitleHighlight: string;
    admissionSteps: { num: string; title: string; desc: string }[];
    gatewayBadge: string;
    ownerRole: string;
    dxnPartnerBadge: string;
    ownerBio: string;
    ownerBullets: string[];
    dxnRegisterTitle: string;
    dxnRegisterSub: string;
    sponsorCodeLabel: string;
    copySponsorBtn: string;
    copiedSponsorBtn: string;
    directWhatsappBtn: string;
    directMessageBtn: string;
    directEmailBtn: string;
    directMessageText: string;
    directEmailSubject: string;
    shareBtn: string;
    copiedBtn: string;
    shareTitle: string;
    shareText: string;
    contactChannelLabel: string;
    channelPhoneLabel: string;
    channelPhoneSub: string;
    channelEmailLabel: string;
    channelEmailSub: string;
    previewTitle: string;
    previewBadge: string;
    previewToggleShow: string;
    previewToggleShowEmail: string;
    previewToggleHide: string;
    previewReadyPrefix: string;
    previewReadyEmailPrefix: string;
    formBadge: string;
    formTitlePrefix: string;
    formTitleHighlight: string;
    formTitleSuffix: string;
    formTitle: string;
    formSubtitle: string;
    formDisclaimer: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    applicantEmailLabel: string;
    applicantEmailHint: string;
    applicantEmailPlaceholder: string;
    countryLabel: string;
    countries: string[];
    accountUrlLabel: string;
    nicheLabel: string;
    niches: string[];
    followersLabel: string;
    followerTiers: string[];
    meetSectionTitle: string;
    meetDayLabel: string;
    meetDays: string[];
    meetTimeLabel: string;
    meetTimes: string[];
    customTimePill: string;
    customTimeHeading: string;
    customDateLabel: string;
    customHourLabel: string;
    customTimezonePrefix: string;
    customTimeFallback: string;
    customFlexibleHour: string;
    submitBtn: string;
    submitEmailBtn: string;
    submittingEmailBtn: string;
    emailSubjectBooking: string;
    submittedNotice: string;
    submittedEmailNotice: string;
    emailErrorNotice: string;
    emailNotConfiguredNotice: string;
    whatsappGreetingPrefix: string;
    whatsappBodyIntro: string;
    whatsappFieldName: string;
    whatsappDefaultName: string;
    whatsappFieldCountry: string;
    whatsappFieldAccount: string;
    whatsappFieldNiche: string;
    whatsappFieldFollowers: string;
    whatsappFieldMeet: string;
    whatsappClosing: string;
    footerTagline: string;
    footerRights: string;
  };
  floating: {
    whatsappAria: string;
    whatsappLabel: string;
    whatsappDefaultMsg: string;
    scrollTopAria: string;
    dxnLogoAlt: string;
    mobileBookBtn: string;
    briefTriggerBtn: string;
    briefTriggerShort: string;
    chaptersAria: string;
    chapters: { id: string; num: string; label: string }[];
  };
  executiveBrief: {
    badge: string;
    title: string;
    subtitle: string;
    closeAria: string;
    metrics: { value: string; label: string; sub: string }[];
    tracksHeading: string;
    track1Title: string;
    track1Desc: string;
    track2Title: string;
    track2Desc: string;
    guaranteesHeading: string;
    guarantees: string[];
    marketsHeading: string;
    marketsLine: string;
    stepsHeading: string;
    steps: { num: string; title: string }[];
    contactHeading: string;
    registerLinkLabel: string;
    printPdfBtn: string;
    copySummaryBtn: string;
    copiedSummaryBtn: string;
    bookNowBtn: string;
    disclaimer: string;
  };
}

export const TRANSLATIONS: Record<Lang, SiteTranslations> = {
  ar: {
    meta: {
      pageTitle: 'المدرب محمود الكسار | برنامج دعم المؤثرين من DXN (SMIP)',
      ownerName: 'المدرب محمود الكسار',
      ownerSubtitle: 'Coach Mahmud Alkassar • DXN SMIP',
      programName: 'برنامج دعم المؤثرين من DXN (SMIP)',
      brandTagline: 'ENTREPRENEURSHIP',
    },
    intro: {
      finalSubtitle: 'بوابة صناع المحتوى والمؤثرين • DXN SMIP',
      skip: 'تخطي المقدمة',
    },
    nav: {
      ariaLabel: 'التنقل الرئيسي',
      links: [
        { href: '#transformation', label: 'التحول والمنتجات' },
        { href: '#smip-program', label: 'المبادرة' },
        { href: '#store-showcase', label: 'المتجر' },
        { href: '#earnings', label: 'الأرباح' },
        { href: '#roadmap', label: 'الخارطة و DXN' },
        { href: '#faq', label: 'الأسئلة الشائعة' },
      ],
      fontPresets: [
        { id: 'tech', label: 'خط تقني فاخر' },
        { id: 'editorial', label: 'خط تحريري راقٍ' },
        { id: 'royal', label: 'خط كوفي ملكي' },
      ],
      fontButtonTitle: 'تبديل نمط الخط العربي الفاخر',
      langSwitchLabel: 'EN',
      langSwitchAria: 'Switch language to English',
      dayModeLabel: 'نهاري',
      nightModeLabel: 'ليلي',
      switchToLightAria: 'التبديل إلى المود النهاري الفاخر',
      switchToDarkAria: 'التبديل إلى المود الليلي الفاخر',
    },
    hero: {
      canvasAria: 'عرض سينمائي تفاعلي لمنتجات DXN',
      badge: 'برنامج دعم المؤثرين • DXN SMIP',
      headlinePrefix: 'حوّل تأثيرك الرقمي إلى',
      headlineHighlight: 'أصلٍ تجاري عالمي',
      subheadlineBeforeOwner: 'بإشراف',
      subheadlineAfterOwner:
        '— امتلك متجرك الشخصي الجاهز المرتبط بشركة DXN في أكثر من 180 دولة، دون رأس مال أو مخزون أو شحن.',
      ctaPrimary: 'قدّم طلب الانضمام',
      ctaSecondary: 'احسب عائدك المتوقع',
      stats: {
        zeroLabel: 'شراء إجباري أو رسوم',
        commissionLabel: 'أرباح تصل إلى 71% عند السفير الملكي',
        minutesValue: '3 دقائق',
        minutesLabel: 'للتقديم • التحقق خلال 24 ساعة',
      },
      scrollHint: 'مرّر للأسفل لاستكشاف محتوى الموقع',
      keepScrollingHint: 'استمر بالتمرير للأسفل للوصول لمحتوى الموقع',
      jumpToContent: 'الانتقال مباشرة للمحتوى',
      stages: [
        {
          id: 'influence',
          indexLabel: '01 / 04',
          word: 'تأثيرك',
          subtitle: 'ثقة جمهورك أصلٌ حقيقي',
          description:
            'بدلاً من استهلاك مصداقيتك في إعلانات عابرة تنتهي خلال ساعات، حوّل علاقتك بجمهورك إلى قيمة تجارية طويلة الأمد باسمك.',
          start: 0.14,
          end: 0.275,
        },
        {
          id: 'routine',
          indexLabel: '02 / 04',
          word: 'الروتين',
          subtitle: 'منتجات استهلاكية يومية طبيعية',
          description:
            'قهوة صحية، عناية يومية، وفطر ريشي ومكملات طبيعية تندمج بعفوية تامة في محتواك اليومي دون تصنّع أو تكلّف إعلاني.',
          start: 0.275,
          end: 0.565,
        },
        {
          id: 'sustainability',
          indexLabel: '03 / 04',
          word: 'استدامة',
          subtitle: 'دخل متراكم ينمو معك',
          description:
            'نموذج عمولات متكرر ينمو مع إعادة الطلب اليومي وتوسّع شبكتك، ليمنحك استقراراً مهنياً يتجاوز أجر الإعلان الواحد.',
          start: 0.565,
          end: 0.715,
        },
        {
          id: 'global',
          indexLabel: '04 / 04',
          word: 'العالمية',
          subtitle: 'منظومة ممتدة في +180 دولة',
          description:
            'بنية لوجستية وشحن دولي ومتجر إلكتروني جاهز باسمك يربط محتواك بشركة عالمية راسخة منذ عام 1993 دون أي أعباء تشغيلية.',
          start: 0.715,
          end: 0.885,
        },
      ],
    },
    marquee: {
      ariaLabel: 'أبرز أرقام وشهادات منظومة DXN',
      items: [
        'تأسيس شركة DXN عام 1993',
        'أكثر من 180 دولة حول العالم',
        '+23 مليون عضو عالمياً',
        '743 صنفاً عالمياً',
        '192 صنفاً صحياً ومكملاً',
        'شهادات ISO 9001 • 14001 • 22716',
        '0$ رسوم تأسيس وشراء إجباري',
        'ربح مباشر بالتجزئة دون شرط 100 PV',
        'نسبة أرباح تصل إلى 71% عند السفير الملكي (Crown Ambassador)',
        'عالم واحد، سوق واحدة • One World One Market',
      ],
    },
    creatorFit: {
      badge: 'برنامج دعم المؤثرين • SMIP',
      titlePrefix: 'لمن صُمّم',
      titleHighlight: 'هذا البرنامج',
      titleSuffix: '؟',
      lead: 'صُمّم برنامج دعم المؤثرين (SMIP) لصنّاع المحتوى الذين يمتلكون 50,000 متابع على الأقل على حساب واحد (Instagram أو TikTok أو YouTube أو Facebook أو Snapchat)، ممن يجمعون بين المصداقية والتفاعل الحقيقي.',
      profiles: [
        {
          title: 'لايف ستايل ويوميات',
          desc: 'مشاركة روتين الصباح والقهوة واللحظات اليومية بعفوية حقيقية.',
        },
        {
          title: 'صحة وتغذية ورياضة',
          desc: 'محتوى اللياقة، التغذية الواعية، والطاقة اليومية المتوازنة.',
        },
        {
          title: 'عناية بالبشرة والجمال',
          desc: 'روتين العناية اليومية والمستحضرات اللطيفة ذات المكونات الطبيعية.',
        },
        {
          title: 'محتوى تعليمي (حتى بدون ظهور وجه)',
          desc: 'صوت، تصوير منتجات، إنفوجرافيك، أو شرح معرفي قيّم دون اشتراط الظهور الشخصي.',
        },
        {
          title: 'صنّاع ريلز ومحتوى قصير',
          desc: 'مقاطع قصيرة إبداعية على إنستغرام وتيك توك ويوتيوب شورتس بأسلوب جذاب.',
        },
        {
          title: 'ريادة أعمال وتطوير ذاتي',
          desc: 'صناع المحتوى المهني الباحثون عن نموذج دخل مستدام وموثوق بجانب عملهم.',
        },
      ],
      reassuranceLead: 'تُدرَس كل حالة بمرونة:',
      reassuranceBody:
        'في لقاء Google Meet التعريفي نراجع معك طبيعة حسابك ونوضّح لك المسار الأنسب قبل رفع الطلب للإدارة العليا.',
      cta: 'احجز لقاءك التعريفي',
    },
    transformation: {
      sectionLabel: 'نقطة التحول والمنتجات اليومية',
      titlePrefix: 'من أجر الإعلان العابر إلى',
      titleHighlight: 'نموٍ مستدام ومتراكم',
      lead: 'الفارق الجوهري لا يكمن في عدد المشاهدات فقط، بل في بناء نموذج استهلاكي طبيعي يعيد جمهورك إليه شهراً بعد شهر.',
      chartTitle: 'منحنى القيمة عبر الزمن',
      chartSubtitle: 'مقارنة بصرية بين الإعلان التقليدي ونموذج الشراكة التراكمي',
      chartAria: 'مخطط مقارنة النمو المستدام مقابل الإعلان العابر',
      topBadge: '«نمو مستدام ومتراكم ↑»',
      bottomBadge: '«منشور واحد ثم يتوقف الدخل»',
      timeline: 'الشهر الأول ← الشهر الثالث ← الشهر السادس ← السنة الأولى',
      reishiBadge: 'قلب منظومة DXN',
      reishiTitlePrefix: 'الفطر الريشي الأحمر —',
      reishiTitleHighlight: 'أساس الهوية الصحية',
      reishiDesc:
        'تتميّز DXN بكونها منظومة متكاملة لإنتاج وتصنيع الفطر الريشي الأحمر (الجانوديرما) من المزرعة إلى المستهلك، مع دمجه في منتجات استهلاكية يومية يسهل على المؤثر الحديث عنها بصدق وعفوية.',
      reishiFeatures: [
        { title: 'زراعة وتصنيع متكامل', sub: 'معايير جودة دولية معتمدة' },
        { title: 'دمج يومي ذكي', sub: 'قهوة، مشروبات، عناية، مكملات' },
        { title: 'قصة محتوى ثرية', sub: 'مادة تعليمية تجذب الجمهور' },
      ],
      productsTitle: 'نماذج من المنتجات اليومية في متجرك',
      productsSubtitle: 'اضغط على أي منتج لاستعراض أفكار ريلز وستوري جاهزة لصناع المحتوى',
      productsBadge: 'أفكار محتوى جاهزة',
      quickViewLabel: 'أفكار ريلز وستوري',
      reelIdeaLabel: 'فكرة ريل (Reel) جاهزة',
      storyIdeaLabel: 'فكرة ستوري (Story) جاهزة',
      closeModalAria: 'إغلاق النافذة',
      products: [
        {
          id: 'ganozhi-toothpaste',
          name: 'معجون أسنان جانوزي',
          subtitle: 'DXN Ganozhi Toothpaste',
          category: 'العناية اليومية بالفم',
          image: '/products/ganozhi-toothpaste.webp',
          summary:
            'معجون أسنان لطيف غني بمستخلص الفطر الريشي (الجانوديرما) والمنثول الطبيعي، خالٍ من الفلورايد والسكرين والملوّنات الصناعية للعناية اليومية بجميع أفراد العائلة.',
          highlights: [
            'خالٍ من الفلورايد والسكرين والملوّنات — يناسب الكبار والأطفال',
            'مستخلص الجانوديرما مع انتعاش النعناع الطبيعي لنظافة لطيفة ومنعشة',
            'منتج استهلاكي أساسي في كل منزل يضمن إعادة طلب شهرية متكررة',
          ],
          reelIdea:
            'ريل «3 تفاصيل صغيرة غيّرت روتيني الصباحي» يبدأ بلقطة سريعة لفرشاة الأسنان ومعجون جانوزي مع توضيح لماذا فضّلت خياراً طبيعياً خالياً من الفلورايد والسكرين لروتينك اليومي.',
          storyIdea:
            'سلسلة 3 ستوريات: استطلاع رأي (هل تقرأ مكوّنات معجون أسنانك؟) + لقطة قريبة لعبوة جانوزي وأبرز 3 مزايا + رابط متجرك الشخصي في الستوري الأخير.',
        },
        {
          id: 'lingzhi-black',
          name: 'قهوة لينجزي السوداء',
          subtitle: 'DXN Lingzhi Black Coffee',
          category: 'بدون سكر مضاف',
          image: '/products/lingzhi-black.webp',
          summary:
            'قهوة سوداء نقية مدعّمة بمستخلص الجانوديرما دون سكر مضاف، خيار مثالي لمحبي القهوة المركّزة وأنماط الحياة الرياضية.',
          highlights: [
            'بدون سكر مضاف — مثالية لمحتوى اللياقة والتغذية',
            'خفيفة وسريعة التحضير في المنزل أو المكتب أو السفر',
            'طلب مرتفع جداً بين جمهور الرياضة وريادة الأعمال',
          ],
          reelIdea:
            'ريل «قهوة قبل التمرين أو جلسة العمل العميق» بلقطات سينمائية للصبّ وتوضيح الفرق بين النشاط المتوازن والتوتر الزائد.',
          storyIdea:
            'ستوري من المكتب أو النادي الرياضي مع صندوق أسئلة حول روتين الكافيين الصحي وربطها بمتجرك الشخصي.',
        },
        {
          id: 'ganozhi-soap',
          name: 'صابون جانوزي الطبيعي',
          subtitle: 'DXN Ganozhi Soap',
          category: 'العناية بالبشرة',
          image: '/products/ganozhi-soap.webp',
          summary:
            'صابون لطيف غني بمستخلص الجانوديرما وزيت النخيل لتنظيف البشرة بنعومة والحفاظ على نضارتها اليومية.',
          highlights: [
            'مناسب لمحتوى العناية بالبشرة والروتين المسائي',
            'تركيبة لطيفة تناسب الاستخدام اليومي للأسرة',
            'عنصر بصري أنيق وسهل التصوير في المنزل',
          ],
          reelIdea:
            'ريل «روتيني المسائي البسيط للعناية بالبشرة في 3 خطوات» مع إبراز المكونات الطبيعية وبساطة الاستخدام.',
          storyIdea:
            'مراجعة سريعة بعد أسبوع من الاستخدام مع مشاركة أهم 3 ملاحظات صادقة وتوجيه المهتمين إلى رابط المتجر.',
        },
        {
          id: 'spirulina',
          name: 'سبيرولينا DXN',
          subtitle: 'DXN Spirulina',
          category: 'مكملات غذائية',
          image: '/products/spirulina.webp',
          summary:
            'طحالب خضراء مزرقة طبيعية تُعرف عالمياً بكونها غذاءً متكاملاً غنياً بالبروتين والفيتامينات والمعادن الأساسية.',
          highlights: [
            'منتج معروف عالمياً في مجتمع الصحة والتغذية',
            'مناسب لمحتوى التوعية الغذائية والطاقة اليومية',
            'يعزّز قيمة السلة الشرائية في متجرك الشخصي',
          ],
          reelIdea:
            'ريل تعليمي سريع «لماذا تُسمّى السبيرولينا بغذاء المستقبل؟» بأسلوب معلوماتي جذاب ومبسط في 30 ثانية.',
          storyIdea:
            'ستوري معلومة غذائية سريعة + كيفية دمجها في الروتين اليومي + رابط مباشر لصفحة المنتج في متجرك.',
        },
      ],
      comparisonTitlePrefix: 'لماذا يختار المؤثرون',
      comparisonTitleHighlight: 'نموذج SMIP',
      comparisonTitleSuffix: '؟',
      colAxis: 'وجه المقارنة',
      colTraditional: 'الإعلان التقليدي المؤقت',
      colSmip: 'برنامج دعم المؤثرين DXN (SMIP)',
      colTraditionalShort: 'الإعلان التقليدي',
      colSmipShort: 'برنامج DXN SMIP',
      comparisonRows: [
        {
          axis: 'طبيعة العائد المالي',
          traditional: 'أجر مقطوع لمرة واحدة ينتهي بانتهاء الحملة الإعلانية',
          smip: 'ربح بالتجزئة + عمولات متراكمة مع كل إعادة طلب وتوسّع',
        },
        {
          axis: 'علاقتك بجمهورك',
          traditional: 'تغيير مستمر للعلامات التجارية قد يُضعف ثقة المتابعين',
          smip: 'روتين يومي طبيعي ومنتجات استهلاكية تعزّز المصداقية',
        },
        {
          axis: 'الاستمرارية والحرية',
          traditional: 'مرتبط بمواعيد نشر صارمة وعقود ترويجية مؤقتة',
          smip: 'مشروع اختياري بالكامل بحرية كاملة ودون شروط جزائية',
        },
      ],
    },
    smip: {
      sectionLabel: 'مبادرة دعم المؤثرين من DXN (SMIP)',
      titlePrefix: 'شراكة واضحة المعالم:',
      titleHighlight: 'ما لك وما عليك',
      lead: 'منظومة رسمية صُمّمت خصيصاً لصناع المحتوى والمؤثرين لتمكينهم من بناء أصل تجاري حقيقي دون أعباء تشغيلية.',
      forYouBadge: 'ما لك',
      valuesBadge: 'ما عليك (القيم المطلوبة)',
      zeroInventoryTag: 'Zero Inventory',
      freeJoinTitle: 'انضمام مجاني بالكامل',
      freeJoinDesc:
        'لا توجد أي رسوم تسجيل ولا 0 عمليات شراء شخصية مطلوبة للانضمام. تبدأ برأس مال صفري تماماً.',
      freeJoinPill: '0$ رسوم تأسيس • 0 شراء إجباري',
      storefrontTitle: 'موقعك الشخصي الجاهز (Link in Bio)',
      storefrontDesc:
        'تحصل على متجرك ورابطك الشخصي ورمز QR الجاهز مجاناً فور القبول مع إمكانية اختيار حتى 12 منتجاً لإبرازها في واجهة متجرك. تتكيّف الأسعار والمخزون تلقائياً لكل متابع، وتتولى DXN الشحن والتوصيل والدفع بالكامل.',
      storefrontPills: [
        'حتى 12 منتجاً + رمز QR',
        '0 مخزون وشحن',
        'حرية تامة بلا شروط جزائية',
      ],
      supportTitle: 'دعم متكامل وتوجيه مباشر',
      supportPoints: [
        'لوحة تحكم فورية لتتبع الزيارات والنقرات ومعدلات التحويل والمبيعات والأرباح.',
        'فرص التأهل للرحلات الدولية التحفيزية والرتب القيادية حتى رتبة السفير الملكي (Crown Ambassador).',
        'تدريب وتوجيه مباشر خطوة بخطوة مع المدرب محمود الكسار.',
      ],
      valuesTitle: 'الصدق، الشفافية، والمسؤولية',
      values: [
        {
          title: 'الصدق في التجربة',
          desc: 'شارك ما تستخدمه وتؤمن به فعلاً.',
        },
        {
          title: 'الشفافية',
          desc: 'الإفصاح الواضح عن علاقتك بالبرنامج في منشوراتك.',
        },
        {
          title: 'المسؤولية',
          desc: 'الالتزام بدليل الممارسات المهنية المعتمد من DXN.',
        },
      ],
      marketsLabel: 'الأسواق المتاحة ومسارات القبول',
      pilotHeadline: 'البرنامج التجريبي الرسمي (SMIP) لنخبة المؤثرين (+50 ألف متابع)',
      eligibilityNote:
        'يُشترط للقبول الرسمي في برنامج المؤثرين امتلاك 50,000 متابع على الأقل على حساب واحد (التحقق خلال 24 ساعة). وإن كانت لديك عضوية DXN مسبقاً يُضاف البرنامج مباشرةً لحسابك الحالي بنفس رمز عضويتك.',
      comingSoonBadge: 'باقي الدول قريباً',
      markets: ['الإمارات', 'السعودية', 'الكويت', 'قطر', 'البحرين', 'عُمان', 'الأردن'],
      activeAccountsTitle: 'مسار خاص بإشراف المدرب محمود الكسار',
      activeAccountsDesc:
        'عدد متابعيك أقل من 50 ألفاً لكن تفاعلك قوي؟ يتوفر مسار خاص للانضمام والتدريبات والتأهيل العملي لأصحاب الحسابات المتفاعلة بإشراف مباشر من المدرب محمود الكسار (بغض النظر عن رابط المؤثرين).',
    },
    store: {
      sectionLabel: 'متجرك الإلكتروني الجاهز',
      titlePrefix: 'واجهة تجارية باسمك مدعومة بـ',
      titleHighlight: 'منظومة عالمية',
      lead: 'لا حاجة لبرمجة متجر أو التعاقد مع شركات شحن — تحصل على متجر إلكتروني جاهز ومربوط مباشرة ببنية DXN العالمية.',
      globalSkusLabel: 'صنفاً عالمياً',
      globalSkusSub: 'متنوعة بين المشروبات والعناية والغذاء',
      healthSkusLabel: 'صنفاً صحياً ومكملاً',
      healthSkusSub: 'منتجات صحية ومكملات غذائية معتمدة',
      investorNote: '* الأرقام وفق عرض شركة DXN للمستثمرين للربع الثاني من السنة المالية 2027 (ص\u00A08).',
      investorSourceLinkLabel: 'فتح ملف المصدر (PDF)',
      zoomBtn: 'تكبير المعاينة',
      zoomHint: 'اضغط لتكبير لقطة المتجر الحقيقية',
      storeImgAlt: 'نموذج حقيقي لمتجر المؤثر الإلكتروني في DXN',
      storeZoomAlt: 'معاينة مكبّرة لمتجر DXN',
      closeZoomAria: 'إغلاق التكبير',
      turkeyNote: 'لقطة من سوق تركيا؛ قد تختلف الأسعار والمنتجات المتاحة حسب الدولة والوقت.',
      previewLabel: 'جرّب كيف يظهر متجرك باسمك الشخصي',
      previewPlaceholder: 'اكتب اسمك أو اسم حسابك (@username)',
      previewBadge: 'معاينة تفاعلية',
      previewRibbonPrefix: 'متجر',
      previewRibbonSuffix: 'الرسمي — شريك DXN SMIP',
      previewRibbonSub: 'واجهة معتمدة حتى 12 منتجاً • 0 مخزون وشحن',
      previewDefaultSlug: 'your-personal-store',
      previewResetAria: 'إعادة ضبط الاسم',
      steps: [
        {
          num: '01',
          title: 'مشاركة الرابط',
          desc: 'تضع رابط متجرك الشخصي في البايو أو الستوري أو وصف الفيديو.',
        },
        {
          num: '02',
          title: 'زيارة المتجر',
          desc: 'يتصفّح متابعك منتجاتك المختارة بواجهة رسمية موثوقة باسمك.',
        },
        {
          num: '03',
          title: 'شراء أو تسجيل',
          desc: 'يُتم الطلب أو التسجيل مباشرة، وتتولى DXN التغليف والشحن بالكامل.',
        },
        {
          num: '04',
          title: 'استحقاق العمولات',
          desc: 'تُحتسب أرباحك وعمولاتك تلقائياً في لوحة التحكم الفورية الخاصة بك.',
        },
      ],
    },
    earnings: {
      sectionLabel: 'نموذج الأرباح',
      titlePrefix: 'مسارات متعددة.',
      titleHighlight: 'قيمة تتجاوز الإعلان.',
      leadStrong: 'مصدران للأرباح بشروط مختلفة',
      leadRest:
        '— نظام شفاف يفصل بين الربح المباشر من التجزئة وبين عمولات ومكافآت بناء الشبكة وفق الخطة المعتمدة.',
      leadParagraph:
        'أرباح متنامية مع نمو المبيعات وتوسّع نشاطك التجاري. يجمع البرنامج بين فرص الربح بالتجزئة وعمولات بناء شبكة العمل والحوافز وفق الخطة المعتمدة.',
      retailJewelSub: 'أرباح البيع بالتجزئة عبر الرابط الشخصي',
      retailJewelTitle: 'دون شرط 100 PV',
      retailJewelDesc:
        'لا يُشترط تحقيق 100 PV شهرياً للاستفادة من أرباح البيع بالتجزئة عبر الرابط الشخصي.',
      teamJewelSub: 'عمولات ومكافآت الخطة التسويقية الاعتيادية',
      teamJewelTitle: '100 PV شهرياً',
      teamJewelDesc:
        'يشترط تحقيق التأهيل الشخصي الشهري البالغ 100 PV وفق شروط الخطة التسويقية المعتمدة.',
      commissionSub: 'الخطة المالية الرسمية لشركة DXN',
      commissionUpTo: 'تصل إلى',
      commissionLabel: 'نسبة أرباح تصل إلى 71%',
      commissionDesc:
        'تصل نسبة الأرباح إلى 71% عند الوصول إلى رتبة السفير الملكي (Crown Ambassador) وفق الخطة المالية الرسمية لشركة DXN، وتعتمد النتائج الفعلية على الجهد الجماعي وحجم المبيعات.',
      twoStreamsBadge: 'مصدران للأرباح بشروط مختلفة',
      twoStreamsHeading: 'مصدران للأرباح بشروط مختلفة',
      streamCards: {
        retail: {
          label: 'أرباح البيع بالتجزئة عبر الرابط الشخصي',
          headline: 'دون شرط 100 PV',
          desc: 'لا يُشترط تحقيق 100 PV شهرياً للاستفادة من أرباح البيع بالتجزئة عبر الرابط الشخصي.',
        },
        plan: {
          label: 'عمولات ومكافآت الخطة التسويقية الاعتيادية',
          headline: '100 PV شهرياً',
          desc: 'يشترط تحقيق التأهيل الشخصي الشهري البالغ 100 PV وفق شروط الخطة التسويقية المعتمدة. وكونك مؤثراً، يمكنك تحقيق التأهيل الشهري من مشتريات جمهورك المؤهلة عبر رابطك الشخصي، دون اشتراط شراء شخصي.',
        },
      },
      pillars: [
        {
          badge: 'دون شرط 100 PV',
          title: 'الربح بالتجزئة',
          desc: 'ربح مباشر من فرق سعر العضوية وسعر البيع بالتجزئة؛ وتختلف نسبته بحسب المنتج والسوق وآلية البيع. لا يشترط الربح بالتجزئة عبر الرابط الشخصي تحقيق 100 PV شهرياً.',
        },
        {
          badge: 'تأهيل 100 PV شهرياً',
          title: 'عمولات شبكة العمل',
          desc: 'تأهّل للعمولات والمكافآت والترقيات وفق نشاط الشبكة والخطة التسويقية المعتمدة. يشترط استحقاق عمولات ومكافآت الخطة الاعتيادية تحقيق التأهيل الشخصي الشهري البالغ 100 PV.',
        },
        {
          badge: 'الرتب والرحلات • Crown Ambassador',
          title: 'المكافآت والحوافز',
          desc: 'يتمتع المؤثر بجميع الفرص والمزايا المتاحة لأعضاء DXN وفق شروط الخطة المعتمدة: بناء شبكة أعمال، والعمولات والمكافآت، والترقيات والرتب القيادية، والتأهل للرحلات الدولية التحفيزية، وإمكانية الوصول إلى رتبة السفير الملكي Crown Ambassador\u200F.',
        },
        {
          badge: 'قيمة مشتركة للجميع',
          title: 'المنفعة المتبادلة',
          desc: 'كل متابع ينضم بصفة عضو يستطيع الاستفادة من أسعار العضوية، وبناء نشاطه التجاري وتحقيق عمولاته الخاصة عند استيفاء شروط الاستحقاق. ومع توسّع شبكة العمل والمبيعات، تتنامى فرص المنفعة المشتركة للمؤثر وأعضاء فريقه.',
        },
      ],
      calcBadge: 'حاسبة تقديرية توضيحية لأرباح التجزئة (USD)',
      calcTitle: 'حرّك المؤشرات لتقدير أثر جمهورك',
      calcDescBeforePct: 'تقدير توضيحي لربح التجزئة (فرق سعر العضوية وسعر البيع بالتجزئة) بناءً على نسبة مشترين شهرية',
      calcDescBetween: 'بمتوسط هامش تقديري',
      calcDescAfterProfit: 'للطلب الواحد على المنتج المختار.',
      calcProductLabel: 'اختر نموذج المنتج للمحاكاة:',
      calcProducts: [
        { id: 'coffee', name: 'قهوة لينجزي • $15', profitPerOrder: 3, profitLabel: 'هامش تقديري: $3 / طلب' },
        { id: 'spirulina', name: 'سبيرولينا • $10.4', profitPerOrder: 2.1, profitLabel: 'هامش تقديري: $2.1 / طلب' },
        { id: 'reishi', name: 'ريشي جانو • $57', profitPerOrder: 11.4, profitLabel: 'هامش تقديري: $11.4 / طلب' },
      ],
      buyerRateLabel: 'نسبة المشترين شهرياً من جمهورك',
      buyerRateUnit: 'من المتابعين',
      audienceLabel: 'حجم الجمهور المتابع',
      followersUnit: 'متابع',
      sliderAria: 'حجم الجمهور المتابع',
      monthlyEstimateLabel: 'تقدير ربح التجزئة الشهري',
      monthlyBuyersLabel: 'الطلبات الشهرية التقديرية',
      annualEstimateLabel: 'التقدير السنوي بالتجزئة',
      calcTeamBonusNote:
        'تُضاف فوق هذا التقدير عمولات وعلاوات الخطة المالية (تصل إلى 71% عند الوصول إلى رتبة السفير الملكي Crown Ambassador) عند استيفاء التأهيل الشهري (100 PV) وفق الخطة المالية المعتمدة.',
      disclaimerStrong: 'تنويه رسمي:',
      disclaimerBody:
        'هذه الأرقام تقديرية وتوضيحية للربح بالتجزئة فقط ولا تُعد ضماناً لدخل ثابت. تختلف نسب التجزئة والنتائج الفعلية بحسب المنتج والسوق وآلية البيع وتفاعل الجمهور والالتزام بشروط الخطة التسويقية المعتمدة من شركة DXN.',
    },
    roadmap: {
      sectionLabel: 'خارطة أول 90 يوماً',
      titlePrefix: 'خطة عملية واضحة لأول',
      titleHighlight: '30 / 60 / 90 يوماً',
      phases: [
        {
          days: 'اليوم 1 — 30',
          tag: 'التأسيس والانطلاقة',
          title: 'تجهيز المتجر والهوية',
          points: [
            'تفعيل متجرك المجاني وترتيب واجهتك بالمنتجات الأنسب لهويتك.',
            'بناء خطة إطلاق أولية بإشراف وتوجيه مباشر من المدرب محمود الكسار.',
          ],
        },
        {
          days: 'اليوم 31 — 60',
          tag: 'الدمج والمحتوى',
          title: 'حضور عفوي ومتابعة فورية',
          points: [
            'دمج المنتجات بسلاسة في الريلز والستوريات اليومية دون تصنّع إعلاني.',
            'قراءة تفاعل جمهورك ومبيعاتك لحظياً لتحسين الأفكار والرسائل.',
          ],
        },
        {
          days: 'اليوم 61 — 90',
          tag: 'التوسع والاستدامة',
          title: 'بناء الأصل التراكمي',
          points: [
            'تراكم العائد من إعادة الطلب الطبيعية للمنتجات الاستهلاكية اليومية.',
            'توسيع شبكتك والترقّي نحو الرتب القيادية والرحلات الدولية المعتمدة.',
          ],
        },
      ],
      aboutBadge: 'عن شركة DXN العالمية',
      aboutMotto: 'عالم واحد، سوق واحدة • One World One Market',
      aboutHeadlinePrefix: '«خبرة عالمية ورؤية تصنع',
      aboutHeadlineHighlight: 'فرصًا للمستقبل.»',
      aboutP1BeforeDxn: 'تأسست شركة',
      aboutP1Between: 'عام',
      aboutP1AfterYear: 'لتصبح واحدة من أبرز الشركات العالمية المتكاملة في زراعة وتصنيع وتسويق منتجات',
      aboutP1Reishi: 'الفطر الريشي الأحمر (الجانوديرما)',
      aboutP1Rest: 'والمنتجات الاستهلاكية الطبيعية اليومية وفق أعلى معايير الجودة الدولية.',
      aboutP2BeforePhil: 'انطلاقاً من فلسفة',
      aboutP2Phil: '«الثراء الشامل»',
      aboutP2Between: 'التي تجمع بين جودة الحياة الصحية والاستقلال المالي والرضا الشخصي، أطلقت الشركة',
      aboutP2Program: 'برنامج دعم المؤثرين من DXN (SMIP)',
      aboutP2Rest: 'لتمكين صناع المحتوى من بناء مشروعهم الرقمي الخاص عبر بنية عالمية موثوقة ومتجر إلكتروني جاهز.',
      isoCerts: [
        { code: 'ISO 9001', label: 'إدارة الجودة' },
        { code: 'ISO 14001', label: 'الإدارة البيئية' },
        { code: 'ISO 22716', label: 'ممارسات التصنيع الجيد' },
      ],
      certificatesBtn: 'ملف الشهادات الرسمية',
      awardsBtn: 'سجل الجوائز العالمية (DXN)',
      counters: {
        countriesLabel: 'دولة حول العالم',
        membersLabel: 'أكثر من 23 مليون عضو',
        globalSkusLabel: 'صنفاً عالمياً',
        healthSkusLabel: 'صنفاً صحياً ومكملاً',
      },
    },
    faqApply: {
      faqSectionLabel: 'الأسئلة الشائعة الرسمية',
      faqTitlePrefix: 'كل ما تحتاج معرفته',
      faqTitleHighlight: 'بشفافية كاملة',
      faqs: [
        {
          q: 'هل الانضمام مجاني؟',
          a: 'نعم، العضوية والمتجر الإلكتروني مجانيان وفق آلية البرنامج. ويخضع تقديم الطلب لمراجعة الحسابات والموافقة عليها.',
        },
        {
          q: 'هل تشترط الأرباح تحقيق 100 PV شهريًا؟',
          a: 'لا يشترط الربح من البيع بالتجزئة عبر الرابط الشخصي تحقيق 100 PV شهريًا. أما عمولات ومكافآت الخطة التسويقية الاعتيادية فتشترط تحقيق التأهيل الشخصي الشهري البالغ 100 PV وفق شروط الخطة المعتمدة. وكونك مؤثرًا، يمكنك تحقيق التأهيل الشهري من مشتريات جمهورك المؤهلة عبر رابطك الشخصي، دون اشتراط شراء شخصي.',
        },
        {
          q: 'هل ألتزم بالإعلان أو الاستمرار؟',
          a: 'المشروع اختياري بالكامل؛ تبدأ بإرادتك وتستمر إذا ناسبك، ويمكنك التوقف دون إلزام بالنشر أو الاستمرار، ودون غرامات أو شروط جزائية عند التوقف عن ممارسة النشاط. تبقى عمولات ومكافآت الخطة التسويقية الاعتيادية خاضعة لشروط التأهيل المعتمدة.',
        },
        {
          q: 'هل يمكنني التسويق في جميع الدول؟',
          a: 'المتجر مرتبط حاليًا بسوق التسجيل وتوفر المنتجات وخيارات التوصيل فيه. التوسع عبر الحدود جزء من خطط التطوير.',
        },
        {
          q: 'هل أستطيع اختيار المنتجات؟',
          a: 'نعم، يمكن اختيار ما يصل إلى 12 منتجًا لإبرازها في واجهة المتجر واختيار ما يلائم محتواك وجمهورك.',
        },
        {
          q: 'كيف سيتم توزيع الأعضاء باستخدام الذكاء الاصطناعي؟',
          a: 'تعمل شركة DXN حاليًا على إطلاق نظام توزيع الأعضاء باستخدام الذكاء الاصطناعي. سيتم الإعلان عن آلية عمله وتفاصيله فور إطلاقه رسميًا. هذه الميزة قيد التطوير حاليًا ولا يوجد موعد إطلاق محدد.',
        },
        {
          q: 'هل يمكن للمؤثر التأهل للرحلات الدولية والوصول إلى رتبة السفير الملكي؟',
          a: 'نعم. يتمتع المؤثر بجميع الفرص والمزايا المتاحة لأعضاء DXN وفق شروط الخطة المالية المعتمدة، بما في ذلك بناء شبكة أعمال، والترقيات والرتب القيادية، والرحلات الدولية التحفيزية؛ وتصل نسبة الأرباح إلى 71% عند الوصول إلى رتبة السفير الملكي (Crown Ambassador) وفق الخطة المالية المعتمدة.',
        },
        {
          q: 'هل يمكن للمؤثر الحصول على عينات مجانية من المنتجات؟',
          a: 'يمكن دراسة الطلبات لكل حالة على حدة. بالنسبة للمؤثرين ذوي الانتشار الواسع والتفاعل المرتفع الذين يخططون لزيارة مكاتب الشركة، يمكن التنسيق مسبقًا مع الإدارة للحصول على الموافقة اللازمة لتقديم عينات مناسبة.',
        },
        {
          q: 'كيف أحصل على التفاصيل المالية؟',
          a: 'بعد القبول المبدئي يتم إرسال تفاصيل الخطة، ونسب الأرباح والعمولات، وشروط الرتب والمكافآت والرحلات المعتمدة قبل بدء النشاط.',
        },
        {
          q: 'هل تقديم طلب اللقاء يعني أنني انضممت إلى البرنامج؟',
          a: 'لا. تقديم الطلب يعني رغبتك في لقاء تعريفي وشرح التفاصيل مع فريق المتابعة فقط. يمكنك اتخاذ قرار الانضمام لاحقًا بعد الاطلاع على التفاصيل.',
        },
      ],
      admissionBadge: 'آلية اللقاء التعريفي والقبول الرسمي',
      admissionTitlePrefix: 'ثلاث خطوات واضحة من',
      admissionTitleHighlight: 'لقاء Google Meet حتى القبول الرسمي',
      admissionSteps: [
        {
          num: '01',
          title: 'حجز موعد في Google Meet',
          desc: 'لقاء تعريفي كامل ومتكامل وشرح تفصيلي لكل ما يخص البرنامج والعمولات والمتجر.',
        },
        {
          num: '02',
          title: 'تقديم الطلب للإدارة العليا',
          desc: 'رفع ملفك وحسابك رسمياً إلى الإدارة العليا لمراجعة الحساب والمحتوى وتقييم ملاءمته.',
        },
        {
          num: '03',
          title: 'القبول في برنامج المؤثرين',
          desc: 'عند مناسبة الحساب لمعايير البرنامج يتم القبول الرسمي وتفعيل متجرك الشخصي للانطلاق.',
        },
      ],
      gatewayBadge: 'إشراف وتوجيه مباشر',
      ownerRole: 'ريادة الأعمال وتوجيه المؤثرين • DXN SMIP',
      dxnPartnerBadge: 'شريك برنامج SMIP',
      ownerBio:
        '«أرافقك خطوة بخطوة لتحويل تأثيرك الرقمي إلى مشروع حقيقي ومستدام. قرارك في الوقت الذي يناسبك.. ابدأ رحلتك اليوم بخطوة بسيطة.»',
      ownerBullets: [
        'جلسة توجيه أولية لتحديد المسار الأنسب لحسابك.',
        'مرافقة عملية في أول 90 يوماً لتحقيق نتائج ملموسة.',
        'تواصل مباشر وسريع عبر واتساب والبريد الإلكتروني دون وسطاء.',
      ],
      dxnRegisterTitle: 'سجّل عضويتك الآن فوراً في DXN',
      dxnRegisterSub: 'رابط التسجيل الرسمي المباشر تحت إشراف المدرب محمود الكسار',
      sponsorCodeLabel: 'رمز الراعي الرسمي (Sponsor Code)',
      copySponsorBtn: 'نسخ الرمز',
      copiedSponsorBtn: 'تم النسخ',
      directWhatsappBtn: 'تواصل مباشر عبر واتساب',
      directMessageBtn: 'واتساب / هاتف',
      directEmailBtn: 'البريد الإلكتروني',
      directMessageText: 'السلام عليكم المدرب محمود الكسار، أود الاستفسار عن برنامج دعم المؤثرين DXN (SMIP).',
      directEmailSubject: 'استفسار حول برنامج دعم المؤثرين من DXN (SMIP)',
      shareBtn: 'شارك الفرصة مع صديق مؤثر',
      copiedBtn: 'تم نسخ رابط الصفحة',
      shareTitle: 'المدرب محمود الكسار | برنامج دعم المؤثرين من DXN (SMIP)',
      shareText: 'حوّل تأثيرك الرقمي إلى أصل تجاري عالمي مستدام بصفر تكلفة تأسيس مع المدرب محمود الكسار.',
      contactChannelLabel: 'اختر طريقة إرسال الطلب *',
      channelPhoneLabel: 'عبر الهاتف',
      channelPhoneSub: '+90 535 016 7355',
      channelEmailLabel: 'عبر الإيميل',
      channelEmailSub: 'mk@mkdxn1.com',
      previewTitle: 'معاينة حيّة لرسالة الواتساب',
      previewBadge: 'تتحدّث تلقائياً',
      previewToggleShow: 'معاينة رسالة الواتساب قبل الإرسال',
      previewToggleShowEmail: 'معاينة رسالة البريد الإلكتروني قبل الإرسال',
      previewToggleHide: 'إخفاء معاينة الرسالة',
      previewReadyPrefix: 'جاهزة للإرسال عبر واتساب إلى المدرب محمود الكسار',
      previewReadyEmailPrefix: 'جاهزة للإرسال إلى mk@mkdxn1.com',
      formBadge: 'Google Meet • لقاء مرئي مباشر',
      formTitlePrefix: 'احجز لقاءك عبر',
      formTitleHighlight: 'Google Meet',
      formTitleSuffix: 'أو قدّم طلبك',
      formTitle: 'احجز لقاءك عبر Google Meet أو قدّم طلبك',
      formSubtitle:
        'عبّئ بياناتك واختر الفترة المناسبة للقاء ثم حدّد طريقة الإرسال المفضلة (واتساب أو إيميل) بضغطة زر واحدة.',
      formDisclaimer:
        '* تقديم الطلب هو لحجز لقاء تعريفي وشرح التفاصيل المالية المعتمدة فقط، ولا يُعدّ تسجيلاً ملزماً في العضوية (يُشترط بلوغ السن القانونية).',
      fullNameLabel: 'الاسم الكامل *',
      fullNamePlaceholder: 'اكتب اسمك الكامل',
      applicantEmailLabel: 'بريدك الإلكتروني لاستلام رابط Google Meet *',
      applicantEmailHint: 'سيصلك تأكيد فوري بالطلب ثم دعوة الاجتماع مباشرة على بريدك الإلكتروني.',
      applicantEmailPlaceholder: 'name@example.com',
      countryLabel: 'الدولة *',
      countries: [
        'الإمارات العربية المتحدة',
        'المملكة العربية السعودية',
        'الكويت',
        'قطر',
        'البحرين',
        'سلطنة عُمان',
        'الأردن',
        'تركيا',
        'دولة أخرى',
      ],
      accountUrlLabel: 'رابط الحساب الرئيسي (Instagram / TikTok / YouTube / Facebook / Snapchat) *',
      nicheLabel: 'مجال المحتوى *',
      niches: [
        'لايف ستايل ويوميات',
        'صحة وتغذية',
        'رياضة ولياقة',
        'عناية بالبشرة والجمال',
        'تعليم وتوعية',
        'ريادة أعمال ومحتوى مهني',
        'أخرى',
      ],
      followersLabel: 'عدد المتابعين التقريبي *',
      followerTiers: ['أقل من 10K', '10K - 50K', '50K - 150K', '+150K'],
      meetSectionTitle: 'الفترة المفضلة للقاء',
      meetDayLabel: 'اليوم المفضّل',
      meetDays: ['غداً', 'بعد غد', 'خلال هذا الأسبوع', 'أي يوم مناسب'],
      meetTimeLabel: 'الفترة المفضلة للقاء',
      meetTimes: ['صباحاً (10ص - 1م)', 'عصراً (2م - 6م)', 'مساءً (7م - 10م)'],
      customTimePill: 'وقت مخصّص',
      customTimeHeading: 'اختر اليوم أو الساعة المناسبة لك (اختياري)',
      customDateLabel: 'التاريخ المفضّل (اختياري)',
      customHourLabel: 'الساعة المفضّلة (اختياري)',
      customTimezonePrefix: 'بتوقيت جهازك',
      customTimeFallback: 'وقت مخصّص (سيتم التنسيق عليه)',
      customFlexibleHour: 'أي ساعة مناسبة في هذا اليوم',
      submitBtn: 'إرسال الطلب الآن',
      submitEmailBtn: 'إرسال الطلب الآن',
      submittingEmailBtn: 'جاري إرسال طلبك مباشرة...',
      emailSubjectBooking: 'طلب حجز لقاء تعريفي Google Meet — برنامج المؤثرين DXN (SMIP)',
      submittedNotice:
        'تم تجهيز رسالة حجز لقاء Google Meet وفتح واتساب بنجاح! سيتواصل معك المدرب محمود الكسار لتأكيد الموعد وإرسال الرابط.',
      submittedEmailNotice:
        'تم استلام طلبك وإرساله بنجاح مباشرة إلى بريد المدرب محمود الكسار (mk@mkdxn1.com)! سيتم الرد على بريدك الإلكتروني لتأكيد موعد Google Meet.',
      emailErrorNotice:
        'حدث خطأ مؤقت أثناء الإرسال المباشر. يرجى المحاولة مرة أخرى أو اختيار التواصل عبر واتساب.',
      emailNotConfiguredNotice:
        'جاري استكمال ربط مفتاح الإرسال المباشر على السيرفر — يمكنك مؤقتاً الإرسال عبر واتساب أو النقر على mk@mkdxn1.com.',
      whatsappGreetingPrefix: 'السلام عليكم المدرب محمود الكسار،',
      whatsappBodyIntro:
        'أرغب بحجز موعد عبر Google Meet للقاء تعريفي كامل وشرح تفصيلي لبرنامج دعم المؤثرين من DXN (SMIP)، تمهيداً لرفع الطلب إلى الإدارة العليا لمراجعة الحساب:',
      whatsappFieldName: 'الاسم الكامل',
      whatsappDefaultName: 'اسمك الكامل',
      whatsappFieldCountry: 'الدولة',
      whatsappFieldAccount: 'رابط الحساب الرئيسي',
      whatsappFieldNiche: 'مجال المحتوى',
      whatsappFieldFollowers: 'عدد المتابعين التقريبي',
      whatsappFieldMeet: 'موعد Google Meet المفضّل',
      whatsappClosing: 'بانتظار تأكيد الموعد وإرسال رابط Google Meet.',
      footerTagline: 'بوابة تعريفية وتوجيهية مستقلة لبرنامج دعم المؤثرين من DXN (SMIP)',
      footerRights: 'جميع الحقوق محفوظة.',
    },
    floating: {
      whatsappAria: 'تواصل عبر واتساب مع المدرب محمود الكسار',
      whatsappLabel: 'تواصل مباشر',
      whatsappDefaultMsg:
        'السلام عليكم المدرب محمود الكسار، أرغب بالاستفسار عن برنامج دعم المؤثرين من DXN (SMIP).',
      scrollTopAria: 'العودة إلى الأعلى',
      dxnLogoAlt: 'شعار شركة DXN الرسمي',
      mobileBookBtn: 'احجز لقاء Google Meet',
      briefTriggerBtn: 'ملخص البرنامج في 30 ثانية (PDF)',
      briefTriggerShort: 'ملخص 30ث',
      chaptersAria: 'فصول الصفحة',
      chapters: [
        { id: 'transformation', num: '01', label: 'التحول والمنتجات' },
        { id: 'smip-program', num: '02', label: 'مبادرة SMIP' },
        { id: 'store-showcase', num: '03', label: 'متجرك الإلكتروني' },
        { id: 'earnings', num: '04', label: 'نموذج الأرباح' },
        { id: 'roadmap', num: '05', label: 'خارطة 90 يوماً وDXN' },
        { id: 'faq', num: '06', label: 'الأسئلة الشائعة' },
        { id: 'apply-gateway', num: '07', label: 'احجز لقاءك' },
      ],
    },
    executiveBrief: {
      badge: 'ملخص تنفيذي سريع • 30 ثانية',
      title: 'برنامج دعم المؤثرين من DXN (SMIP)',
      subtitle: 'بإشراف وتوجيه مباشر من المدرب محمود الكسار — خلاصة الأرقام والشروط وخطوات الانطلاق في صفحة واحدة.',
      closeAria: 'إغلاق الملخص التنفيذي',
      metrics: [
        { value: '0$', label: 'رسوم التأسيس', sub: 'وصفر شراء إجباري' },
        { value: '71%', label: 'أرباح تصل إلى 71%', sub: 'عند السفير الملكي Crown Ambassador' },
        { value: '0 PV', label: 'شرط أرباح التجزئة', sub: 'دون شرط 100 PV شهرياً' },
        { value: '+180 / +23M', label: 'دولة وعضو عالمياً', sub: 'منذ تأسيس 1993' },
      ],
      tracksHeading: 'شروط القبول ومسارات الانضمام',
      track1Title: '1) برنامج المؤثرين الرسمي (SMIP): +50,000 متابع على حساب واحد',
      track1Desc:
        'يُشترط للقبول الرسمي والحصول على رابط ومتجر المؤثرين ورمز QR المخصّص امتلاك 50,000 متابع على الأقل على حساب واحد (التحقق خلال 24 ساعة بعد رفع الطلب وموافقة الإدارة).',
      track2Title: '2) مسار التدريب والتأهيل الخاص (أقل من 50,000 متابع)',
      track2Desc:
        'لصنّاع المحتوى ذوي التفاعل القوي أقل من 50 ألف متابع، تتوفر تدريبات ومرافقة عملية مباشرة مع المدرب محمود الكسار لتأسيس المشروع بغض النظر عن رابط المؤثرين.',
      guaranteesHeading: 'أبرز الضمانات والمزايا',
      guarantees: [
        'متجر شخصي جاهز (Link in Bio) حتى 12 منتجاً مختاراً دون مخزون أو شحن.',
        'لوحة تحكم فورية لمتابعة النقرات والطلبات والعمولات، وحرية تامة بلا شروط جزائية.',
        'الربح بالتجزئة لا يشترط 100 PV؛ وعمولات الخطة التسويقية تخضع لتأهيل 100 PV الشهري.',
        'فرص الرحلات الدولية والترقيات القيادية حتى رتبة السفير الملكي (Crown Ambassador).',
      ],
      marketsHeading: 'الأسواق المفعّلة حالياً',
      marketsLine: 'الإمارات • السعودية • الكويت • قطر • البحرين • عُمان • الأردن (وباقي الدول قريباً).',
      stepsHeading: 'خطوات البدء الثلاث',
      steps: [
        { num: '01', title: 'حجز لقاء تعريفي عبر Google Meet' },
        { num: '02', title: 'رفع الطلب لمراجعة الإدارة العليا' },
        { num: '03', title: 'القبول الرسمي وتفعيل متجرك' },
      ],
      contactHeading: 'التواصل المباشر والتسجيل الرسمي',
      registerLinkLabel: 'رابط التسجيل المباشر في DXN',
      printPdfBtn: 'حفظ كملف PDF / طباعة',
      copySummaryBtn: 'نسخ الملخص للمشاركة',
      copiedSummaryBtn: 'تم نسخ الملخص',
      bookNowBtn: 'احجز لقاء Google Meet الآن',
      disclaimer:
        '* الأرقام والنسب التوضيحية لأغراض التعريف فقط ولا تُعد ضماناً لدخل محدد؛ تُرسل التفاصيل المالية الرسمية بعد القبول المبدئي.',
    },
  },

  en: {
    meta: {
      pageTitle: 'Coach Mahmud Alkassar | DXN Social Media Influencer Program (SMIP)',
      ownerName: 'Coach Mahmud Alkassar',
      ownerSubtitle: 'ENTREPRENEURSHIP • DXN SMIP',
      programName: 'DXN Social Media Influencer Program (SMIP)',
      brandTagline: 'ENTREPRENEURSHIP',
    },
    intro: {
      finalSubtitle: 'Creator & Influencer Gateway • DXN SMIP',
      skip: 'Skip Intro',
    },
    nav: {
      ariaLabel: 'Primary Navigation',
      links: [
        { href: '#transformation', label: 'Shift & Products' },
        { href: '#smip-program', label: 'Program' },
        { href: '#store-showcase', label: 'Storefront' },
        { href: '#earnings', label: 'Earnings' },
        { href: '#roadmap', label: '90-Day & DXN' },
        { href: '#faq', label: 'FAQ' },
      ],
      fontPresets: [
        { id: 'tech', label: 'Modern Sans' },
        { id: 'editorial', label: 'Editorial Serif' },
        { id: 'royal', label: 'Royal Display' },
      ],
      fontButtonTitle: 'Switch typography style',
      langSwitchLabel: 'عربي',
      langSwitchAria: 'التبديل إلى اللغة العربية',
      dayModeLabel: 'Light',
      nightModeLabel: 'Dark',
      switchToLightAria: 'Switch to Warm Ivory Day Mode',
      switchToDarkAria: 'Switch to Royal Emerald Night Mode',
    },
    hero: {
      canvasAria: 'Interactive cinematic showcase of DXN products',
      badge: 'DXN Social Media Influencer Program (SMIP)',
      headlinePrefix: 'Turn Your Digital Influence Into a',
      headlineHighlight: 'Global Business Asset',
      subheadlineBeforeOwner: 'Guided by',
      subheadlineAfterOwner:
        '— launch your ready-made personal storefront backed by DXN across 180+ countries with zero capital, inventory, or shipping.',
      ctaPrimary: 'Book Your Briefing',
      ctaSecondary: 'Estimate Your Earnings',
      stats: {
        zeroLabel: 'Mandatory Purchase or Fees',
        commissionLabel: 'Profits Up to 71% at Crown Ambassador',
        minutesValue: '3 Mins',
        minutesLabel: 'To Apply • 24h Verification',
      },
      scrollHint: 'Scroll Down to Explore the Full Site',
      keepScrollingHint: 'Keep Scrolling Down for Full Website Content',
      jumpToContent: 'Skip to Content',
      stages: [
        {
          id: 'influence',
          indexLabel: '01 / 04',
          word: 'Influence',
          subtitle: 'Audience trust is a real asset',
          description:
            'Instead of spending your credibility on one-off sponsored posts that fade in hours, convert your relationship with your audience into lasting equity under your own name.',
          start: 0.14,
          end: 0.275,
        },
        {
          id: 'routine',
          indexLabel: '02 / 04',
          word: 'Routine',
          subtitle: 'Natural daily-use consumables',
          description:
            'Healthy coffee, daily personal care, and Red Reishi natural supplements that blend effortlessly into your lifestyle content without forced sales pitches.',
          start: 0.275,
          end: 0.565,
        },
        {
          id: 'sustainability',
          indexLabel: '03 / 04',
          word: 'Longevity',
          subtitle: 'Compounding income that grows with you',
          description:
            'A recurring commission model fueled by natural daily reorders and network expansion, giving you professional stability far beyond one-time ad payouts.',
          start: 0.565,
          end: 0.715,
        },
        {
          id: 'global',
          indexLabel: '04 / 04',
          word: 'Global',
          subtitle: 'Infrastructure across 180+ countries',
          description:
            'International logistics, fulfillment, and a turnkey storefront connecting your content to a global company established in 1993 — with zero operational overhead.',
          start: 0.715,
          end: 0.885,
        },
      ],
    },
    marquee: {
      ariaLabel: 'Key DXN global proof points and certifications',
      items: [
        'Established in 1993',
        '180+ Countries Worldwide',
        '23M+ Global Members',
        '743 Global Product SKUs',
        '192 Health & Supplement SKUs',
        'ISO 9001 • 14001 • 22716 Certified',
        '$0 Setup Fee & Zero Mandatory Purchase',
        'Direct Retail Profit — No 100 PV Required',
        'Profits Up to 71% at Crown Ambassador (Official Plan)',
        'One World One Market',
      ],
    },
    creatorFit: {
      badge: 'DXN Influencer Program • SMIP',
      titlePrefix: 'Who Is',
      titleHighlight: 'This Program For',
      titleSuffix: '?',
      lead: 'The DXN Social Media Influencer Program (SMIP) is designed for creators with at least 50,000 followers on one account (Instagram, TikTok, YouTube, Facebook, or Snapchat) who combine authenticity with real engagement.',
      profiles: [
        {
          title: 'Lifestyle & Daily Vlogs',
          desc: 'Sharing morning coffee rituals and everyday moments naturally and authentically.',
        },
        {
          title: 'Health, Nutrition & Fitness',
          desc: 'Wellness routines, mindful nutrition, workouts, and balanced daily energy.',
        },
        {
          title: 'Skincare & Beauty',
          desc: 'Evening care rituals and gentle products enriched with natural extracts.',
        },
        {
          title: 'Educational & Faceless Creators',
          desc: 'Voiceovers, product aesthetics, infographics, or value-driven explainers without needing to appear on camera.',
        },
        {
          title: 'Short-Form & Reels Creators',
          desc: 'Creative Reels, TikToks, and Shorts crafted with engaging storytelling.',
        },
        {
          title: 'Entrepreneurship & Growth',
          desc: 'Professional creators seeking a credible, recurring revenue pillar alongside their main career.',
        },
      ],
      reassuranceLead: 'Every profile is reviewed thoughtfully:',
      reassuranceBody:
        'During our Google Meet briefing, we review your account together and map the best path before submitting your profile to senior management.',
      cta: 'Book Your Briefing',
    },
    transformation: {
      sectionLabel: 'The Turning Point & Daily Products',
      titlePrefix: 'From One-Off Sponsorships to',
      titleHighlight: 'Sustainable Compounding Growth',
      lead: 'The real difference is not just views — it is aligning your influence with everyday consumables your audience naturally reorders month after month.',
      chartTitle: 'Value Trajectory Over Time',
      chartSubtitle: 'Visual comparison between traditional one-off ads and a compounding partner model',
      chartAria: 'Comparison chart of compounding growth versus one-off ad income',
      topBadge: '«Sustainable & Compounding Growth ↑»',
      bottomBadge: '«One Post, Then Income Stops»',
      timeline: 'Month 1 → Month 3 → Month 6 → Year 1',
      reishiBadge: 'Heart of the DXN Ecosystem',
      reishiTitlePrefix: 'Red Reishi Mushroom —',
      reishiTitleHighlight: 'The Foundation of Wellness',
      reishiDesc:
        'DXN operates an integrated farm-to-consumer ecosystem cultivating and manufacturing Red Reishi (Ganoderma Lucidum), infusing it into everyday essentials that creators can share effortlessly and authentically.',
      reishiFeatures: [
        { title: 'Integrated Cultivation', sub: 'Certified international quality' },
        { title: 'Smart Daily Infusion', sub: 'Coffee, drinks, skincare, supplements' },
        { title: 'Rich Storytelling', sub: 'Engaging educational content angle' },
      ],
      productsTitle: 'Featured Daily Products for Your Storefront',
      productsSubtitle: 'Tap any product to explore ready-to-film Reel & Story ideas for creators',
      productsBadge: 'Ready Creator Ideas',
      quickViewLabel: 'Reel & Story Ideas',
      reelIdeaLabel: 'Ready Reel Concept',
      storyIdeaLabel: 'Ready Story Sequence',
      closeModalAria: 'Close modal',
      products: [
        {
          id: 'ganozhi-toothpaste',
          name: 'Ganozhi Toothpaste',
          subtitle: 'DXN Ganozhi Toothpaste',
          category: 'Daily Oral Care',
          image: '/products/ganozhi-toothpaste.webp',
          summary:
            'Gentle daily toothpaste infused with high-quality Ganoderma extract and natural menthol — completely free from fluoride, saccharin, and artificial coloring.',
          highlights: [
            'Fluoride-free, saccharin-free, and gentle enough for the whole family',
            'Combines Ganoderma extract with crisp natural mint freshness',
            'An everyday household essential that drives steady monthly reorders',
          ],
          reelIdea:
            'Film a "3 Small Swaps That Upgraded My Morning Routine" Reel starting with a clean aesthetic shot of Ganozhi Toothpaste, sharing why you switched to a fluoride-free daily formula.',
          storyIdea:
            '3-slide Story: Poll ("Do you check your toothpaste ingredients?") → close-up highlighting 3 clean benefits → direct personal storefront link on slide 3.',
        },
        {
          id: 'lingzhi-black',
          name: 'Lingzhi Black Coffee',
          subtitle: 'DXN Lingzhi Black Coffee',
          category: 'No Added Sugar',
          image: '/products/lingzhi-black.webp',
          summary:
            'Pure black coffee infused with Ganoderma extract and zero added sugar — tailored for fitness enthusiasts and focused creators.',
          highlights: [
            'Zero added sugar — ideal for fitness & nutrition audiences',
            'Effortless preparation at home, work, or while traveling',
            'High demand among athletic and entrepreneurial followers',
          ],
          reelIdea:
            'Create a cinematic "Pre-Workout / Deep Work Coffee" Reel highlighting smooth focus without the usual crash.',
          storyIdea:
            'Gym or desk Story with a Q&A sticker about healthier caffeine habits, linking directly to your storefront.',
        },
        {
          id: 'ganozhi-soap',
          name: 'Ganozhi Natural Soap',
          subtitle: 'DXN Ganozhi Soap',
          category: 'Skincare',
          image: '/products/ganozhi-soap.webp',
          summary:
            'Gentle daily cleansing bar formulated with Ganoderma extract and palm oil to keep skin clean, soft, and refreshed.',
          highlights: [
            'Ideal for skincare and minimalist night-routine content',
            'Gentle formula suitable for everyday family use',
            'Clean aesthetic that films effortlessly at home',
          ],
          reelIdea:
            'Shoot a "Minimalist 3-Step Evening Skincare Routine" Reel spotlighting simple natural ingredients.',
          storyIdea:
            'Share an honest 7-day experience check-in with 3 concise takeaways and your personal product link.',
        },
        {
          id: 'spirulina',
          name: 'DXN Spirulina',
          subtitle: 'DXN Spirulina',
          category: 'Supplements',
          image: '/products/spirulina.webp',
          summary:
            'Natural blue-green microalgae celebrated globally as a nutrient-dense whole food rich in plant protein, vitamins, and minerals.',
          highlights: [
            'Globally recognized superfood in wellness communities',
            'Strong educational angle for nutrition & daily vitality',
            'Elevates average order value in your personal storefront',
          ],
          reelIdea:
            'Film a punchy 30-second educational Reel: "Why Spirulina Is Called the Food of the Future" with clean visuals.',
          storyIdea:
            'Quick nutrition fact card → how you pair it in your daily routine → direct link to the product in your store.',
        },
      ],
      comparisonTitlePrefix: 'Why Creators Choose the',
      comparisonTitleHighlight: 'SMIP Model',
      comparisonTitleSuffix: '?',
      colAxis: 'Comparison',
      colTraditional: 'Traditional One-Off Ads',
      colSmip: 'DXN Influencer Program (SMIP)',
      colTraditionalShort: 'Traditional Ads',
      colSmipShort: 'DXN SMIP Program',
      comparisonRows: [
        {
          axis: 'Revenue Nature',
          traditional: 'One-time flat fee that stops the moment the campaign ends',
          smip: 'Direct retail margin + recurring commissions from reorders & growth',
        },
        {
          axis: 'Audience Trust',
          traditional: 'Constantly switching sponsor brands can erode follower credibility',
          smip: 'Natural daily consumables that reinforce genuine trust',
        },
        {
          axis: 'Freedom & Flexibility',
          traditional: 'Rigid posting deadlines and restrictive sponsor obligations',
          smip: '100% optional with full freedom and zero cancellation penalties',
        },
      ],
    },
    smip: {
      sectionLabel: 'DXN Social Media Influencer Program (SMIP)',
      titlePrefix: 'Transparent Partnership:',
      titleHighlight: 'What You Get & What Matters',
      lead: 'An official framework engineered for content creators to build a genuine digital business asset without operational headaches.',
      forYouBadge: 'For You',
      valuesBadge: 'Your Commitment (Core Values)',
      zeroInventoryTag: 'Zero Inventory',
      freeJoinTitle: '100% Free to Join',
      freeJoinDesc:
        'No registration fees and 0 mandatory personal purchases required to join. You launch with zero upfront capital.',
      freeJoinPill: '$0 Setup Fees • 0 Mandatory Purchase',
      storefrontTitle: 'Your Ready Personal Storefront (Link in Bio)',
      storefrontDesc:
        'Receive your branded storefront link and ready QR code free upon approval, with up to 12 curated products. Prices and stock adapt automatically for every follower while DXN handles fulfillment, shipping, and payouts.',
      storefrontPills: [
        'Up to 12 Products + QR Code',
        '0 Inventory & Shipping',
        'Full Freedom, Zero Penalties',
      ],
      supportTitle: 'Full Support & Direct Mentorship',
      supportPoints: [
        'Real-time dashboard tracking visits, clicks, conversion rates, sales, and earnings.',
        'Qualification pathways for international incentive trips and leadership ranks up to Crown Ambassador.',
        'Step-by-step direct training and personal guidance with Coach Mahmud Alkassar.',
      ],
      valuesTitle: 'Honesty, Transparency & Responsibility',
      values: [
        {
          title: 'Authentic Experience',
          desc: 'Share products you genuinely use and believe in.',
        },
        {
          title: 'Transparency',
          desc: 'Clearly disclose your program relationship across your posts.',
        },
        {
          title: 'Responsibility',
          desc: 'Uphold DXN’s official professional code of ethics and standards.',
        },
      ],
      marketsLabel: 'Active Markets & Admission Pathways',
      pilotHeadline: 'Official SMIP Program for Elite Creators (50K+ Followers)',
      eligibilityNote:
        'Official admission requires at least 50,000 followers on one account (manual verification within 24 hours). Already a DXN member? The Influencer Program is added directly to your existing account under your same member code.',
      comingSoonBadge: 'More Countries Soon',
      markets: ['UAE', 'Saudi Arabia', 'Kuwait', 'Qatar', 'Bahrain', 'Oman', 'Jordan'],
      activeAccountsTitle: 'Dedicated Track Mentored by Coach Mahmud Alkassar',
      activeAccountsDesc:
        'Under 50K followers but strong authentic engagement? A specialized onboarding and hands-on training pathway is available under direct mentorship from Coach Mahmud Alkassar (independent of the SMIP storefront link).',
    },
    store: {
      sectionLabel: 'Your Turnkey E-Store',
      titlePrefix: 'A Branded Storefront Backed by',
      titleHighlight: 'Global Infrastructure',
      lead: 'No coding, payment gateway setup, or courier contracts — you receive an official ready-to-share storefront powered by DXN worldwide.',
      globalSkusLabel: 'Global SKUs',
      globalSkusSub: 'Across beverages, wellness, food & personal care',
      healthSkusLabel: 'Health & Supplement SKUs',
      healthSkusSub: 'Certified health products & nutritional supplements',
      investorNote: '* Figures per DXN 2QFY2027 Analyst Briefing & IR Presentation (p. 8).',
      investorSourceLinkLabel: 'View Official Source (PDF)',
      zoomBtn: 'Zoom Preview',
      zoomHint: 'Click to enlarge real storefront preview',
      storeImgAlt: 'Real preview of a DXN influencer personal e-store',
      storeZoomAlt: 'Enlarged preview of the DXN e-store',
      closeZoomAria: 'Close enlarged view',
      turkeyNote: 'Screenshot from the Turkey market; product availability and pricing vary by country and time.',
      previewLabel: 'Preview how your personal storefront looks with your name',
      previewPlaceholder: 'Type your name or handle (@username)',
      previewBadge: 'Live Interactive Preview',
      previewRibbonPrefix: 'Official Store of',
      previewRibbonSuffix: '• DXN SMIP Partner',
      previewRibbonSub: 'Curate up to 12 products • 0 inventory & shipping',
      previewDefaultSlug: 'your-personal-store',
      previewResetAria: 'Reset preview name',
      steps: [
        {
          num: '01',
          title: 'Share Your Link',
          desc: 'Place your personal storefront link in your bio, Stories, or video descriptions.',
        },
        {
          num: '02',
          title: 'Store Visit',
          desc: 'Followers browse your curated picks inside an official, trusted storefront.',
        },
        {
          num: '03',
          title: 'Order or Register',
          desc: 'Customers checkout or join directly while DXN handles packaging and delivery.',
        },
        {
          num: '04',
          title: 'Earn Commissions',
          desc: 'Retail margins and commissions are tracked automatically in your live dashboard.',
        },
      ],
    },
    earnings: {
      sectionLabel: 'Earnings Model',
      titlePrefix: 'Multiple Streams.',
      titleHighlight: 'Value Beyond Ads.',
      leadStrong: 'Two income streams with different terms',
      leadRest:
        '— transparently separating direct retail profit from standard marketing plan network commissions and incentives.',
      leadParagraph:
        'Growing earnings as sales rise and your business expands. The program combines direct retail profit opportunities, network-building commissions, and incentives under the approved marketing plan.',
      retailJewelSub: 'Retail Profit via Personal Link',
      retailJewelTitle: 'No 100 PV Required',
      retailJewelDesc:
        'Achieving 100 PV monthly is not required to benefit from retail sales profits through your personal link.',
      teamJewelSub: 'Standard Marketing Plan Commissions & Bonuses',
      teamJewelTitle: '100 PV Monthly',
      teamJewelDesc:
        'Requires achieving the monthly personal qualification of 100 PV under the approved marketing plan terms.',
      commissionSub: 'Official DXN Financial Plan',
      commissionUpTo: 'Up to',
      commissionLabel: 'Profits up to 71%',
      commissionDesc:
        'Total profit share reaches up to 71% upon achieving the Crown Ambassador rank under DXN’s official financial plan, based on team effort and sales volume.',
      twoStreamsBadge: 'Two Income Streams with Different Terms',
      twoStreamsHeading: 'Two Income Streams with Different Terms',
      streamCards: {
        retail: {
          label: 'Retail Profit via Personal Link',
          headline: 'No 100 PV Required',
          desc: 'Achieving 100 PV monthly is not required to benefit from retail sales profits through your personal link.',
        },
        plan: {
          label: 'Standard Marketing Plan Commissions & Bonuses',
          headline: '100 PV Monthly',
          desc: 'Requires achieving the monthly personal qualification of 100 PV under the approved marketing plan terms. As an influencer, you can achieve monthly qualification through qualifying purchases by your audience via your personal link, without mandatory personal purchasing.',
        },
      },
      pillars: [
        {
          badge: 'No 100 PV Required',
          title: 'Retail Profit',
          desc: 'Direct profit from the difference between member price and retail price; the percentage varies by product, market, and sales mechanism. Retail profit through your personal link does not require achieving 100 PV monthly.',
        },
        {
          badge: '100 PV Monthly Qualification',
          title: 'Network Commissions',
          desc: 'Qualify for commissions, bonuses, and promotions based on network activity and the approved marketing plan. Earning standard marketing plan commissions and bonuses requires achieving the monthly personal qualification of 100 PV.',
        },
        {
          badge: 'Ranks & Trips • Crown Ambassador',
          title: 'Bonuses & Incentives',
          desc: 'Influencers enjoy all opportunities and benefits available to DXN members under the approved plan terms: building a business network, commissions and bonuses, leadership promotions and ranks, qualifying for international incentive trips, and the opportunity to reach the Crown Ambassador rank.',
        },
        {
          badge: 'Shared Value for All',
          title: 'Mutual Benefit',
          desc: 'Every follower who joins as a member can benefit from member pricing, build their own business, and earn their own commissions once eligibility requirements are met. As the network and sales grow, shared benefit opportunities expand for both the influencer and their team members.',
        },
      ],
      calcBadge: 'Illustrative Retail Profit Simulator (USD)',
      calcTitle: 'Slide to Estimate Your Audience Impact',
      calcDescBeforePct: 'Illustrative retail profit estimate (difference between member and retail price) based on a monthly buyer rate of',
      calcDescBetween: 'at an estimated margin of',
      calcDescAfterProfit: 'per order on the selected product.',
      calcProductLabel: 'Choose a sample product:',
      calcProducts: [
        { id: 'coffee', name: 'Lingzhi Coffee • $15', profitPerOrder: 3, profitLabel: 'Est. margin: $3 / order' },
        { id: 'spirulina', name: 'Spirulina • $10.4', profitPerOrder: 2.1, profitLabel: 'Est. margin: $2.1 / order' },
        { id: 'reishi', name: 'Reishi Gano • $57', profitPerOrder: 11.4, profitLabel: 'Est. margin: $11.4 / order' },
      ],
      buyerRateLabel: 'Monthly Audience Buyer Rate',
      buyerRateUnit: 'of followers',
      audienceLabel: 'Follower Audience Size',
      followersUnit: 'followers',
      sliderAria: 'Follower audience size',
      monthlyEstimateLabel: 'Estimated Monthly Retail Profit',
      monthlyBuyersLabel: 'Estimated Monthly Orders',
      annualEstimateLabel: 'Annual Retail Estimate',
      calcTeamBonusNote:
        'Network commissions and bonuses (up to 71% upon reaching Crown Ambassador) are earned on top when meeting monthly 100 PV qualification under the official financial plan.',
      disclaimerStrong: 'Official Disclaimer:',
      disclaimerBody:
        'These figures are purely illustrative retail estimates and do not guarantee fixed income. Retail margins and actual earnings vary by product, market, sales mechanism, audience engagement, and compliance with the official DXN marketing plan terms.',
    },
    roadmap: {
      sectionLabel: 'Your First 90-Day Roadmap',
      titlePrefix: 'A Clear Execution Plan for Your First',
      titleHighlight: '30 / 60 / 90 Days',
      phases: [
        {
          days: 'Days 1 — 30',
          tag: 'Setup & Launch',
          title: 'Storefront & Positioning',
          points: [
            'Activate your free storefront and curate products aligned with your niche.',
            'Craft your launch content blueprint with direct guidance from Coach Mahmud Alkassar.',
          ],
        },
        {
          days: 'Days 31 — 60',
          tag: 'Integration & Momentum',
          title: 'Natural Content & Live Tracking',
          points: [
            'Weave daily products seamlessly into Reels and Stories with zero hard-selling.',
            'Review live performance metrics and refine angles around audience interest.',
          ],
        },
        {
          days: 'Days 61 — 90',
          tag: 'Scale & Sustainability',
          title: 'Compounding Asset Growth',
          points: [
            'Build recurring revenue from organic reorders of daily wellness essentials.',
            'Expand your network and qualify toward leadership ranks and global incentive trips.',
          ],
        },
      ],
      aboutBadge: 'About DXN Global',
      aboutMotto: 'One World One Market • عالم واحد، سوق واحدة',
      aboutHeadlinePrefix: '“Global expertise and a vision that creates',
      aboutHeadlineHighlight: 'opportunities for the future.”',
      aboutP1BeforeDxn: 'Founded in',
      aboutP1Between: '',
      aboutP1AfterYear: ', DXN has grown into a leading vertically integrated global company cultivating, manufacturing, and distributing',
      aboutP1Reishi: 'Red Reishi (Ganoderma Lucidum)',
      aboutP1Rest: 'and natural everyday wellness products under strict international quality standards.',
      aboutP2BeforePhil: 'Guided by the philosophy of',
      aboutP2Phil: '“Total Wealth”',
      aboutP2Between: '— uniting wellness, financial independence, and personal fulfillment — DXN launched the',
      aboutP2Program: 'DXN Social Media Influencer Program (SMIP)',
      aboutP2Rest: 'to empower creators to build their own digital venture backed by trusted global logistics and a ready storefront.',
      isoCerts: [
        { code: 'ISO 9001', label: 'Quality Management' },
        { code: 'ISO 14001', label: 'Environmental Mgmt.' },
        { code: 'ISO 22716', label: 'Good Mfg. Practice' },
      ],
      certificatesBtn: 'Official Certificates File',
      awardsBtn: 'DXN Global Awards Registry',
      counters: {
        countriesLabel: 'Countries Worldwide',
        membersLabel: 'Over 23 Million Members',
        globalSkusLabel: 'Global SKUs',
        healthSkusLabel: 'Health & Supplement SKUs',
      },
    },
    faqApply: {
      faqSectionLabel: 'Official Approved FAQ',
      faqTitlePrefix: 'Everything You Need to Know',
      faqTitleHighlight: 'With Complete Clarity',
      faqs: [
        {
          q: 'Is joining the program free?',
          a: 'Yes, both membership and the personal e-store are free under the program framework. Applications are subject to account review and approval.',
        },
        {
          q: 'Do earnings require achieving 100 PV every month?',
          a: 'Retail profit earned through your personal storefront link does not require 100 PV monthly. Standard marketing plan commissions and bonuses require 100 PV monthly qualification per official plan terms — and as an influencer, you can achieve this qualification through qualifying audience purchases via your link without mandatory personal buying.',
        },
        {
          q: 'Am I obligated to post ads or continue indefinitely?',
          a: 'Participation is 100% voluntary; you start by choice, continue if it fits you, and may stop anytime without mandatory posting requirements, fines, or cancellation penalties. Standard marketing plan bonuses remain subject to official qualification terms.',
        },
        {
          q: 'Can I market products across all countries?',
          a: 'Your storefront is currently linked to your registration market, local product availability, and delivery options. Cross-border expansion is part of ongoing development plans.',
        },
        {
          q: 'Can I choose which products appear in my store?',
          a: 'Yes, you can curate up to 12 products to highlight on your storefront homepage to best match your content and audience.',
        },
        {
          q: 'How will AI-based member distribution work?',
          a: 'DXN is currently developing an AI-powered member distribution system. Its mechanics and official details will be announced upon formal launch. This feature is currently in development with no fixed release date.',
        },
        {
          q: 'Can influencers qualify for international trips and reach Crown Ambassador?',
          a: 'Yes. Influencers enjoy all opportunities and benefits available to DXN members under the approved financial plan — including team building, leadership ranks, and international incentive trips; total profit share reaches up to 71% upon achieving Crown Ambassador under the official financial plan.',
        },
        {
          q: 'Can influencers receive complimentary product samples?',
          a: 'Requests are evaluated on a case-by-case basis. For high-reach, high-engagement influencers planning to visit company offices, advance coordination with management can be arranged for approval of suitable samples.',
        },
        {
          q: 'How do I receive the complete financial breakdown?',
          a: 'Following initial acceptance, full plan details — including commission tiers, rank criteria, bonuses, and official travel incentives — are shared before you begin activity.',
        },
        {
          q: 'Does requesting a briefing mean I have already joined the program?',
          a: 'No. Submitting the request simply schedules an introductory briefing with the guidance team to walk through every detail. You decide whether to join afterward.',
        },
      ],
      admissionBadge: 'Official Briefing & Admission Process',
      admissionTitlePrefix: 'Three Clear Steps from',
      admissionTitleHighlight: 'Google Meet Briefing to Official Acceptance',
      admissionSteps: [
        {
          num: '01',
          title: 'Book a Google Meet Session',
          desc: 'A comprehensive 1-on-1 briefing walking through the entire program, commissions, and storefront.',
        },
        {
          num: '02',
          title: 'Submission to Senior Management',
          desc: 'Your profile and social account are formally submitted to senior management for thorough review.',
        },
        {
          num: '03',
          title: 'Official SMIP Acceptance',
          desc: 'Once your account is approved as a fit for program standards, your personal storefront is activated.',
        },
      ],
      gatewayBadge: 'Direct Guidance & Mentorship',
      ownerRole: 'Entrepreneurship & Creator Mentorship • DXN SMIP',
      dxnPartnerBadge: 'SMIP Program Partner',
      ownerBio:
        '“I walk with you step by step to turn your digital influence into a real, sustainable business. Your decision, on your own timeline — start today with one simple step.”',
      ownerBullets: [
        'Initial strategy call to identify the best track for your account.',
        'Hands-on guidance through your first 90 days for real results.',
        'Fast, direct WhatsApp & email support with zero middlemen.',
      ],
      dxnRegisterTitle: 'Register Your DXN Membership Instantly',
      dxnRegisterSub: 'Official direct registration link mentored by Coach Mahmud Alkassar',
      sponsorCodeLabel: 'Official Sponsor Code',
      copySponsorBtn: 'Copy Code',
      copiedSponsorBtn: 'Copied',
      directWhatsappBtn: 'Direct Chat on WhatsApp',
      directMessageBtn: 'WhatsApp / Phone',
      directEmailBtn: 'Email Us',
      directMessageText: 'Hello Coach Mahmud Alkassar, I would like to inquire about the DXN Social Media Influencer Program (SMIP).',
      directEmailSubject: 'Inquiry: DXN Social Media Influencer Program (SMIP)',
      shareBtn: 'Share Opportunity with a Creator Friend',
      copiedBtn: 'Page Link Copied',
      shareTitle: 'Coach Mahmud Alkassar | DXN Social Media Influencer Program (SMIP)',
      shareText: 'Turn your digital influence into a sustainable global business asset with $0 setup cost alongside Coach Mahmud Alkassar.',
      contactChannelLabel: 'Choose How to Send Your Request *',
      channelPhoneLabel: 'Via Phone',
      channelPhoneSub: '+90 535 016 7355',
      channelEmailLabel: 'Via Email',
      channelEmailSub: 'mk@mkdxn1.com',
      previewTitle: 'Live WhatsApp Message Preview',
      previewBadge: 'Updates Live',
      previewToggleShow: 'Preview WhatsApp Message Before Sending',
      previewToggleShowEmail: 'Preview Email Message Before Sending',
      previewToggleHide: 'Hide Message Preview',
      previewReadyPrefix: 'Ready to send via WhatsApp to Coach Mahmud Alkassar',
      previewReadyEmailPrefix: 'Ready to send to mk@mkdxn1.com',
      formBadge: 'Google Meet • Live Video Call',
      formTitlePrefix: 'Book Your',
      formTitleHighlight: 'Google Meet',
      formTitleSuffix: 'or Apply Now',
      formTitle: 'Book Your Google Meet or Apply Now',
      formSubtitle:
        'Fill in your details, pick your preferred time slot, and choose how to submit (WhatsApp or direct Email) in one click.',
      formDisclaimer:
        '* Submitting this form schedules an introductory briefing and official financial walkthrough only; it is not a binding membership registration (legal age required).',
      fullNameLabel: 'Full Name *',
      fullNamePlaceholder: 'Enter your full name',
      applicantEmailLabel: 'Your Email Address for the Google Meet Link *',
      applicantEmailHint: 'You will receive instant confirmation plus your Google Meet invitation directly by email.',
      applicantEmailPlaceholder: 'name@example.com',
      countryLabel: 'Country *',
      countries: [
        'United Arab Emirates',
        'Saudi Arabia',
        'Kuwait',
        'Qatar',
        'Bahrain',
        'Oman',
        'Jordan',
        'Turkey',
        'Other Country',
      ],
      accountUrlLabel: 'Main Account URL (Instagram / TikTok / YouTube / Facebook / Snapchat) *',
      nicheLabel: 'Content Niche *',
      niches: [
        'Lifestyle & Daily Vlogs',
        'Health & Nutrition',
        'Sports & Fitness',
        'Skincare & Beauty',
        'Education & Awareness',
        'Entrepreneurship & Business',
        'Other',
      ],
      followersLabel: 'Approximate Followers *',
      followerTiers: ['Under 10K', '10K - 50K', '50K - 150K', '150K+'],
      meetSectionTitle: 'Preferred Meeting Time',
      meetDayLabel: 'Preferred Day',
      meetDays: ['Tomorrow', 'In 2 Days', 'This Week', 'Flexible'],
      meetTimeLabel: 'Preferred Meeting Time',
      meetTimes: ['Morning (10-1PM)', 'Afternoon (2-6PM)', 'Evening (7-10PM)'],
      customTimePill: 'Custom Time',
      customTimeHeading: 'Pick your own preferred date or time (optional)',
      customDateLabel: 'Preferred Date (optional)',
      customHourLabel: 'Preferred Time (optional)',
      customTimezonePrefix: 'Your timezone',
      customTimeFallback: 'Custom time (to be coordinated)',
      customFlexibleHour: 'Flexible hour on selected date',
      submitBtn: 'Submit Request Now',
      submitEmailBtn: 'Submit Request Now',
      submittingEmailBtn: 'Sending your request directly...',
      emailSubjectBooking: 'Google Meet Briefing Request — DXN SMIP Influencer Program',
      submittedNotice:
        'Your Google Meet booking message is ready and WhatsApp has opened! Coach Mahmud Alkassar will confirm your slot and send the link shortly.',
      submittedEmailNotice:
        'Your request has been sent directly to Coach Mahmud Alkassar (mk@mkdxn1.com)! We will reply to your email with your Google Meet link.',
      emailErrorNotice:
        'A temporary delivery issue occurred. Please try again or use WhatsApp for instant contact.',
      emailNotConfiguredNotice:
        'Direct email key activation is in progress — you can reach us immediately via WhatsApp or mk@mkdxn1.com.',
      whatsappGreetingPrefix: 'Hello Coach Mahmud Alkassar,',
      whatsappBodyIntro:
        'I would like to book a Google Meet session for a complete briefing on the DXN Social Media Influencer Program (SMIP), ahead of submitting my account for senior management review:',
      whatsappFieldName: 'Full Name',
      whatsappDefaultName: 'Your Full Name',
      whatsappFieldCountry: 'Country',
      whatsappFieldAccount: 'Main Account URL',
      whatsappFieldNiche: 'Content Niche',
      whatsappFieldFollowers: 'Approx. Followers',
      whatsappFieldMeet: 'Preferred Google Meet Slot',
      whatsappClosing: 'Looking forward to confirming the time and receiving the Google Meet link.',
      footerTagline: 'Independent guidance & onboarding portal for the DXN Social Media Influencer Program (SMIP)',
      footerRights: 'All rights reserved.',
    },
    floating: {
      whatsappAria: 'Message Coach Mahmud Alkassar on WhatsApp',
      whatsappLabel: 'Direct Chat',
      whatsappDefaultMsg:
        'Hello Coach Mahmud Alkassar, I would like to inquire about the DXN Social Media Influencer Program (SMIP).',
      scrollTopAria: 'Back to top',
      dxnLogoAlt: 'Official DXN Company Logo',
      mobileBookBtn: 'Book Google Meet',
      briefTriggerBtn: '30-Second Executive Brief (PDF)',
      briefTriggerShort: '30s Brief',
      chaptersAria: 'Page Chapters',
      chapters: [
        { id: 'transformation', num: '01', label: 'Shift & Products' },
        { id: 'smip-program', num: '02', label: 'SMIP Program' },
        { id: 'store-showcase', num: '03', label: 'Personal Store' },
        { id: 'earnings', num: '04', label: 'Earnings Model' },
        { id: 'roadmap', num: '05', label: '90-Day & DXN' },
        { id: 'faq', num: '06', label: 'Official FAQ' },
        { id: 'apply-gateway', num: '07', label: 'Book Briefing' },
      ],
    },
    executiveBrief: {
      badge: 'Executive Summary • 30 Seconds',
      title: 'DXN Social Media Influencer Program (SMIP)',
      subtitle: 'Directly mentored by Coach Mahmud Alkassar — verified figures, eligibility rules, and onboarding steps in one clean sheet.',
      closeAria: 'Close Executive Brief',
      metrics: [
        { value: '$0', label: 'Setup Cost', sub: '0 mandatory purchase' },
        { value: '71%', label: 'Profits up to 71%', sub: 'At Crown Ambassador (Official Plan)' },
        { value: '0 PV', label: 'Retail Profit Term', sub: 'No 100 PV required' },
        { value: '180+ / 23M+', label: 'Countries & Members', sub: 'Established 1993' },
      ],
      tracksHeading: 'Eligibility & Admission Tracks',
      track1Title: '1) Official SMIP Track: 50,000+ Followers on One Account',
      track1Desc:
        'Official admission for the dedicated personal storefront & QR code requires at least 50,000 followers on one account (manual verification within 24 hours upon review).',
      track2Title: '2) Dedicated Mentorship Track (Under 50,000 Followers)',
      track2Desc:
        'High-engagement creators under 50K followers qualify for specialized hands-on training and business onboarding mentored directly by Coach Mahmud Alkassar (independent of the SMIP link).',
      guaranteesHeading: 'Key Benefits & Safeguards',
      guarantees: [
        'Ready personal storefront (Link in Bio) with up to 12 curated products — zero inventory or shipping.',
        'Live analytics dashboard, 100% voluntary participation, zero cancellation penalties.',
        'Retail profit has no 100 PV requirement; marketing plan bonuses follow standard 100 PV qualification.',
        'Access to international incentive travel and ranks up to Crown Ambassador.',
      ],
      marketsHeading: 'Active Launch Markets',
      marketsLine: 'UAE • Saudi Arabia • Kuwait • Qatar • Bahrain • Oman • Jordan (More countries soon).',
      stepsHeading: 'Three Steps to Launch',
      steps: [
        { num: '01', title: 'Book a 1-on-1 Google Meet Briefing' },
        { num: '02', title: 'Formal Account Submission to Management' },
        { num: '03', title: 'Official Approval & Store Activation' },
      ],
      contactHeading: 'Direct Contact & Official Registration',
      registerLinkLabel: 'Official DXN Registration Link',
      printPdfBtn: 'Save as PDF / Print',
      copySummaryBtn: 'Copy Brief to Share',
      copiedSummaryBtn: 'Brief Copied',
      bookNowBtn: 'Book Google Meet Now',
      disclaimer:
        '* Illustrative figures are for educational clarity only and do not guarantee fixed earnings; official plan terms are shared upon initial approval.',
    },
  },
};
