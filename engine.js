// محرك "تسويقي في صفحة" — محرك المعادلات السيكولوجية وتوجيه المدارس الإعلانية
// مبني على دراسات علمية، كتب مرجعية، مذكرات مؤسسين، وتجارب عملاء موثقة
// يحوّل طلب المستخدم إلى متجه معادلة رياضي (Request Vector) ويختار أفضل مدرسة إعلانية تلقائياً

export const BLACKLISTED_CLICHES = [
  'الأفضل في السوق',
  'جودة عالية وسعر مناسب',
  'لا تفوت الفرصة',
  'حصرياً الآن',
  'اتصل الآن',
  'خبرة سنوات',
  'بأعلى معايير الجودة',
  'الحل السحري',
  'عرض لفترة محدودة جداً',
  'نحن نتميز عن غيرنا'
];

// 6 مدارس تسويقية حديثة مبنية على حملات حقيقية لشركات عملاقة ودراسات علمية حديثة
export const MARKETING_SCHOOLS = [
  {
    id: 'apple',
    name: 'مدرسة Apple (الوضوح العاطفي والهوية — Think Different / Shot on iPhone)',
    shortName: 'Apple (الهوية والعاطفة)',
    sources: 'حملات Apple: Shot on iPhone & 1984 • كتاب Insanely Simple (كين سيجال) • فرضية داماسيو للمؤشرات الجسدية',
    insight: 'أثبتت أبل أن الناس لا يشترون المواصفات التقنية؛ بل يشترون النسخة الأفضل من أنفسهم. في "Shot on iPhone" استبدلت أبل أرقام الكاميرا بإثبات بصري حي صنعه المستخدمون، فتجاوزت المنافسين عاطفياً.',
    weights: { pain: 0.10, trustDeficit: 0.20, awarenessGap: 0.20, urgency: 0.05, sensory: 0.25, status: 0.20 },
    color: '#f59e0b'
  },
  {
    id: 'nike',
    name: 'مدرسة Nike (القصة البطولية والألم الإنساني — Find Your Greatness)',
    shortName: 'Nike (القصة البطولية)',
    sources: 'حملات Nike: Find Your Greatness & Dream Crazy • كتاب Contagious (جونا بيرجر) • نظرية النقل القصصي (Green & Brock)',
    insight: 'أثبتت دراسات جونا بيرجر في جامعة وارتون أن المشاعر عالية الاستثارة (الإلهام، التحدي، الفخر) تضاعف المشاركة 3x. نايكي تجعل العميل هو البطل والمنتج مجرد أداة صامتة في رحلته.',
    weights: { pain: 0.30, trustDeficit: 0.10, awarenessGap: 0.15, urgency: 0.10, sensory: 0.15, status: 0.20 },
    color: '#f43f5e'
  },
  {
    id: 'liquid_death',
    name: 'مدرسة Liquid Death (كسر الفئة والتمييز الصادم — Category Disruption)',
    shortName: 'Liquid Death (كسر الفئة)',
    sources: 'نمو Liquid Death لمليار دولار • كتاب How Brands Grow (بايرون شارب) • تأثير فون ريستورف للعزل الإدراكي',
    insight: 'وفق أبحاث بايرون شارب، النمو يأتي من "التوافر الذهني والأصول البصرية المميزة". Liquid Death باعت مياه عادية كأنها مشروب روك متمرد، فكسرت ملل الإعلانات الصحية التقليدية.',
    weights: { pain: 0.10, trustDeficit: 0.15, awarenessGap: 0.30, urgency: 0.05, sensory: 0.30, status: 0.10 },
    color: '#22d3ee'
  },
  {
    id: 'duolingo',
    name: 'مدرسة Duolingo (الترفيه الأصلي وكسر الجدار الرابع — Native Attention)',
    shortName: 'Duolingo (جذب الانتباه)',
    sources: 'استراتيجية Duolingo على TikTok/Reels • نموذج Hooked (نير إيال) • دراسات نظام التنشيط الشبكي للانتباه (RAS)',
    insight: 'الإعلان الذي يبدو كإعلان يُتجاهل في 0.4 ثانية. Duolingo حولت التذكير الممل إلى دراما ترفيهية تفتح دائرة فضول، فحققت مئات الملايين من المشاهدات العضوية بأقل تكلفة.',
    weights: { pain: 0.15, trustDeficit: 0.05, awarenessGap: 0.35, urgency: 0.10, sensory: 0.30, status: 0.05 },
    color: '#10b981'
  },
  {
    id: 'redbull',
    name: 'مدرسة Red Bull & MrBeast (الإثبات البصري في ثانيتين — Extreme Proof)',
    shortName: 'Red Bull (الإثبات البصري)',
    sources: 'حملات Red Bull Stratos • هندسة الاحتفاظ بالمشاهد (Retention Curves) • نظرية فجوة المعلومات (لوينشتاين)',
    insight: 'أبحاث الاحتفاظ بالفيديو الحديث تثبت أن إظهار النتيجة أو التجربة الملموسة في أول ثانيتين قبل أي كلمة بيع يرفع إكمال المشاهدة بنسبة 240%.',
    weights: { pain: 0.20, trustDeficit: 0.25, awarenessGap: 0.10, urgency: 0.15, sensory: 0.25, status: 0.05 },
    color: '#a855f7'
  },
  {
    id: 'oatly',
    name: 'مدرسة Oatly & كانمان (الشفافية الجذابة وتجنب الخسارة — Radical Honesty)',
    shortName: 'Oatly & كانمان (الشفافية)',
    sources: 'حملات Oatly الصادمة • نظرية الاحتمال لكانمان وتفيرسكي (1979) • تأثير Pratfall والضمان العكسي',
    insight: 'Oatly اعترفت بانتقادات الناس لها على لوحات الشوارع نفسها! وعندما تدمج الشفافية الجريئة مع تصوير الخسارة الصامتة وضمان إزالة المخاطرة، ينهار تردد المشتري فوراً.',
    weights: { pain: 0.25, trustDeficit: 0.35, awarenessGap: 0.05, urgency: 0.25, sensory: 0.05, status: 0.05 },
    color: '#eab308'
  }
];

