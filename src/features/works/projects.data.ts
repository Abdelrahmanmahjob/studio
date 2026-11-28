import type { ServiceSlug } from "@/features/services/services.data";

export type ProjectLocale = "en" | "ar";
export type ProjectImage = {
  src: string;
  width: number;
  height: number;
  alt: Record<ProjectLocale, string>;
  composition: "wide" | "landscape" | "portrait" | "square";
  position?: string;
};
export type ProjectStoryBlock =
  | { type: "paragraph"; text: Record<ProjectLocale, string> }
  | { type: "pullQuote"; text: Record<ProjectLocale, string> }
  | { type: "image"; image: ProjectImage };

export type ProjectCopy = {
  title: string;
  category: string;
  description: string;
  intro: string;
  overview: string;
  concept: string;
  contribution: string;
  temporaryNotice: string;
  seoTitle: string;
  seoDescription: string;
};

export type Project = {
  slug: string;
  displayOrder: number;
  status: "placeholder" | "published";
  services: readonly ServiceSlug[];
  copy: Record<ProjectLocale, ProjectCopy>;
  coverImage: ProjectImage;
  gallery: readonly ProjectImage[];
  heroVideo?: { src: string; poster?: string; caption?: Record<ProjectLocale, string> };
  client?: string;
  year?: number;
  story?: readonly ProjectStoryBlock[];
};

const TEMP_EN = "Illustrative demo content only. The project, client, date, images, and film below are sample data created to preview the complete portfolio layout; replace them before publishing as real work.";
const TEMP_AR = "محتوى تجريبي توضيحي فقط. المشروع والعميل والتاريخ والصور والفيلم أدناه بيانات نموذجية لمعاينة المعرض كاملاً؛ يرجى استبدالها قبل عرضها كأعمال حقيقية.";

type CopyInput = Omit<ProjectCopy, "seoTitle" | "seoDescription" | "temporaryNotice">;

function copy(en: CopyInput, ar: CopyInput): Record<ProjectLocale, ProjectCopy> {
  return {
    en: {
      ...en,
      temporaryNotice: TEMP_EN,
      seoTitle: `${en.title} — Creative Studio`,
      seoDescription: en.description,
    },
    ar: {
      ...ar,
      temporaryNotice: TEMP_AR,
      seoTitle: `${ar.title} — كريتيف ستوديو`,
      seoDescription: ar.description,
    },
  };
}

function image(
  src: string,
  width: number,
  height: number,
  alt: Record<ProjectLocale, string>,
  composition: ProjectImage["composition"],
  position?: string,
): ProjectImage {
  return { src, width, height, alt, composition, position };
}

