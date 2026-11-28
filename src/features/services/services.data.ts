export type ServiceLocale = "en" | "ar";

export type ServiceArtworkVariant =
  | "product"
  | "portrait"
  | "events"
  | "creative";

export type ServiceMedia =
  | { kind: "placeholder"; variant: ServiceArtworkVariant }
  | { kind: "image"; src: string; width: number; height: number };

export type ServiceContent = {
  title: string;
  shortDescription: string;
  intro: string;
  overview: string;
  capabilities: readonly string[];
  approachIntro: string;
  approachSteps: readonly { title: string; body: string }[];
  mediaAlt: string;
  mediaCaption: string;
  seoTitle: string;
  seoDescription: string;
};

export type ServiceDefinition = {
  slug: string;
  index: Record<ServiceLocale, string>;
  media: ServiceMedia;
  copy: Record<ServiceLocale, ServiceContent>;
};

export const SERVICES = [
  {
    slug: "commercial-product-photography",
    index: { en: "01", ar: "٠١" },
    media: {
      kind: "image",
      src: "/images/service-6.webp",
      width: 600,
      height: 750,
    },
    copy: {
      en: {
        title: "Commercial & Product Photography",
        shortDescription:
          "Build a clear product world with deliberate light and tactile detail.",
        intro:
          "Photography that brings form, material, and purpose into focus—shaping a visual language around the product and the story it needs to tell.",
        overview:
          "From a considered still life to a wider campaign, each frame is shaped around how a product feels, functions, and meets its audience. Light, surface, color, and composition work together to make the image clear and memorable.",
        capabilities: [
          "Product and still-life photography",
          "Campaign and brand imagery",
          "Studio and location setups",
          "Lighting and composition direction",
        ],
        approachIntro:
          "A focused process turns the brief into a coherent image language.",
        approachSteps: [
          {
            title: "Understand the object",
            body: "We define what matters most: form, finish, function, or feeling.",
          },
          {
            title: "Shape the light",
            body: "Surface, shadow, and color are considered as part of the composition.",
          },
          {
            title: "Refine the frame",
            body: "The final images are brought into a consistent visual set for their intended use.",
          },
        ],
        mediaAlt:
          "Abstract brand illustration representing product photography; temporary visual, not a client project.",
        mediaCaption: "Concept artwork · Replace with approved product imagery",
        seoTitle: "Commercial & Product Photography",
        seoDescription:
          "Product and commercial photography shaped around material, light, and a clear visual direction.",
      },
      ar: {
        title: "التصوير التجاري وتصوير المنتجات",
        shortDescription:
          "نبني عالماً بصرياً واضحاً للمنتج بضوء مدروس وتفاصيل ملموسة.",
        intro:
          "تصوير يبرز الشكل والخامة والغاية، ويصوغ لغة بصرية تنطلق من المنتج والحكاية التي يريد إيصالها.",
        overview:
          "من تصوير منتج منفرد إلى حملة متكاملة، تتشكل كل لقطة حول ملمس المنتج ووظيفته وطريقة وصوله إلى جمهوره. يعمل الضوء والسطح واللون والتكوين معاً لتقديم صورة واضحة ولا تُنسى.",
        capabilities: [
          "تصوير المنتجات والمشاهد الثابتة",
          "صور الحملات والهوية التجارية",
          "التصوير في الاستوديو أو الموقع",
          "توجيه الإضاءة والتكوين",
        ],
        approachIntro: "نحوّل الموجز إلى لغة صور متناسقة عبر خطوات مدروسة.",
        approachSteps: [
          {
            title: "فهم المنتج",
            body: "نحدد ما يستحق التركيز: الشكل أو الخامة أو الوظيفة أو الإحساس.",
          },
          {
            title: "تشكيل الضوء",
            body: "نوازن بين السطح والظل واللون ضمن التكوين البصري.",
          },
          {
            title: "صقل الإطار",
            body: "نجمع الصور النهائية في معالجة متناسقة تناسب الاستخدام المطلوب.",
          },
        ],
        mediaAlt:
          "رسم تجريدي من الهوية البصرية يمثّل تصوير المنتجات؛ صورة مؤقتة وليست مشروعاً لعميل.",
        mediaCaption: "تصوّر فني · يُستبدل بصور منتجات معتمدة",
        seoTitle: "التصوير التجاري وتصوير المنتجات",
        seoDescription:
          "تصوير تجاري وتصوير منتجات بتوجيه بصري يعتني بالخامة والضوء والتكوين.",
      },
    },
  },
  {
    slug: "fashion-portrait-lifestyle",
    index: { en: "02", ar: "٠٢" },
    media: {
      kind: "image",
      src: "/images/service-5.avif",
      width: 600,
      height: 750,
    },
    copy: {
      en: {
        title: "Fashion, Portrait & Lifestyle Photography",
        shortDescription:
          "Photograph people, style, and everyday gestures with a human point of view.",
        intro:
          "Portraits and lifestyle imagery built around presence, expression, and the details that make a frame feel personal.",
        overview:
          "We create a visual setting that gives people room to be themselves. From fashion-led compositions to relaxed lifestyle frames, direction, styling, and light work together to keep the imagery expressive and natural.",
        capabilities: [
          "Editorial and fashion portraits",
          "Personal and professional portraits",
          "Lifestyle and brand stories",
          "Creative direction and image finishing",
        ],
        approachIntro:
          "The strongest portrait begins with trust and a clear visual intention.",
        approachSteps: [
          {
            title: "Set the tone",
            body: "We align on mood, styling, location, and how the images should feel.",
          },
          {
            title: "Make room for expression",
            body: "Direction stays attentive and flexible as the moment unfolds.",
          },
          {
            title: "Shape the final story",
            body: "Selection and finishing bring the frames together without losing their character.",
          },
        ],
        mediaAlt:
          "Abstract brand illustration representing portrait photography; temporary visual, not a client project.",
        mediaCaption:
          "Concept artwork · Replace with approved portrait imagery",
        seoTitle: "Fashion, Portrait & Lifestyle Photography",
        seoDescription:
          "Expressive fashion, portrait, and lifestyle photography shaped around people and point of view.",
      },
      ar: {
        title: "تصوير الأزياء والبورتريه وأسلوب الحياة",
        shortDescription:
          "نصوّر الأشخاص والأسلوب واللحظات اليومية برؤية إنسانية.",
        intro:
          "صور بورتريه وأسلوب حياة تتمحور حول الحضور والتعبير والتفاصيل التي تمنح كل لقطة طابعاً شخصياً.",
        overview:
          "نهيئ مساحة بصرية تمنح الأشخاص فرصة الظهور بطبيعتهم. من تكوينات الأزياء إلى لقطات أسلوب الحياة العفوية، تتكامل الرؤية والتنسيق والضوء لتبقى الصور معبّرة وقريبة.",
        capabilities: [
          "صور الأزياء والتحرير البصري",
          "صور شخصية ومهنية",
          "قصص أسلوب الحياة والعلامات التجارية",
          "التوجيه الإبداعي والمعالجة النهائية",
        ],
        approachIntro: "تبدأ الصورة الشخصية القوية بالثقة وغاية بصرية واضحة.",
        approachSteps: [
          {
            title: "تحديد النبرة",
            body: "نتفق على الإحساس والتنسيق والموقع والطابع الذي نريده للصورة.",
          },
          {
            title: "مساحة للتعبير",
            body: "يبقى التوجيه مرناً ومنتبهاً لما يتشكل أمام العدسة.",
          },
          {
            title: "صياغة الحكاية النهائية",
            body: "يجمع الاختيار والمعالجة الصور مع الحفاظ على خصوصية كل لقطة.",
          },
        ],
        mediaAlt:
          "رسم تجريدي من الهوية البصرية يمثّل تصوير البورتريه؛ صورة مؤقتة وليست مشروعاً لعميل.",
        mediaCaption: "تصوّر فني · يُستبدل بصور شخصية معتمدة",
        seoTitle: "تصوير الأزياء والبورتريه وأسلوب الحياة",
        seoDescription:
          "تصوير أزياء وبورتريه وأسلوب حياة يعكس الأشخاص والتعبير والرؤية الخاصة.",
      },
    },
  },
  {
    slug: "events-weddings",
    index: { en: "03", ar: "٠٣" },
    media: {
      kind: "image",
      src: "/images/service-8.jpg",
      width: 600,
      height: 750,
    },
    copy: {
      en: {
        title: "Events & Wedding Photography",
        shortDescription:
          "Hold on to the atmosphere, gestures, and moments that give an occasion meaning.",
        intro:
          "Thoughtful event coverage that moves between the unfolding story and the small details people want to remember.",
        overview:
          "An occasion is more than its key moments. We pay attention to the atmosphere around them—the people, gestures, setting, and details—while working with care and discretion throughout the day.",
        capabilities: [
          "Wedding day photography",
          "Private and cultural celebrations",
          "Corporate and public events",
          "Edited image collections for sharing and keepsakes",
        ],
        approachIntro:
          "Preparation helps us stay present when the important moments happen.",
        approachSteps: [
          {
            title: "Learn the rhythm",
            body: "We understand the schedule, priorities, and moments that matter to you.",
          },
          {
            title: "Work with awareness",
            body: "We move respectfully through the event and stay attentive to what is unscripted.",
          },
          {
            title: "Bring the day together",
            body: "A considered edit captures the energy of the occasion from beginning to end.",
          },
        ],
        mediaAlt:
          "Abstract brand illustration representing event photography; temporary visual, not a client project.",
        mediaCaption: "Concept artwork · Replace with approved event imagery",
        seoTitle: "Events & Wedding Photography",
        seoDescription:
          "Event and wedding photography attentive to atmosphere, people, and meaningful moments.",
      },
      ar: {
        title: "تصوير المناسبات والأعراس",
        shortDescription:
          "نوثّق أجواء المناسبة وإيماءاتها ولحظاتها التي تستحق البقاء.",
        intro:
          "تغطية فوتوغرافية مدروسة تواكب الحكاية كما تجري وتلتقط التفاصيل التي يرغب الناس في تذكّرها.",
        overview:
          "المناسبة أكبر من لحظاتها الرئيسية. ننتبه إلى الأجواء المحيطة بها؛ الأشخاص والإيماءات والمكان والتفاصيل، مع العمل باحترام وهدوء طوال اليوم.",
        capabilities: [
          "تصوير يوم الزفاف",
          "المناسبات الخاصة والاحتفالات الثقافية",
          "الفعاليات المؤسسية والعامة",
          "مجموعات صور معدّة للمشاركة والاحتفاظ",
        ],
        approachIntro:
          "يساعدنا الاستعداد على الحضور الكامل عندما تأتي اللحظات المهمة.",
        approachSteps: [
          {
            title: "فهم إيقاع اليوم",
            body: "نتعرف إلى الجدول والأولويات واللحظات التي تعني لكم الكثير.",
          },
          {
            title: "تغطية واعية",
            body: "نتحرك باحترام بين الحضور ونبقى منتبهين لما يحدث بعفوية.",
          },
          {
            title: "جمع تفاصيل المناسبة",
            body: "تروي المعالجة المتأنية أجواء المناسبة من بدايتها إلى نهايتها.",
          },
        ],
        mediaAlt:
          "رسم تجريدي من الهوية البصرية يمثّل تصوير المناسبات؛ صورة مؤقتة وليست مشروعاً لعميل.",
        mediaCaption: "تصوّر فني · يُستبدل بصور مناسبات معتمدة",
        seoTitle: "تصوير المناسبات والأعراس",
        seoDescription:
          "تصوير مناسبات وأعراس يعتني بالأجواء والأشخاص واللحظات ذات المعنى.",
      },
    },
  },
  {
    slug: "film-video-production",
    index: { en: "04", ar: "٠٤" },
    media: {
      kind: "image",
      src: "/images/service-2.avif",
      width: 600,
      height: 750,
    },
    copy: {
      en: {
        title: "Film & Video Production",
        shortDescription:
          "Turn a clear idea into a moving image with rhythm, atmosphere, and intent.",
        intro:
          "From the first treatment to the final cut, we shape film and video around the people, places, and ideas at its center.",
        overview:
          "A strong production connects planning, camera, sound, and edit in service of one story. We work through the creative and practical decisions that make each film feel coherent, purposeful, and ready for its audience.",
        capabilities: [
          "Creative treatments and production planning",
          "Cinematography and on-location filming",
          "Interviews and brand films",
          "Editing, sound, color, and delivery formats",
        ],
        approachIntro:
          "Each stage builds on the last, keeping the story clear from brief to screen.",
        approachSteps: [
          {
            title: "Develop the idea",
            body: "We clarify the message, audience, format, and visual approach.",
          },
          {
            title: "Plan and produce",
            body: "A considered shoot plan brings people, location, and equipment together.",
          },
          {
            title: "Edit with intention",
            body: "Picture, sound, and finishing are shaped into a complete viewing experience.",
          },
        ],
        mediaAlt:
          "A film crew working together on a camera setup at a location.",
        mediaCaption: "Behind the camera · Production setup",
        seoTitle: "Film & Video Production",
        seoDescription:
          "Film and video production from creative treatment and filming through edit and delivery.",
      },
      ar: {
        title: "إنتاج الأفلام والفيديو",
        shortDescription:
          "نحوّل الفكرة الواضحة إلى صورة متحركة بإيقاع وأجواء وغاية.",
        intro:
          "من المعالجة الأولى إلى النسخة النهائية، نصوغ الفيلم حول الأشخاص والأماكن والأفكار التي تشكل قلبه.",
        overview:
          "يربط الإنتاج المتماسك بين التخطيط والتصوير والصوت والمونتاج لخدمة حكاية واحدة. نعمل على القرارات الإبداعية والعملية التي تمنح كل فيلم انسجاماً وغاية وتجعله جاهزاً لجمهوره.",
        capabilities: [
          "المعالجات الإبداعية وتخطيط الإنتاج",
          "التصوير السينمائي والتصوير في المواقع",
          "المقابلات وأفلام العلامات التجارية",
          "المونتاج والصوت وتصحيح الألوان وصيغ التسليم",
        ],
        approachIntro:
          "تبني كل مرحلة على ما قبلها لتبقى الحكاية واضحة من الموجز إلى الشاشة.",
        approachSteps: [
          {
            title: "تطوير الفكرة",
            body: "نوضح الرسالة والجمهور والصيغة والتوجه البصري.",
          },
          {
            title: "التخطيط والإنتاج",
            body: "تجمع خطة التصوير الأشخاص والموقع والمعدات ضمن رؤية واحدة.",
          },
          {
            title: "مونتاج بغاية واضحة",
            body: "تتكامل الصورة والصوت والمعالجة في تجربة مشاهدة مكتملة.",
          },
        ],
        mediaAlt: "فريق تصوير يعمل معاً على إعداد كاميرا في موقع تصوير.",
        mediaCaption: "خلف الكاميرا · تجهيز موقع تصوير",
        seoTitle: "إنتاج الأفلام والفيديو",
        seoDescription:
          "إنتاج الأفلام والفيديو من المعالجة الإبداعية والتصوير إلى المونتاج والتسليم.",
      },
    },
  },
  {
    slug: "creative-direction-post-production",
    index: { en: "05", ar: "٠٥" },
    media: {
      kind: "image",
      src: "/images/service-3.avif",
      width: 600,
      height: 750,
    },
    copy: {
      en: {
        title: "Creative Direction & Post-Production",
        shortDescription:
          "Give every visual a point of view, then carry it through to the final detail.",
        intro:
          "We connect concept, image-making, and finishing so the idea stays present in every frame and final format.",
        overview:
          "Creative direction gives a project a visual thread; post-production carries that thread across the finished work. Together, they help align references, tone, color, pacing, and image treatment from first thought to delivery.",
        capabilities: [
          "Concept development and visual research",
          "Moodboards and visual systems",
          "Photo retouching and image finishing",
          "Video edit, color, and final-format adaptation",
        ],
        approachIntro:
          "A clear visual principle makes creative decisions easier to carry through.",
        approachSteps: [
          {
            title: "Find the visual thread",
            body: "We translate the brief into references, tone, and a creative direction.",
          },
          {
            title: "Keep the work aligned",
            body: "Composition, color, and pace are reviewed against the agreed intention.",
          },
          {
            title: "Finish for its context",
            body: "The work is refined and prepared for the formats and places it will live.",
          },
        ],
        mediaAlt:
          "Abstract brand illustration representing a creative direction moodboard; temporary visual, not a client project.",
        mediaCaption:
          "Concept artwork · Replace with approved creative material",
        seoTitle: "Creative Direction & Post-Production",
        seoDescription:
          "Creative direction, visual research, retouching, editing, and post-production for image-led work.",
      },
      ar: {
        title: "التوجيه الإبداعي وما بعد الإنتاج",
        shortDescription:
          "نمنح الصورة رؤية واضحة ونحافظ عليها حتى أدق تفاصيلها النهائية.",
        intro:
          "نربط الفكرة بصناعة الصورة ومعالجتها النهائية ليبقى معناها حاضراً في كل إطار وصيغة.",
        overview:
          "يمنح التوجيه الإبداعي المشروع خيطاً بصرياً، وتحافظ المعالجة اللاحقة على هذا الخيط في العمل المكتمل. معاً، يساعدان على تنسيق المراجع والنبرة واللون والإيقاع ومعالجة الصورة من الفكرة الأولى حتى التسليم.",
        capabilities: [
          "تطوير الأفكار والبحث البصري",
          "لوحات الإلهام والأنظمة البصرية",
          "رتوش الصور والمعالجة النهائية",
          "مونتاج الفيديو وتصحيح الألوان وتهيئة الصيغ",
        ],
        approachIntro:
          "يساعد المبدأ البصري الواضح على استمرار القرارات الإبداعية بانسجام.",
        approachSteps: [
          {
            title: "اكتشاف الخيط البصري",
            body: "نحوّل الموجز إلى مراجع ونبرة وتوجه إبداعي واضح.",
          },
          {
            title: "الحفاظ على الانسجام",
            body: "نراجع التكوين واللون والإيقاع على ضوء الرؤية المتفق عليها.",
          },
          {
            title: "المعالجة وفق سياق العرض",
            body: "نصقل العمل ونجهزه للصيغ والمنصات التي سيظهر فيها.",
          },
        ],
        mediaAlt:
          "رسم تجريدي من الهوية البصرية يمثّل لوحة إلهام للتوجيه الإبداعي؛ صورة مؤقتة وليست مشروعاً لعميل.",
        mediaCaption: "تصوّر فني · يُستبدل بمواد إبداعية معتمدة",
        seoTitle: "التوجيه الإبداعي وما بعد الإنتاج",
        seoDescription:
          "التوجيه الإبداعي والبحث البصري والرتوش والمونتاج ومعالجة الأعمال البصرية.",
      },
    },
  },
] as const satisfies readonly ServiceDefinition[];

export type Service = (typeof SERVICES)[number];
export type ServiceSlug = Service["slug"];

export function getServiceBySlug(slug: string) {
  return SERVICES.find((service) => service.slug === slug);
}

export type ServiceSummary = {
  slug: string;
  index: string;
  title: string;
  description: string;
  media: ServiceMedia;
  mediaAlt: string;
  mediaCaption: string;
};

export function getServiceSummaries(locale: ServiceLocale): ServiceSummary[] {
  return SERVICES.map((service) => ({
    slug: service.slug,
    index: service.index[locale],
    title: service.copy[locale].title,
    description: service.copy[locale].shortDescription,
    media: service.media,
    mediaAlt: service.copy[locale].mediaAlt,
    mediaCaption: service.copy[locale].mediaCaption,
  }));
}