export const PSYCH_TRIGGERS = [
  {
    id: 'damaging_admission',
    name: 'الاعتراف الجريء (Pratfall / Damaging Admission)',
    legend: 'تجربة إليوت أرونسون (1966) + مدرسة بيرنباخ',
    brainEffect: 'المخ يغلق دفاعاته تلقائياً عند سماع المديح، لكنه يفتح فوراً عند سماع اعتراف صادق بعيب صغير — فيضاعف تصديق الميزة الكبرى.',
    mechanism: 'ابدأ بعيب حقيقي أو نقطة ضعف متوقعة في منتجك، ثم اربطه مباشرة بالميزة القاتلة التي لا يملكها المنافس.',
    badgeColor: 'amber'
  },
  {
    id: 'loss_aversion',
    name: 'قلب الخسارة الصامتة (Loss Aversion 2.5x)',
    legend: 'دانيال كانمان وعاموس تفيرسكي (1979)',
    brainEffect: 'الدماغ البشري يخاف من خسارة شيء يملكه حالياً بمقدار 2.25 إلى 2.5 ضعف رغبته في ربح شيء جديد.',
    mechanism: 'بدل أن تعد العميل بمكسب مستقبلي، صوّر له ما يخسره الآن كل يوم بصمت بسبب بقائه على الوضع الحالي.',
    badgeColor: 'rose'
  },
  {
    id: 'zeigarnik_loop',
    name: 'حلقة زيجارنيك المفتوحة (Zeigarnik Effect)',
    legend: 'أبحاث بلوم زيجارنيك (1927) حول الذاكرة',
    brainEffect: 'المخ يحتفظ بالمهام والأسئلة غير المكتملة نشطة في الذاكرة العاملة ويظل يبحث عن الإجابة لإغلاق الدائرة.',
    mechanism: 'ابدأ الإعلان بنتيجة غريبة أو تناقض غير مفهوم في أول 1.5 ثانية ولا تشرحه إلا في منتصف العرض.',
    badgeColor: 'cyan'
  },
  {
    id: 'pattern_interrupt',
    name: 'كسر النمط الحسي (RAS Pattern Interrupt)',
    legend: 'علم أعصاب الانتباه (Reticular Activating System)',
    brainEffect: 'المتصفح يمرر إصبعه تلقائياً؛ لا يتوقف المخ إلا عند تفصيلة أو رقم غريب غير مدوّر يكسر توقعاته خلال أقل من ثانية.',
    mechanism: 'استخدم تفصيلة حسية دقيقة أو رقماً محدداً غير مدوّر (مثل 17 دقيقة بدل 15) أو مشهداً عكس المألوف.',
    badgeColor: 'emerald'
  },
  {
    id: 'identity_friction',
    name: 'الاحتكاك الهوياتي (Identity Friction)',
    legend: 'سوزان فورنير + علم النفس الاجتماعي',
    brainEffect: 'الناس لا يشترون منتجات؛ هم يشترون إثباتاً للصورة التي يرون بها أنفسهم أو يخشون خسارتها.',
    mechanism: 'خاطب الفجوة بين "ما يفعله الشخص الذكي في مجاله" وبين "الفخ التقليدي الذي يقع فيه الأغلبية".',
    badgeColor: 'cyan'
  },
  {
    id: 'visceral_metaphor',
    name: 'التجسيد الملموس للألم (Visceral Metaphor)',
    legend: 'مدرسة ديفيد أوجيلفي (الحقائق المحددة)',
    brainEffect: 'القشرة البصرية تعالج الصور الملموسة والأرقام الدقيقة أسرع بآلاف المرات من الكلمات المجردة مثل "مريح" أو "سريع".',
    mechanism: 'حوّل المشكلة من وصف عام إلى مشهد ملموس يُرى ويُسمع ويُحس بالجسد.',
    badgeColor: 'amber'
  },
  {
    id: 'velvet_rope',
    name: 'تأثير الحبل المخملي (Velvet Rope Qualification)',
    legend: 'سيكولوجيا الندرة الإدراكية + دان كينيدي',
    brainEffect: 'عندما تطلب من العميل أن يثبت أنه مؤهل للخدمة بدل أن تتوسل له ليشتري، تنقلب معادلة القوة فوراً.',
    mechanism: 'حدد بوضوح لمن *لا* يصلح هذا المنتج أولاً، فيشعر العميل المناسب أن العرض صُنع له خصيصاً.',
    badgeColor: 'rose'
  },
  {
    id: 'zero_risk_inversion',
    name: 'الضمان العكسي (Risk-Reversal Shield)',
    legend: 'أليكس هورموزي ($100M Offers)',
    brainEffect: 'تردد الشراء ناتج 80% عن الخوف من الندم، وليس من السعر.',
    mechanism: 'انقل 100% من مخاطرة التجربة من كتف العميل إلى كتفك أنت بصيغة ضمان واضحة ومحددة.',
    badgeColor: 'emerald'
  }
];