export const PROJECTS = [
  {
    slug: "portrait-study",
    displayOrder: 1,
    status: "placeholder" as Project["status"],
    services: ["fashion-portrait-lifestyle"],
    copy: copy(
      { title: "Portrait in Colour", category: "Portrait photography", description: "A demo portrait concept built around expressive colour, sculpted light, and a close, human frame.", intro: "An illustrative portrait story exploring how colour and light can shape a person’s presence in the frame.", overview: "This sample case study imagines a short portrait session that moves between saturated colour and softer shadow. Every detail is demo content, created to show how a finished project page can tell a visual story.", concept: "Use a restrained palette of cyan and magenta as opposing sources, then let the subject’s expression become the quiet center of the composition.", contribution: "Demo studio role: mood direction, portrait lighting, still-image capture, and a cohesive colour treatment." },
      { title: "بورتريه بالألوان", category: "تصوير البورتريه", description: "فكرة بورتريه تجريبية تتمحور حول الألوان التعبيرية والضوء المنحوت والإطار الإنساني القريب.", intro: "حكاية بورتريه توضيحية تستكشف كيف يشكّل اللون والضوء حضور الشخص داخل الإطار.", overview: "يتخيل هذا المثال جلسة بورتريه قصيرة تنتقل بين الألوان المشبعة والظلال الهادئة. جميع التفاصيل تجريبية، وهدفها توضيح طريقة سرد قصة بصرية في صفحة مشروع مكتملة.", concept: "استخدام درجتي السماوي والأرجواني كمصدرين متقابلين للضوء، مع جعل تعبير الشخصية مركزاً هادئاً للتكوين.", contribution: "دور الاستوديو التجريبي: توجيه الأجواء، وإضاءة البورتريه، والتصوير الثابت، ومعالجة لونية متناسقة." },
    ),
    coverImage: image("/images/service-5.avif", 4734, 3000, { en: "Portrait lit with expressive coloured light; temporary portfolio image.", ar: "صورة شخصية بإضاءة لونية معبّرة؛ صورة مؤقتة للمعرض." }, "landscape", "center 36%"),
    gallery: [image("/images/service-5.avif", 4734, 3000, { en: "Demo portrait close-up in colourful light.", ar: "لقطة بورتريه تجريبية قريبة بإضاءة ملونة." }, "wide", "center 30%"), image("/images/service-3.avif", 1024, 559, { en: "Demo studio lighting and camera setup for portrait photography.", ar: "إعداد تجريبي للكاميرا والإضاءة لتصوير البورتريه." }, "landscape"), image("/images/service-6.webp", 1200, 670, { en: "Demo detail of a camera prepared for a studio shoot.", ar: "تفصيل تجريبي لكاميرا جاهزة للتصوير في الاستوديو." }, "square")],
    heroVideo: { src: "/videos/hero-showreel.mp4", poster: "/images/service-5.avif", caption: { en: "Demo reel placeholder: replace with a portrait film approved for this project.", ar: "فيلم تجريبي مؤقت: يُستبدل بفيلم بورتريه معتمد لهذا المشروع." } }, client: "Demo client · Portrait Studio", year: 2025,
    story: [{ type: "paragraph", text: { en: "Demo story beat: a single key light establishes the mood, while small shifts in gaze and posture bring variation to the portrait series.", ar: "تفصيل حكائي تجريبي: يحدد مصدر ضوء رئيسي واحد الأجواء، فيما تضيف التغييرات البسيطة في النظرات والوقفة تنوعاً إلى سلسلة البورتريه." } }, { type: "pullQuote", text: { en: "A portrait can hold a whole atmosphere in one glance. (Demo copy)", ar: "قد تختصر النظرة أجواءً كاملة في بورتريه واحد. (نص تجريبي)" } }],
  },
  {
    slug: "gathered-moments",
    displayOrder: 2,
    status: "placeholder" as Project["status"],
    services: ["events-weddings"],
    copy: copy(
      { title: "Gathered Moments", category: "Celebration photography", description: "A demo family celebration story shaped around connection, natural gestures, and the warmth of being together.", intro: "An illustrative celebration session focused on the unplanned gestures that make a gathering feel personal.", overview: "This sample project follows a family gathering from quiet anticipation to shared laughter. The scenes and production notes are illustrative, not a record of a commissioned assignment.", concept: "Keep the camera close to the group and allow candid interactions to guide a gentle sequence of portraits.", contribution: "Demo studio role: simple scene planning, natural-light photography, and a warm, consistent edit." },
      { title: "لحظات تجمعنا", category: "تصوير الاحتفالات", description: "حكاية عائلية تجريبية تتمحور حول الترابط والعفوية ودفء اللقاء.", intro: "جلسة احتفال توضيحية تركز على اللحظات العفوية التي تمنح اللقاء طابعه الشخصي.", overview: "يتابع هذا المشروع النموذجي لقاءً عائلياً من الترقب الهادئ إلى الضحكات المشتركة. المشاهد وملاحظات الإنتاج توضيحية وليست توثيقاً لعمل تجاري حقيقي.", concept: "الاقتراب بالكاميرا من المجموعة وترك التفاعلات العفوية تقود تسلسلاً هادئاً من الصور.", contribution: "دور الاستوديو التجريبي: تخطيط بسيط للمشهد، وتصوير بالضوء الطبيعي، ومعالجة دافئة ومتناسقة." },
    ),
    coverImage: image("/images/service-7.jpg", 2048, 2560, { en: "Family sharing a festive moment; temporary portfolio image.", ar: "عائلة تشارك لحظة احتفالية؛ صورة مؤقتة للمعرض." }, "portrait", "center 48%"),
    gallery: [image("/images/service-7.jpg", 2048, 2560, { en: "Demo family portrait sharing a warm moment together.", ar: "بورتريه عائلي تجريبي يوثق لحظة دافئة معاً." }, "portrait", "center 38%"), image("/images/service-1.avif", 1024, 559, { en: "Demo storyboarding materials for a family celebration film.", ar: "مواد إعداد قصصي تجريبية لفيلم احتفال عائلي." }, "landscape"), image("/images/service-2.avif", 1024, 434, { en: "Demo film set prepared for a celebration scene.", ar: "موقع تصوير تجريبي مُعدّ لمشهد احتفالي." }, "wide")],
    heroVideo: { src: "/videos/hero-showreel.mp4", poster: "/images/service-7.jpg", caption: { en: "Demo reel placeholder: replace with an approved celebration film.", ar: "فيلم تجريبي مؤقت: يُستبدل بفيلم احتفال معتمد." } }, client: "Demo client · Gather Studio", year: 2025,
    story: [{ type: "paragraph", text: { en: "Demo story beat: portraits are interwoven with details of the setting to give the imagined gallery a sense of place.", ar: "تفصيل حكائي تجريبي: تتداخل الصور الشخصية مع تفاصيل المكان لتمنح المعرض المتخيل إحساساً بالموقع." } }, { type: "pullQuote", text: { en: "The smallest shared gestures often become the lasting memories. (Demo copy)", ar: "غالباً ما تصبح أبسط اللحظات المشتركة أكثر الذكريات بقاءً. (نص تجريبي)" } }],
  },
  {
    slug: "objects-in-the-light",
    displayOrder: 3,
    status: "placeholder" as Project["status"],
    services: ["commercial-product-photography"],
    copy: copy(
      { title: "Objects in the Light", category: "Product photography", description: "A demo product study exploring tactile surfaces, deliberate highlights, and a considered studio composition.", intro: "An illustrative product story that treats light as part of the object’s visual character.", overview: "This sample concept imagines a compact tabletop shoot with reflective surfaces and precise lighting. Product identity, objectives, and production details are demo content rather than claims about a real client.", concept: "Build a quiet stage for the object, using controlled reflections and a dark-to-light gradient to bring out its shape.", contribution: "Demo studio role: tabletop composition, lighting setup, product photography, and image finishing." },
      { title: "أشياء في الضوء", category: "تصوير المنتجات", description: "دراسة منتجات تجريبية تستكشف ملمس الأسطح واللمعات المدروسة والتكوين المتقن في الاستوديو.", intro: "حكاية منتجات توضيحية تتعامل مع الضوء كجزء من الشخصية البصرية للمنتج.", overview: "يتخيل هذا المفهوم جلسة تصوير مكتبية صغيرة بأسطح عاكسة وإضاءة دقيقة. هوية المنتج والأهداف وتفاصيل الإنتاج محتوى تجريبي وليست معلومات عن عميل حقيقي.", concept: "إنشاء مساحة هادئة حول المنتج باستخدام انعكاسات مضبوطة وتدرج من الظل إلى الضوء لإبراز شكله.", contribution: "دور الاستوديو التجريبي: تكوين المشهد المكتبي، وإعداد الإضاءة، وتصوير المنتج، وتجهيز الصور النهائية." },
    ),
    coverImage: image("/images/service-6.webp", 1200, 670, { en: "Camera and products arranged for a studio photograph; temporary portfolio image.", ar: "كاميرا ومنتجات ضمن إعداد تصوير في الاستوديو؛ صورة مؤقتة للمعرض." }, "landscape", "center 54%"),
    gallery: [image("/images/service-6.webp", 1200, 670, { en: "Demo camera and tabletop arrangement for a product shoot.", ar: "كاميرا وترتيب مكتبي تجريبي لتصوير المنتجات." }, "wide"), image("/images/service-3.avif", 1024, 559, { en: "Demo product photography lighting setup in a studio.", ar: "إعداد إضاءة تجريبي لتصوير المنتجات في الاستوديو." }, "landscape"), image("/images/service-1.avif", 1024, 559, { en: "Demo visual plan for a product image sequence.", ar: "خطة بصرية تجريبية لتسلسل صور منتج." }, "square")],
    heroVideo: { src: "/videos/hero-showreel.mp4", poster: "/images/service-6.webp", caption: { en: "Demo reel placeholder: replace with an approved product film.", ar: "فيلم تجريبي مؤقت: يُستبدل بفيلم منتج معتمد." } }, client: "Demo client · Objects Lab", year: 2025,
    story: [{ type: "paragraph", text: { en: "Demo story beat: one wider frame establishes the set, followed by close details that reveal material and finish.", ar: "تفصيل حكائي تجريبي: تؤسس لقطة واسعة للمشهد، ثم تكشف اللقطات القريبة الخامة والتشطيب." } }, { type: "pullQuote", text: { en: "Let the material lead; let the light do the explaining. (Demo copy)", ar: "دع الخامة تقود المشهد، واترك للضوء مهمة الشرح. (نص تجريبي)" } }],
  },
  {
    slug: "an-evening-to-remember",
    displayOrder: 4,
    status: "placeholder" as Project["status"],
    services: ["events-weddings"],
    copy: copy(
      { title: "An Evening to Remember", category: "Wedding photography", description: "A demo wedding visual story balancing the atmosphere of the venue with intimate details and candid celebration.", intro: "An illustrative evening celebration told through ambient light, small details, and shared moments.", overview: "This sample page imagines a wedding story moving from the venue’s broad atmosphere to close, personal moments. The event, people, and creative brief are placeholders for layout demonstration only.", concept: "Use the changing evening light as a visual thread, pairing wide frames of the setting with quieter human moments.", contribution: "Demo studio role: event coverage plan, still photography, and a cohesive visual sequence." },
      { title: "أمسية لا تُنسى", category: "تصوير الأعراس", description: "حكاية بصرية تجريبية لزفاف توازن بين أجواء المكان والتفاصيل الحميمة والاحتفال العفوي.", intro: "احتفال مسائي توضيحي يُروى عبر الضوء المحيط والتفاصيل الصغيرة واللحظات المشتركة.", overview: "تتخيل هذه الصفحة النموذجية حكاية زفاف تنتقل من أجواء المكان العامة إلى اللحظات الشخصية القريبة. الفعالية والأشخاص والموجز الإبداعي عناصر تجريبية للعرض فقط.", concept: "استخدام تغير ضوء المساء كخيط بصري، مع الجمع بين اللقطات الواسعة للمكان واللحظات الإنسانية الهادئة.", contribution: "دور الاستوديو التجريبي: خطة تغطية الفعالية، والتصوير الثابت، وتسلسل بصري متناسق." },
    ),
    coverImage: image("/images/service-8.jpg", 1000, 666, { en: "Wedding celebration beneath a canopy of lights; temporary portfolio image.", ar: "احتفال زفاف تحت أضواء متلألئة؛ صورة مؤقتة للمعرض." }, "landscape", "center 58%"),
    gallery: [image("/images/service-8.jpg", 1000, 666, { en: "Demo wedding celebration beneath evening lights.", ar: "احتفال زفاف تجريبي تحت أضواء المساء." }, "wide", "center 58%"), image("/images/service-7.jpg", 2048, 2560, { en: "Demo portrait representing a candid celebration moment.", ar: "بورتريه تجريبي يمثل لحظة احتفال عفوية." }, "portrait"), image("/images/service-2.avif", 1024, 434, { en: "Demo event film crew preparing a celebration scene.", ar: "فريق تصوير تجريبي يجهز مشهداً احتفالياً." }, "landscape")],
    heroVideo: { src: "/videos/hero-showreel.mp4", poster: "/images/service-8.jpg", caption: { en: "Demo reel placeholder: replace with a wedding film created for this project.", ar: "فيلم تجريبي مؤقت: يُستبدل بفيلم زفاف خاص بهذا المشروع." } }, client: "Demo client · Evening Stories", year: 2025,
    story: [{ type: "paragraph", text: { en: "Demo story beat: ambient venue light anchors the wide frames, while close details add rhythm between key moments.", ar: "تفصيل حكائي تجريبي: يربط الضوء المحيط بالمكان اللقطات الواسعة، وتضيف التفاصيل القريبة إيقاعاً بين اللحظات الرئيسية." } }, { type: "pullQuote", text: { en: "A celebration is remembered in atmosphere as much as in images. (Demo copy)", ar: "يُحفظ الاحتفال بأجوائه بقدر ما يُحفظ بصوره. (نص تجريبي)" } }],
  },
  {
    slug: "live-in-motion",
    displayOrder: 5,
    status: "placeholder" as Project["status"],
    services: ["film-video-production"],
    copy: copy(
      { title: "Live in Motion", category: "Live event film", description: "A demo live-event film concept built around movement, changing colour, and the pulse of a shared space.", intro: "An illustrative short-film concept that follows the energy moving through a live event.", overview: "This sample project demonstrates how an event-film page can combine a film preview with production notes and a visual sequence. The event and all project details are fictional demo content.", concept: "Let camera movement respond to the room’s rhythm, alternating energetic wide shots with brief close observations.", contribution: "Demo studio role: visual direction, event filming, edit rhythm, and a unified colour treatment." },
      { title: "الحدث في حركة", category: "أفلام الفعاليات", description: "فكرة فيلم فعاليات تجريبية تتمحور حول الحركة وتغير الألوان وإيقاع المكان المشترك.", intro: "فكرة فيلم قصير توضيحية تتبع الطاقة المتحركة في فعالية مباشرة.", overview: "يوضح هذا المشروع النموذجي كيف يمكن لصفحة فيلم فعالية أن تجمع معاينة الفيلم وملاحظات الإنتاج والتسلسل البصري. الفعالية وجميع تفاصيل المشروع محتوى تجريبي خيالي.", concept: "استجابة حركة الكاميرا لإيقاع المكان، بالتناوب بين اللقطات الواسعة الحيوية والملاحظات القريبة السريعة.", contribution: "دور الاستوديو التجريبي: التوجيه البصري، وتصوير الفعالية، وإيقاع المونتاج، ومعالجة لونية موحدة." },
    ),
    coverImage: image("/images/service-4.avif", 1024, 559, { en: "Camera capturing a colourful live event; temporary portfolio image.", ar: "كاميرا توثّق فعالية حيّة بألوان زاهية؛ صورة مؤقتة للمعرض." }, "wide", "center 50%"),
    gallery: [image("/images/service-4.avif", 1024, 559, { en: "Demo camera capturing a colourful live event.", ar: "كاميرا تجريبية توثق فعالية مباشرة بألوان زاهية." }, "wide"), image("/images/service-2.avif", 1024, 434, { en: "Demo film set with crew preparing to capture a live scene.", ar: "موقع تصوير تجريبي يستعد فيه الفريق لتوثيق مشهد مباشر." }, "landscape"), image("/images/service-1.avif", 1024, 559, { en: "Demo storyboard for a live event film sequence.", ar: "لوحة مشاهد تجريبية لتسلسل فيلم فعالية مباشرة." }, "square")],
    heroVideo: { src: "/videos/hero-showreel.mp4", poster: "/images/service-4.avif", caption: { en: "Demo reel placeholder: replace with a film from this event before publishing.", ar: "فيلم تجريبي مؤقت: يُستبدل بفيلم من هذه الفعالية قبل النشر." } }, client: "Demo client · Live Frame", year: 2025,
    story: [{ type: "paragraph", text: { en: "Demo story beat: establishing shots orient the viewer before the edit follows colour, movement, and the crowd’s shifting energy.", ar: "تفصيل حكائي تجريبي: تحدد اللقطات التأسيسية المكان قبل أن يتبع المونتاج اللون والحركة والطاقة المتغيرة للجمهور." } }, { type: "pullQuote", text: { en: "Find the rhythm already happening in the room. (Demo copy)", ar: "اكتشف الإيقاع الموجود بالفعل في المكان. (نص تجريبي)" } }],
  },
] as const satisfies readonly Project[];

