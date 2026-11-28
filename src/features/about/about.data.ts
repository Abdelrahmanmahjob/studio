import { SERVICES, type ServiceLocale } from "@/features/services/services.data";
import { getOrderedProjects } from "@/features/works/projects.data";

export const ABOUT_COPY = {
  en: {
    metadataTitle: "About the Studio | Creative Studio",
    metadataDescription:
      "Meet Creative Studio: a photography and film production studio shaping ideas into visual stories.",
    heroEyebrow: "CREATIVE STUDIO / OUR POINT OF VIEW",
    heroHeading: "WE DON’T JUST CAPTURE MOMENTS. WE CREATE STORIES.",
    heroImageIndex: "01 / 05",
    heroDescription:
      "We are a creative photography and film production studio passionate about transforming ideas, emotions, and moments into meaningful visual experiences.",
    heroImageCaption: "A visual language, shaped one frame at a time.",
    storyEyebrow: "WHO WE ARE",
    storyHeading: "MORE THAN A STUDIO. A CREATIVE POINT OF VIEW.",
    storyDescription:
      "Creative Studio works across photography, filmmaking, advertising, and visual storytelling. We bring the idea, the image, and the feeling together—so every production has a point of view of its own.",
    storyAside: "Ideas become images. Images become feeling.",
    storyImageAlt: "Camera aperture study in the studio’s navy, cyan, magenta, and ivory palette.",
    storyCaption: "Light · Motion · Perspective",
    philosophyEyebrow: "THE WAY WE SEE",
    philosophyHeading: "EVERY FRAME HAS A REASON TO EXIST.",
    philosophyLead:
      "The story is already there. Our work is to find the perspective that lets it come into focus.",
    philosophyNotes: [
      { title: "Start with curiosity", body: "Look closer before deciding what the story should say." },
      { title: "Find its own perspective", body: "Let the idea guide the frame, the rhythm, and the light." },
      { title: "Care about the details", body: "Small choices give an image its clarity and feeling." },
      { title: "Make a human connection", body: "Create visuals that leave room for people to feel something." },
    ],
    valuesEyebrow: "WHAT GUIDES THE WORK",
    valuesHeading: "A FEW THINGS WE HOLD CLOSE.",
    values: ["Creativity", "Authenticity", "Attention to detail", "Innovation", "Visual excellence"],
    valuesNote: "These are creative principles—not claims about awards, scale, or history.",
    processEyebrow: "FROM FIRST THOUGHT TO FINAL FRAME",
    processHeading: "A CREATIVE APPROACH, BUILT AROUND THE IDEA.",
    processDescription:
      "A proposed way of working that adapts to each brief, from the first conversation to the final delivery.",
    process: [
      { title: "Discover", body: "Understand the idea, audience, and what the work needs to do." },
      { title: "Concept", body: "Shape a visual direction with a clear mood and point of view." },
      { title: "Create", body: "Bring the vision to life through photography and film." },
      { title: "Refine", body: "Edit and polish the details until the story feels cohesive." },
      { title: "Deliver", body: "Prepare the finished work for the places it needs to live." },
    ],
    capabilitiesEyebrow: "WHAT WE CAN CREATE",
    capabilitiesHeading: "ONE STUDIO. MANY WAYS TO TELL A STORY.",
    capabilitiesDescription:
      "Explore the creative disciplines that shape our work, each connected to its service details.",
    capabilityOpen: "Explore service",
    galleryEyebrow: "OUR WORLD IN FRAMES",
    galleryHeading: "VISUAL IDEAS, IN DIFFERENT LIGHT.",
    galleryDescription:
      "A look at the kinds of visual stories represented in our project collection. Demo entries are clearly identified until approved work is added.",
    galleryOpen: "Open project",
    demoLabel: "DEMO PROJECT",
    projectLabel: "PROJECT",
  },
  ar: {
    metadataTitle: "عن الاستوديو | كريتيف ستوديو",
    metadataDescription:
      "تعرّفوا على كريتيف ستوديو، استوديو للتصوير وإنتاج الأفلام يحوّل الأفكار إلى حكايات بصرية.",
    heroEyebrow: "كريتيف ستوديو / رؤيتنا",
    heroHeading: "لا نكتفي بتوثيق اللحظات، بل نصنع الحكايات.",
    heroImageIndex: "٠١ / ٠٥",
    heroDescription:
      "نحن استوديو إبداعي للتصوير وإنتاج الأفلام، نعمل على تحويل الأفكار والمشاعر واللحظات إلى تجارب بصرية ذات معنى.",
    heroImageCaption: "لغة بصرية تتشكل لقطة بعد أخرى.",
    storyEyebrow: "من نحن",
    storyHeading: "أكثر من استوديو؛ رؤية إبداعية خاصة.",
    storyDescription:
      "يعمل كريتيف ستوديو في التصوير وصناعة الأفلام والإعلانات والحكايات البصرية. نجمع الفكرة والصورة والإحساس، لتكون لكل إنتاج رؤيته الخاصة.",
    storyAside: "تصبح الأفكار صوراً، وتتحول الصور إلى إحساس.",
    storyImageAlt: "دراسة لفتحة عدسة الكاميرا بألوان الاستوديو: الكحلي والسماوي والفوشيا والعاجي.",
    storyCaption: "الضوء · الحركة · المنظور",
    philosophyEyebrow: "كيف نرى العالم",
    philosophyHeading: "لكل لقطة سبب يستحق أن تُروى من أجله.",
    philosophyLead:
      "الحكاية موجودة بالفعل. ومهمتنا أن نجد المنظور الذي يوضحها.",
    philosophyNotes: [
      { title: "نبدأ بالفضول", body: "نتأمل التفاصيل قبل أن نقرر ما الذي ينبغي للحكاية أن تقوله." },
      { title: "نبحث عن منظورها الخاص", body: "نترك للفكرة أن ترشد الإطار والإيقاع والضوء." },
      { title: "نهتم بالتفاصيل", body: "تمنح الخيارات الصغيرة الصورة وضوحها وإحساسها." },
      { title: "نصنع صلة إنسانية", body: "نصوغ صوراً تترك مساحة للناس كي يشعروا بها." },
    ],
    valuesEyebrow: "ما يوجّه عملنا",
    valuesHeading: "مبادئ نتمسك بها.",
    values: ["الإبداع", "الأصالة", "الاهتمام بالتفاصيل", "الابتكار", "التميّز البصري"],
    valuesNote: "هذه مبادئ إبداعية، وليست ادعاءات عن جوائز أو حجم أو تاريخ.",
    processEyebrow: "من الفكرة الأولى إلى اللقطة الأخيرة",
    processHeading: "منهج إبداعي يبدأ من الفكرة.",
    processDescription:
      "تصوّر مقترح للعمل يتكيف مع كل موجز، من الحوار الأول وحتى تسليم العمل النهائي.",
    process: [
      { title: "نكتشف", body: "نفهم الفكرة والجمهور وما ينبغي للعمل أن يحققه." },
      { title: "نبتكر المفهوم", body: "نرسم توجهاً بصرياً واضح الإحساس والرؤية." },
      { title: "نصنع", body: "نحوّل الرؤية إلى واقع عبر التصوير والأفلام." },
      { title: "نصقل", body: "نراجع التفاصيل وننقحها حتى تتماسك الحكاية." },
      { title: "نسلّم", body: "نجهز العمل النهائي للمنصات التي سيظهر فيها." },
    ],
    capabilitiesEyebrow: "ما يمكننا ابتكاره",
    capabilitiesHeading: "استوديو واحد، وطرق كثيرة لرواية الحكاية.",
    capabilitiesDescription:
      "اكتشفوا مجالاتنا الإبداعية، المرتبطة بتفاصيل كل خدمة.",
    capabilityOpen: "استكشف الخدمة",
    galleryEyebrow: "عالمنا في إطارات",
    galleryHeading: "أفكار بصرية بضوء مختلف.",
    galleryDescription:
      "لمحة عن أنواع الحكايات البصرية في مجموعة مشاريعنا. تظهر المشاريع التجريبية بوضوح إلى حين إضافة أعمال معتمدة.",
    galleryOpen: "استكشف المشروع",
    demoLabel: "مشروع تجريبي",
    projectLabel: "مشروع",
  },
} as const;

export function getAboutCapabilities(locale: ServiceLocale) {
  return SERVICES.map((service) => ({
    slug: service.slug,
    title: service.copy[locale].title,
    image: service.media.kind === "image" ? service.media : null,
    alt: service.copy[locale].mediaAlt,
  }));
}

export function getAboutProjects(locale: ServiceLocale) {
  return getOrderedProjects().slice(0, 4).map((project) => ({
    slug: project.slug,
    title: project.copy[locale].title,
    category: project.copy[locale].category,
    image: project.coverImage,
    isDemo: project.status === "placeholder",
  }));
}