export const AWARENESS_LEVELS = [
  {
    id: 'unaware',
    level: 1,
    name: 'غير واعٍ بالمشكلة (Unaware)',
    desc: 'العميل لا يعرف أصلاً أن لديه مشكلة أو يظن أن الوضع طبيعي.',
    hookRule: 'ابدأ بقصة، مفارقة، أو حقيقة صادمة — ممنوع ذكر المنتج في البداية!'
  },
  {
    id: 'problem_aware',
    level: 2,
    name: 'واعٍ بالألم فقط (Problem-Aware)',
    desc: 'يشعر بالإحباط والمشكلة يومياً لكنه لا يعرف الحل الحقيقي.',
    hookRule: 'جسّد الألم بدقة تجعله يقول: "هو إزاي عرف اللي في دماغي؟"'
  },
  {
    id: 'solution_aware',
    level: 3,
    name: 'يبحث عن حل (Solution-Aware)',
    desc: 'جرب حلولاً أخرى أو سمع عن طرق كثيرة ولم يقتنع بعد.',
    hookRule: 'اضرب الآلية القديمة واشرح "الميكانيزم الجديد" المختلف.'
  },
  {
    id: 'product_aware',
    level: 4,
    name: 'يعرفك ومتردد (Product-Aware)',
    desc: 'يعرف منتجك لكنه خائف من السعر أو النتيجة أو التكرار.',
    hookRule: 'اضغط بالبرهان المحدد + الاعتراف الجريء + الضمان العكسي.'
  },
  {
    id: 'most_aware',
    level: 5,
    name: 'جاهز للشراء فوراً (Most-Aware)',
    desc: 'ينتظر فقط العرض المناسب أو السبب الذي يجعله يضغط الآن.',
    hookRule: 'ادخل في العرض المباشر + سبب منطقي للتحرك اليوم.'
  }
];

export const ARCHETYPE_LEGENDS = [
  {
    name: 'قانون أبل للبساطة العاطفية',
    quote: 'العميل لا يشتري مواصفات الكاميرا أو المعالج؛ بل يشتري الشعور الذي تمنحه إياه النتيجة.',
    example: 'بدل "مواصفات تقنية متقدمة" ← عرض لحظة إنسانية حقيقية صنعها المنتج.'
  },
  {
    name: 'قاعدة System1 للفعالية العاطفية',
    quote: 'الإعلانات التي تحرك المشاعر الإنسانية والدفء البشري تحقق عائد استثمار 2x–3x مقارنة بالإعلانات الباردة.',
    example: 'استبدل قائمة المزايا المملة بموقف بشري صادق يبتسم له أو يتأثر به المشاهد.'
  },
  {
    name: 'قانون بايرون شارب للتوافر الذهني',
    quote: 'النمو لا يأتي من إقناع الجميع بمزاياك، بل من أن تكون أول اسم يخطر في بال العميل لحظة الشراء.',
    example: 'استخدم أصل بصري ثابت (لون، عبارة، صوت) يتكرر في كل إعلان.'
  },
  {
    name: 'معادلة القيمة لهورموزي',
    quote: 'القيمة = (النتيجة الحلم × احتمالية التحقق) ÷ (الوقت × المجهود والتضحية).',
    example: 'اجعل النتيجة واضحة، قلّل الوقت والمجهود على العميل للصفر، وارفع ضمان النتيجة.'
  }
];

export const TOP_20_MARKETERS = [
  { rank: 1, name: 'بايرون شارب (Byron Sharp)', domain: 'معهد Ehrenberg-Bass • How Brands Grow', philosophy: 'التوافر الذهني والأصول المميزة للعلامة أهم من الاستهداف الضيق.' },
  { rank: 2, name: 'ليس بينيت وبيتر فيلد (Binet & Field)', domain: 'أبحاث IPA العالمية', philosophy: 'قاعدة 60/40: 60% لبناء العلامة عاطفياً على المدى الطويل و40% لتفعيل البيع المباشر.' },
  { rank: 3, name: 'أورلاندو وود (Orlando Wood)', domain: 'System1 • كتاب Lemon', philosophy: 'إعلانات الفص الأيمن (الدفء، الموسيقى، القصة) تهزم إعلانات الفص الأيسر الباردة.' },
  { rank: 4, name: 'روري ساذرلاند (Rory Sutherland)', domain: 'Ogilvy Change • كتاب Alchemy', philosophy: 'تغيير إطار الإدراك النفسي أرخص بـ 10 مرات وأقوى من تغيير المنتج نفسه.' },
  { rank: 5, name: 'أليكس هورموزي (Alex Hormozi)', domain: 'Acquisition.com • $100M Offers', philosophy: 'هندسة عرض يجعل رفضه غير منطقي عبر الضمان العكسي وتقليل وقت النتيجة.' },
  { rank: 6, name: 'سيث جودين (Seth Godin)', domain: 'This Is Marketing • Purple Cow', philosophy: 'اختر أصغر جمهور قابل للاستمرار وقدّم لهم شيئاً يستحق الحديث عنه.' },
  { rank: 7, name: 'جونا بيرجر (Jonah Berger)', domain: 'جامعة وارتون • Contagious', philosophy: 'المشاعر عالية الاستثارة (الفخر، الدهشة، التحدي) تضاعف مشاركة الإعلان 3x.' },
  { rank: 8, name: 'نير إيال (Nir Eyal)', domain: 'علم السلوك • كتاب Hooked', philosophy: 'تصميم حلقة: محفز داخلي ← فعل بسيط ← مكافأة متغيرة تشد الانتباه.' },
  { rank: 9, name: 'دونالد ميلر (Donald Miller)', domain: 'StoryBrand Framework', philosophy: 'العميل هو البطل في القصة وعلامتك هي المرشد الذي يمنحه خطة واضحة.' },
  { rank: 10, name: 'أبريل دانفورد (April Dunford)', domain: 'Obviously Awesome', philosophy: 'التموضع الذكي يغيّر من تقارن نفسك به فتتضاعف قيمتك في عين المشتري.' },
  { rank: 11, name: 'كايتلين بورغوين (Katelyn Bourgoin)', domain: 'Why We Buy', philosophy: 'ركز على "الحدث المحفز" الذي دفع العميل للبحث عن حل اليوم تحديداً.' },
  { rank: 12, name: 'هاري دراي (Harry Dry)', domain: 'Marketing Examples', philosophy: 'الكتابة الملموسة الخالية من الصفات الفضفاضة: أظهر النتيجة ولا تصفها.' },
  { rank: 13, name: 'بيب لاجا (Peep Laja)', domain: 'CXL & Wynter', philosophy: 'تطابق الرسالة مع لغة العميل الحقيقية يرفع التحويل أكثر من أي تعديل شكلي.' },
  { rank: 14, name: 'جوليان شابيرو (Julian Shapiro)', domain: 'Demand Curve', philosophy: 'اكتسب الانتباه بـ "الجِدة" (Novelty) ثم أثبت القيمة بمثال ملموس.' },
  { rank: 15, name: 'مارك ريتسون (Mark Ritson)', domain: 'MiniMBA in Marketing', philosophy: 'التشخيص السليم للسوق والشريحة يسبق دائماً اختيار القناة أو كتابة الإعلان.' },
  { rank: 16, name: 'ديف غيرهاردت (Dave Gerhardt)', domain: 'Exit Five', philosophy: 'الناس يثقون في البشر والقصص الصادقة أكثر من شعارات الشركات الجامدة.' },
  { rank: 17, name: 'إميلي كرامر (Emily Kramer)', domain: 'MKT1', philosophy: 'الجمع بين الوقود (المحتوى والرسالة) والمحرك (قنوات التوزيع) بدون هدر.' },
  { rank: 18, name: 'إيلينا فيرنا (Elena Verna)', domain: 'Growth & Viral Loops', philosophy: 'حوّل تجربة المنتج نفسها إلى أداة تجلب العميل التالي تلقائياً.' },
  { rank: 19, name: 'مختبر TBWA (Apple)', domain: 'Shot on iPhone & 1984', philosophy: 'تقطير الفكرة في صورة بصرية واحدة تحمل شحنة عاطفية صافية.' },
  { rank: 20, name: 'مايك كيساريو (Liquid Death)', domain: 'Category Disruption', philosophy: 'اكسر ملل فئتك بالجرأة والترفيه ليتحول الإعلان إلى محتوى محبوب.' }
];