export type ProjectSlug = (typeof PROJECTS)[number]["slug"];

export type RelatedProject = {
  id: string;
  title: string;
  category: string;
  placeholder: boolean;
  href: string;
  services: readonly ServiceSlug[];
  media: { kind: "image"; src: string; alt: string } | { kind: "video"; src: string; poster?: string };
};

export function getProjectBySlug(slug: string) {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getOrderedProjects() {
  return [...PROJECTS].sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getPublishedProjects() {
  return getOrderedProjects().filter((project) => project.status === "published");
}

export function getProjectCards(locale: ProjectLocale) {
  return getOrderedProjects().map((project) => ({
    id: project.slug,
    slug: project.slug,
    title: project.copy[locale].title,
    category: project.copy[locale].category,
    description: project.copy[locale].description,
    year: project.year,
    coverImage: project.coverImage,
    placeholder: project.status === "placeholder",
  }));
}

export function getRelatedProjectsForService(slug: string, locale: ProjectLocale = "en"): RelatedProject[] {
  return getOrderedProjects().filter((project) => project.services.some((service) => service === slug)).map((project) => ({
    id: project.slug,
    title: project.copy[locale].title,
    category: project.copy[locale].category,
    placeholder: project.status === "placeholder",
    href: `/${locale}/works/${project.slug}`,
    services: project.services,
    media: { kind: "image", src: project.coverImage.src, alt: project.coverImage.alt[locale] },
  }));
}
