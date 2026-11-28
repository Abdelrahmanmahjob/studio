export type FaqLocale = "en" | "ar";

export type FaqItem = {
  id: string;
  question: Record<FaqLocale, string>;
  answer: Record<FaqLocale, string>;
};

/** Keep localized FAQ copy here so the Homepage accordion stays easy to update. */
export const FAQ_ITEMS = [
  {
    id: "studio-services",
    question: {
      en: "What kind of photography and film work can I ask about?",
      ar: "ما أنواع التصوير والأفلام التي يمكنني الاستفسار عنها؟",
    },
    answer: {
      en: "The studio’s current services include commercial and product photography, fashion and portrait photography, events and weddings, film and video production, and creative direction with post-production.",
      ar: "تشمل خدمات الاستوديو الحالية التصوير التجاري وتصوير المنتجات، وتصوير الأزياء والبورتريه، والفعاليات والأعراس، وإنتاج الأفلام والفيديو، والتوجيه الإبداعي وما بعد الإنتاج.",
    },
  },
  {
    id: "product-photography",
    question: {
      en: "How do you approach commercial and product photography?",
      ar: "كيف تتعاملون مع التصوير التجاري وتصوير المنتجات؟",
    },
    answer: {
      en: "The visual direction can be shaped around the product’s form, material, purpose, and intended use. Sharing a brief and a few visual references helps define a suitable approach.",
      ar: "يمكن صياغة التوجه البصري حول شكل المنتج وخامته وغايته وطريقة استخدام صوره. تساعد مشاركة موجز العمل وبعض المراجع البصرية على تحديد أسلوب مناسب.",
    },
  },
  {
    id: "event-coverage",
    question: {
      en: "Can I enquire about event or wedding coverage?",
      ar: "هل يمكنني الاستفسار عن تغطية الفعاليات أو الأعراس؟",
    },
    answer: {
      en: "Yes. Include the event type, date or date range, location, and the moments you would like captured. The requested coverage can then be discussed against the event brief.",
      ar: "نعم. أرسل نوع الفعالية وتاريخها أو نطاقه وموقعها واللحظات التي ترغب في توثيقها. بعد ذلك يمكن مناقشة التغطية المطلوبة وفق موجز الفعالية.",
    },
  },
  {
    id: "film-production",
    question: {
      en: "What should I share when asking about a film or video?",
      ar: "ما المعلومات المناسبة عند الاستفسار عن فيلم أو فيديو؟",
    },
    answer: {
      en: "A starting idea, audience, intended platforms, approximate length, and any existing script or references are useful. If some details are still open, describe what you know so far.",
      ar: "من المفيد مشاركة الفكرة الأولية والجمهور والمنصات المستهدفة والمدة التقريبية وأي نص أو مراجع متوفرة. وإن كانت بعض التفاصيل غير محددة بعد، اشرح ما تعرفه حالياً.",
    },
  },
  {
    id: "project-enquiry",
    question: {
      en: "How do I start a project enquiry?",
      ar: "كيف أبدأ الاستفسار عن مشروع؟",
    },
    answer: {
      en: "Use the project link below to outline your idea, goals, timing, and the kind of visual work you have in mind. This gives the studio a clear starting point for a conversation about the project.",
      ar: "استخدم رابط بدء المشروع أدناه لشرح الفكرة والأهداف والتوقيت ونوع العمل البصري الذي تفكر فيه. يمنح ذلك الاستوديو نقطة بداية واضحة لمناقشة المشروع.",
    },
  },
  {
    id: "creative-collaboration",
    question: {
      en: "Can I collaborate with the studio on the creative direction?",
      ar: "هل يمكنني التعاون مع الاستوديو في التوجه الإبداعي؟",
    },
    answer: {
      en: "Yes. Share your goals, audience, references, and any constraints. The creative direction can be discussed together before production details are settled.",
      ar: "نعم. شارك أهدافك وجمهورك والمراجع وأي قيود لديك. يمكن مناقشة التوجه الإبداعي معاً قبل تحديد تفاصيل الإنتاج.",
    },
  },
  {
    id: "requirements-deliverables",
    question: {
      en: "What project requirements and deliverables should I plan for?",
      ar: "ما متطلبات المشروع ومخرجاته التي ينبغي التخطيط لها؟",
    },
    answer: {
      en: "They depend on the project’s goals and intended use. It helps to mention formats, platforms, locations, timing, and any delivery requirements in the initial brief so the scope can be discussed clearly.",
      ar: "تختلف بحسب أهداف المشروع وطريقة استخدام مخرجاته. اذكر الصيغ والمنصات والمواقع والتوقيت وأي متطلبات للتسليم في الموجز الأولي حتى تتضح حدود العمل عند مناقشته.",
    },
  },
] as const satisfies readonly FaqItem[];