export const EMOTION_CORES = [
  {
    id: 'silent_shame',
    name: 'الإحراج الصامت (خوف نظرة الناس)',
    humanMoment: 'اللحظة اللي بتحاول تداري فيها الموضوع قدام أقرب الناس ليك وتبتسم غصب عنك عشان محدش ياخد باله.',
    tone: 'دافئ، متفهم، بدون لوم'
  },
  {
    id: 'quiet_pride',
    name: 'الفخر الهادئ (لحظة الانتصار)',
    humanMoment: 'نظرة الثقة في المراية الصبح وإنت عارف إنك المرة دي اخترت صح من غير ما حد يضحك عليك.',
    tone: 'واثق، راقي، حاسم'
  },
  {
    id: 'nostalgia_relief',
    name: 'التنفس بعد تعب طويل (راحة البال)',
    humanMoment: 'التنهيدة الطويلة لما أخيراً تشيل همّ كان كابس على صدرك بقاله شهور.',
    tone: 'إنساني، مريح، صادق'
  },
  {
    id: 'rebellion',
    name: 'التمرّد على الوعود الفارغة',
    humanMoment: 'لحظة ما بتقفل إعلان تاني بيقولك نفس الكلام المحفوظ وتقول لنفسك: كفاية، أنا مش هجرب حاجة تاني غير لما أشوف دليل.',
    tone: 'جريء، صريح، مكشوف'
  }
];

export const PRESET_EXAMPLES = [
  {
    label: 'عيادة أسنان تجميلية',
    product: 'تقويم شفاف وتبييض بدون ألم في 14 يوماً',
    audience: 'شباب وموظفون يخجلون من الابتسام في الصور والاجتماعات',
    pain: 'الخوف من شكل سلك التقويم المعدني والألم وارتفاع التكلفة فجأة',
    offer: 'فحص ثلاثي الأبعاد للابتسامة قبل البدء + خطة تقسيط بدون فوائد',
    platform: 'Reels / TikTok',
    awareness: 'problem_aware',
    pricePoint: 'متوسط / مرتفع'
  },
  {
    label: 'براند عطور محلي',
    product: 'عطر ليلي بتركيز Extrait de Parfum يدوم 18 ساعة',
    audience: 'رجال ونساء تعبوا من العطور الغالية اللي بتتبخر بعد ساعتين',
    pain: 'دفع آلاف الجنيهات في عطور رائحتها تختفي بمجرد الخروج من البيت',
    offer: 'عينة تجربة 3 مل مع الزجاجة: جرب العينة أولاً، لو لم يعجبك رجّع الزجاجة مقفولة واسترد فلوسك',
    platform: 'Meta (FB / IG)',
    awareness: 'solution_aware',
    pricePoint: 'متوسط'
  },
  {
    label: 'كورس برمجة للمبتدئين',
    product: 'معسكر بناء تطبيقات حقيقية بالذكاء الاصطناعي في 6 أسابيع',
    audience: 'خريجون وموظفون خائفون من ضياع وظائفهم أو تايهون بين مئات الكورسات',
    pain: 'مشاهدة 100 ساعة فيديو بدون كتابة مشروع واحد حقيقي يجيب دخل',
    offer: 'مراجعة كود شخصية أسبوعياً + لو ما طلعتش بمشروع شغال ومنشور، تسترد اشتراكك بالكامل',
    platform: 'LinkedIn / X',
    awareness: 'problem_aware',
    pricePoint: 'متوسط / مرتفع'
  },
  {
    label: 'مطعم برجر متخصص',
    product: 'سماش برجر لحم بقري صافي مطهو لحظياً بصوص مدخن',
    audience: 'شباب السهر ومحبي الأكل الحقيقي اللي زهقوا من البرجر المجمد المليان عيش',
    pain: 'أكل ثقيل يسبب تخمة أو برجر ناشف بارد بيوصل بعد ساعة',
    offer: 'اطلب بوكس التذوق ولو الساندوتش وصلك بارد أو مش مقرمش من الأطراف وجبتك علينا مجاناً',
    platform: 'Reels / TikTok',
    awareness: 'unaware',
    pricePoint: 'اقتصادي / متوسط'
  }
];

/**
 * تحويل طلب المستخدم إلى متجه معادلة رياضي (Request-to-Equation Engine)
 * يحسب 6 متغيرات نفسية-سوقية ثم يقيّم كل مدرسة إعلانية بالضرب النقطي (Dot Product)
 */
export function evaluateRequestEquation(input) {
  const textAll = `${input.product} ${input.audience} ${input.pain} ${input.offer}`.toLowerCase();

  // 1. استخراج متجه المعادلة (0.15 .. 1.0)
  const hasHighTicketWords = /مرتفع|عيادة|عقار|كورس|تقسيط|آلاف|تجميل|شركة|استثمار|b2b|saas/.test(textAll) || /مرتفع|فئة عليا/.test(input.pricePoint || '');
  const hasPainWords = /ألم|خوف|تعب|خسارة|زهق|فشل|بطء|مشكل|ضيع|نصب|مكلف|ندم/.test(textAll);
  const hasGuaranteeWords = /ضمان|استرد|مجاني|عينة|تجربة|بدون فوائد|لو لم/.test(textAll);
  const hasStatusWords = /صور|اجتماع|عطر|مظهر|ثقة|براند|شخص|مستوى|نجاح|وظيف/.test(textAll);
  const isFastVideo = /TikTok|Reels|YouTube/i.test(input.platform || '');

  const awarenessMap = {
    unaware: 0.95,
    problem_aware: 0.72,
    solution_aware: 0.55,
    product_aware: 0.35,
    most_aware: 0.20
  };

  const vector = {
    pain: hasPainWords ? 0.88 : 0.62,
    trustDeficit: hasHighTicketWords ? 0.92 : (hasGuaranteeWords ? 0.75 : 0.58),
    awarenessGap: awarenessMap[input.awareness] ?? 0.65,
    urgency: hasGuaranteeWords ? 0.85 : 0.60,
    sensory: isFastVideo ? 0.90 : 0.55,
    status: hasStatusWords ? 0.84 : 0.48
  };

  // 2. حساب معادلة كل مدرسة: Score = Σ (weight_i * vector_i) * 100
  const rankedSchools = MARKETING_SCHOOLS.map((school) => {
    const w = school.weights;
    const raw =
      w.pain * vector.pain +
      w.trustDeficit * vector.trustDeficit +
      w.awarenessGap * vector.awarenessGap +
      w.urgency * vector.urgency +
      w.sensory * vector.sensory +
      w.status * vector.status;

    const score = Math.round(raw * 100);
    return {
      ...school,
      score,
      formulaText: `(${w.pain}×P + ${w.trustDeficit}×T + ${w.awarenessGap}×A + ${w.urgency}×U + ${w.sensory}×S + ${w.status}×E)`
    };
  }).sort((a, b) => b.score - a.score);

  return {
    vector,
    winner: rankedSchools[0],
    runnerUp: rankedSchools[1],
    rankedSchools
  };
}

function pickCleanAngle(pain, product) {
  const cleanPain = pain.trim() || 'إهدار الوقت والمال على حلول تقليدية لا تعطي نتيجة';
  const cleanProduct = product.trim() || 'هذا الحل';
  return { cleanPain, cleanProduct };
}

export function synthesizeLocalCampaign(input) {
  const {
    product = '',
    audience = '',
    pain = '',
    offer = '',
    platform = 'Reels / TikTok',
    awareness = 'problem_aware',
    emotion = 'silent_shame',
    pricePoint = 'متوسط / مرتفع'
  } = input;

  const { cleanPain, cleanProduct } = pickCleanAngle(pain, product);
  const target = audience.trim() || 'العميل الباحث عن نتيجة حقيقية بدون لف ودوران';
  const irresistibleOffer = offer.trim() || 'ضمان تجربة واضح يزيل عنك أي مخاطرة';
  const awarenessObj = AWARENESS_LEVELS.find(a => a.id === awareness) || AWARENESS_LEVELS[1];
  const emotionObj = EMOTION_CORES.find(e => e.id === emotion) || EMOTION_CORES[0];

  // تشغيل معادلة تقييم المدارس واختيار المدرسة الفائزة
  const equationResult = evaluateRequestEquation(input);

  const isVideo = /TikTok|Reels|YouTube/i.test(platform);
  const formatLabel = isVideo ? 'فيديو عمودي سريع (30-40 ثانية)' : 'بوست/كاروسيل نصي بصري عالي التحويل';

  const nineSquares = [
    {
      num: 1,
      phase: 'before',
      phaseName: 'قبل الإعلان: الاختراق',
      title: 'الجمهور الجائع والعدو الخفي',
      value: `الشريحة الدقيقة: ${target}.\nالعدو الحقيقي ليس السعر، بل: "${cleanPain}".`,
      tip: 'مبدأ جاري هالبرت: الإعلان الذي يحاول إرضاء الجميع لا يقنع أحداً بالشراء.'
    },
    {
      num: 2,
      phase: 'before',
      phaseName: 'قبل الإعلان: الاختراق',
      title: `الزاوية الفائزة (${equationResult.winner.shortName})`,
      value: `المعادلة رشحت (${equationResult.winner.name}) بدرجة ${equationResult.winner.score}/100 لأنها تعالج أزمة الثقة والاحتكاك النفسي في حالتك.\nالاستراتيجية: فضح سبب فشل الحلول المكررة ثم تقديم آليتنا كاستثناء منطقي.`,
      tip: equationResult.winner.insight
    },
    {
      num: 3,
      phase: 'before',
      phaseName: 'قبل الإعلان: الاختراق',
      title: 'الشرارة النفسية ومستوى الوعي',
      value: `مستوى الوعي: ${awarenessObj.name}.\nالقاعدة الذهبية (شوارتز): ${awarenessObj.hookRule}`,
      tip: 'تطابق نبرة الإعلان مع مستوى وعي المخ يرفع نسبة النقر (CTR) حتى 3 أضعاف.'
    },
    {
      num: 4,
      phase: 'during',
      phaseName: 'أثناء الإعلان: الإقناع',
      title: 'الخطاف في 1.5 ثانية (The Hook)',
      value: `"لو بتواجه (${cleanPain}).. المشكلة مش فيك، المشكلة في الطريقة اللي اتعودت تشتري بيها — وده الدليل في 20 ثانية."`,
      tip: 'قانون أوجيلفي: أول 3 ثوانٍ وظيفتها الوحيدة بيع الثانية الرابعة، مش بيع المنتج.'
    },
    {
      num: 5,
      phase: 'during',
      phaseName: 'أثناء الإعلان: الإقناع',
      title: 'التصادم القصصي والميكانيزم',
      value: `نحوّل "${cleanProduct}" من مجرد منتج إلى "آلية عكسية" توقف نزيف (${cleanPain}) فوراً مع مشهد حسي ملموس يثبت الفرق بالأرقام والتجربة.`,
      tip: 'استبدل الصفات الفضفاضة (ممتاز/سريع) بأرقام ومشاهد يراها العميل بعينه.'
    },
    {
      num: 6,
      phase: 'during',
      phaseName: 'أثناء الإعلان: الإقناع',
      title: 'هندسة العرض (معادلة هورموزي)',
      value: `${irresistibleOffer} — الفئة السعرية (${pricePoint}) مُبررة عبر نقل 100% من مخاطرة التجربة من العميل إلينا.`,
      tip: 'العرض القوي يجعل رفض الشراء يبدو غير منطقي مقارنة بحجم الضمان.'
    },
    {
      num: 7,
      phase: 'after',
      phaseName: 'بعد الضغطة: التحويل',
      title: 'جسر ما بعد الضغطة (Zero-Drop)',
      value: `نفس جملة الخطاف في الإعلان هي أول عنوان يراه العميل في الرسالة التلقائية أو صفحة الهبوط، مع سؤال تأهيلي واحد فقط (نعم/لا).`,
      tip: 'أي اختلاف بين وعْد الإعلان وأول 3 ثوانٍ في الصفحة يحرق 60% من الميزانية.'
    },
    {
      num: 8,
      phase: 'after',
      phaseName: 'بعد الضغطة: التحويل',
      title: 'مضاعف الثقة الفوري',
      value: `إثبات واحد حاسم: لقطة حقيقية قبل/بعد أو تجربة عميل واقعية تعالج أكبر اعتراض ضد (${cleanProduct}) قبل أن يسأله العميل.`,
      tip: 'التجربة الحقيقية غير المصطنعة تُصدّق أكثر من الفيديوهات الاستعراضية.'
    },
    {
      num: 9,
      phase: 'after',
      phaseName: 'بعد الضغطة: التحويل',
      title: 'بذرة الانتشار والإحالة',
      value: `بعد استلام النتيجة، يحصل العميل على "ميزة مفاجئة" أو أداة صغيرة يشاركها مع صديق يعاني من نفس (${cleanPain})، لتتحول كل عملية بيع إلى إعلان مجاني جديد.`,
      tip: 'أرخص عميل هو العميل الذي يأتي عن طريق صديق جرب النتيجة.'
    }
  ];

  const ads = [
    {
      id: 'ad-1',
      title: `الحملة 1 (${equationResult.winner.shortName}): الاعتراف الصادم وكسر الدفاعات`,
      angleTag: `المدرسة الفائزة بالمعادلة (${equationResult.winner.score}/100) • تأثير Pratfall`,
      trigger: PSYCH_TRIGGERS[0],
      neuroScore: Math.min(98, Math.max(91, equationResult.winner.score + 8)),
      format: formatLabel,
      hook: `"بصراحة.. ${cleanProduct} مش أرخص اختيار هتلاقيه النهارده، ومش مناسب للي بيدور على حل مؤقت وخلاص!"`,
      storyboard: [
        { time: '00:00 - 00:03', visual: 'لقطة قريبة جداً في إضاءة درامية مع نص جريء: "لماذا لا نناسب الجميع؟"', audio: `بصراحة.. ${cleanProduct} مش أرخص حاجة في السوق، ومش معمول للكل.` },
        { time: '00:03 - 00:12', visual: `إظهار مشهد حقيقي لمعاناة (${cleanPain}) بطريقة ملموسة بدون تمثيل مبالغ.`, audio: `لو تعبت من (${cleanPain}) ودفعت فلوس في حلول شكلها حلو بس نتيجتها بتختفي بسرعة، كمل الـ 15 ثانية دول.` },
        { time: '00:12 - 00:25', visual: `شرح سريع للفرق الميكانيكي في (${cleanProduct}) بالأرقام أو المشهد العملي المباشر.`, audio: `إحنا ركزنا على حاجة واحدة بس: نمنع المشكلة من جذورها، وعشان متاخدش كلامنا ثقة عمياء: ${irresistibleOffer}.` },
        { time: '00:25 - 00:32', visual: 'ظهور العرض والضمان بوضوح + زر إجراء مضيء.', audio: `ابعت كلمة "جاهز" أو اضغط الزر وشوف الفرق بنفسك بدون مخاطرة.` }
      ],
      copy: `بصراحة من غير تجميل:\n${emotionObj.humanMoment}\n\n${cleanProduct} مش أرخص اختيار قدامك، ومش مناسب لأي حد بيدور على حاجة تمشّي الحال وخلاص.\n\nهو معمول تحديداً لـ ${target} اللي تعبوا من (${cleanPain}) وقرروا يحلوا الموضوع من جذوره.\n\nبدل الكلام الإعلاني المكرر، إحنا بننقل المخاطرة كلها علينا:\n✅ ${irresistibleOffer}\n\nلو ده اللي بتدور عليه، اضغط دلوقتي وابدأ الخطوة الأولى.`,
      cta: 'اكتشف إذا كان مناسب لك الآن',
      whyItWorks: `مبني على دراسة إليوت أرونسون (1966) ومنهج بيرنباخ: الاعتراف الصادق بعيب متوقع يعطّل رادار الشك في الدماغ ويرفع تصديق الضمان والميزة.`
    },
    {
      id: 'ad-2',
      title: `الحملة 2 (${equationResult.runnerUp.shortName}): الخسارة الصامتة + المشهد الحسي`,
      angleTag: `الوصيف بالمعادلة (${equationResult.runnerUp.score}/100) • كانمان وأوجيلفي`,
      trigger: PSYCH_TRIGGERS[1],
      neuroScore: 92,
      format: formatLabel,
      hook: `"كل أسبوع بتأجل فيه حل (${cleanPain})، إنت حرفياً بتدفع تمنه من غير ما تاخد فاتورة!"`,
      storyboard: [
        { time: '00:00 - 00:03', visual: 'كسر نمط بصري: شاشة مقسومة (يمين: الوضع الحالي المرهق / يسار: عداد وقت وتكلفة) + صوت نقرة ساعة حاد.', audio: `أغلب الناس فاكرة إن تأجيل حل (${cleanPain}) بيوفر فلوس.. الحقيقة العكس تماماً.` },
        { time: '00:03 - 00:14', visual: `تجسيد حسي ملموس لتكلفة المشكلة يومياً في حياة (${target}).`, audio: `كل يوم بيعدي وإنت عايش مع (${cleanPain}) بيستهلك من وقتك وثقتك وأعصابك أكتر بكتير من تمن الحل نفسه.` },
        { time: '00:14 - 00:26', visual: `استعراض (${cleanProduct}) وهو ينهي المشكلة عملياً في خطوة واضحة وبسيطة.`, audio: `عشان كده صممنا ${cleanProduct} بطريقة تخليك توصل للنتيجة من غير ما تضيع شهور في التجربة، ومعاك: ${irresistibleOffer}.` },
        { time: '00:26 - 00:32', visual: 'شاشة نظيفة بالعرض والضمان فقط.', audio: `وقف النزيف ده النهارده.. اضغط تحت واحجز خطوتك.` }
      ],
      copy: `أخطر خسارة هي اللي مابتوصلكش فيها فاتورة!\n\nلو إنت من ${target}، فإنت عارف كويس قد إيه (${cleanPain}) بيسرق منك فرص وراحة بال كل يوم.\n\nالخبر الحلو؟ مفيش داعي تكمل في نفس الدائرة.\nمع ${cleanProduct}، بتاخد طريق مختصر ومجرب — والأهم:\n🛡️ ${irresistibleOffer}\n\nجرب بنفسك وخلي النتيجة هي اللي تحكم.`,
      cta: 'أوقف الخسارة وجرّب بضمان كامل',
      whyItWorks: 'مبني على أبحاث كانمان وتفيرسكي (1979): الخوف من الخسارة المستمرة أقوى بـ 2.5x من إغراء المكسب، مما يدفع المتردد لاتخاذ قرار فوري.'
    },
    {
      id: 'ad-3',
      title: 'الحملة 3 (شوارتز + زيجارنيك): الدائرة المفتوحة وكسر البديهية',
      angleTag: 'حلقة زيجارنيك + الحبل المخملي • أعلى نسبة إكمال مشاهدة',
      trigger: PSYCH_TRIGGERS[2],
      neuroScore: 95,
      format: formatLabel,
      hook: `"السبب الحقيقي إن (${cleanPain}) لسه مكمل معاك.. هو نفس النصيحة اللي الكل بيقولهالك!"`,
      storyboard: [
        { time: '00:00 - 00:04', visual: 'حركة كاميرا مفاجئة أو كتابة جملة مشطوبة: "انسى الطريقة القديمة".', audio: `الغريب إن الناس اللي بتعاني من (${cleanPain}) مش كسالى.. هما بس بيستخدموا النصيحة الغلط.` },
        { time: '00:04 - 00:15', visual: 'مقارنة بصرية سريعة بين الطريقة التقليدية المعقدة والآلية الجديدة البسيطة.', audio: `الكل بيقولك تعمل نفس الحاجات القديمة، لكن الحقيقة إن ${cleanProduct} بيقلب المعادلة تماماً في خطوة واحدة مختلفة.` },
        { time: '00:15 - 00:25', visual: 'تطبيق الحبل المخملي: تحديد واضح لمن يستفيد فعلاً.', audio: `لو إنت فعلاً من ${target} وجاهز تغير النتيجة بجد، عملنالك ${irresistibleOffer}.` },
        { time: '00:25 - 00:30', visual: 'كارت ختامي بسيط مع رقم/زر واضح.', audio: `اضغط الزر وشوف الفكرة الكاملة قبل ما نغلق الدفعة الحالية.` }
      ],
      copy: `ليه معظم الحلول اللي جربتها عشان (${cleanPain}) وقفت في النص؟\n\nالسر مش في المجهود.. السر في الميكانيزم نفسه!\nبدل ما تعيد نفس المحاولة بنتيجة مكررة، ${cleanProduct} اتبنى مخصوص لـ ${target} بطريقة بتعكس القاعدة القديمة.\n\nوعشان تثق من اللحظة الأولى:\n⚡ ${irresistibleOffer}\n\nشوف التفاصيل بنفسك واحكم بعينك.`,
      cta: 'شاهد الآلية الجديدة الآن',
      whyItWorks: 'دمج تأثير زيجارنيك (إبقاء السؤال معلقاً في الذاكرة العاملة) مع قاعدة شوارتز لمستوى الوعي يجبر العقل على إكمال الإعلان.'
    }
  ];

  return {
    meta: {
      product: cleanProduct,
      audience: target,
      pain: cleanPain,
      offer: irresistibleOffer,
      platform,
      awareness: awarenessObj,
      generatedAt: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
    },
    equationResult,
    nineSquares,
    ads
  };
}

function buildAdPrompt(input, equationResult) {
  return `أنت أذكى خبير إعلانات وعلم نفس تسويقي في العالم، وتعمل بنظام "تسويقي في صفحة" المبني على دراسات حقيقية وخبرات أفضل 20 خبيراً في التسويق الحديث.
نتيجة المعادلة الرياضية لاختيار المدرسة الأنسب لهذا الطلب هي:
- المدرسة الفائزة: ${equationResult.winner.name} (${equationResult.winner.score}/100) — المرجع: ${equationResult.winner.sources}
- المدرسة الوصيفة: ${equationResult.runnerUp.name} (${equationResult.runnerUp.score}/100)

ممنوع تماماً استخدام أي عبارات مكررة أو كليشيهات مثل: ${BLACKLISTED_CLICHES.join('، ')}.
بيانات المستخدم:
- المنتج/الخدمة: ${input.product}
- الجمهور: ${input.audience}
- الألم/المشكلة: ${input.pain}
- العرض/الضمان: ${input.offer}
- المنصة: ${input.platform}
- مستوى الوعي: ${input.awareness}
- الشعور الإنساني المطلوب: ${input.emotion || 'silent_shame'}

أعد النتيجة بصيغة JSON فقط بدون أي نص خارج الـ JSON بنفس هذا الهيكل:
{
  "ads": [
    {
      "title": "...",
      "angleTag": "...",
      "neuroScore": 95,
      "hook": "...",
      "copy": "...",
      "cta": "...",
      "whyItWorks": "..."
    }
  ]
}
ولّد 3 إعلانات عربية قوية جداً وجاهزة للنشر فوراً بلهجة طبيعية ذكية ومقنعة، كل إعلان يطبق المدرسة الفائزة والوصيفة بعمق ويحقن مشاعر إنسانية حقيقية.`;
}

function extractJsonObject(text) {
  const cleaned = text.replace(/```json|```/gi, '').trim();
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start === -1 || end === -1) throw new Error('لم يتم العثور على JSON صالح في رد النموذج');
  return JSON.parse(cleaned.slice(start, end + 1));
}

async function callSingleProvider(providerCfg, prompt) {
  const { provider, apiKey, model, baseUrl } = providerCfg;
  const key = (apiKey || '').trim();
  if (!key) throw new Error('مفتاح API فارغ');

  if (provider === 'gemini') {
    const mdl = (model || 'gemini-2.5-flash').trim();
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(mdl)}:generateContent?key=${encodeURIComponent(key)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: 'application/json', temperature: 0.9 }
        })
      }
    );
    if (!res.ok) throw new Error(`Gemini (${res.status})`);
    const data = await res.json();
    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!raw) throw new Error('رد فارغ من Gemini');
    return extractJsonObject(raw);
  }

  if (provider === 'anthropic') {
    const mdl = (model || 'claude-sonnet-4-20250514').trim();
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': key,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify({
        model: mdl,
        max_tokens: 2048,
        messages: [{ role: 'user', content: prompt }]
      })
    });
    if (!res.ok) throw new Error(`Claude (${res.status})`);
    const data = await res.json();
    const raw = data?.content?.[0]?.text;
    if (!raw) throw new Error('رد فارغ من Claude');
    return extractJsonObject(raw);
  }

  // OpenAI / OpenRouter / Groq / DeepSeek / أي Endpoint متوافق مع OpenAI
  const endpoint = (baseUrl || (provider === 'openrouter'
    ? 'https://openrouter.ai/api/v1/chat/completions'
    : 'https://api.openai.com/v1/chat/completions')).trim();
  const mdl = (model || (provider === 'openrouter' ? 'anthropic/claude-3.5-sonnet' : 'gpt-4o-mini')).trim();

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${key}`
    },
    body: JSON.stringify({
      model: mdl,
      temperature: 0.9,
      messages: [{ role: 'user', content: prompt }]
    })
  });
  if (!res.ok) throw new Error(`${provider} (${res.status})`);
  const data = await res.json();
  const raw = data?.choices?.[0]?.message?.content;
  if (!raw) throw new Error(`رد فارغ من ${provider}`);
  return extractJsonObject(raw);
}

/**
 * تجربة المزودين المضافين بالترتيب (Multi-API Fallback Chain)
 */
export async function enhanceWithConfiguredAPIs(providersList, input, equationResult) {
  const active = (providersList || []).filter(p => p.enabled !== false && p.apiKey && p.apiKey.trim());
  if (active.length === 0) return null;

  const prompt = buildAdPrompt(input, equationResult);
  const errors = [];

  for (const cfg of active) {
    try {
      const result = await callSingleProvider(cfg, prompt);
      if (Array.isArray(result?.ads) && result.ads.length > 0) {
        return { usedProvider: `${cfg.provider} (${cfg.model || 'default'})`, ads: result.ads };
      }
    } catch (err) {
      errors.push(`${cfg.provider}: ${err.message}`);
    }
  }
  throw new Error(errors.join(' | '));
}
