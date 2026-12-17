/**
 * All written content for "To Besmala" / "إلى بسملة".
 *
 * Every word here is original prose written for this project. No passage is
 * quoted from any copyrighted work; Russian authors are referenced by name only.
 *
 * Edit this file to change the writing — no component reads hard-coded copy.
 */

export type Lang = "ar" | "en" | "fr";

export const LANGS: readonly Lang[] = ["ar", "en", "fr"] as const;
export const DEFAULT_LANG: Lang = "ar";

export const LANG_LABELS: Record<Lang, string> = {
  ar: "AR",
  en: "EN",
  fr: "FR",
};

export const LANG_NAMES: Record<Lang, string> = {
  ar: "العربية",
  en: "English",
  fr: "Français",
};

export const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"] as const;

export const CHAPTER_IDS = [
  "beginning",
  "eyes",
  "mind",
  "russian",
  "contradiction",
  "letter",
  "question",
  "end",
] as const;

export type ChapterId = (typeof CHAPTER_IDS)[number];

export interface NavChapter {
  /** Short chapter name shown in the navigation. */
  title: string;
  /** Localised word for "chapter" + numeral, e.g. "CHAPTER III". */
  label: string;
}

export interface MindCard {
  index: string;
  title: string;
  reveal: string;
}

export interface BookSpread {
  title: string;
  paragraphs: string[];
}

export interface ContradictionPair {
  left: string;
  right: string;
  line: string;
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
  };
  ui: {
    menu: string;
    close: string;
    chapters: string;
    language: string;
    languageName: string;
    musicOn: string;
    musicOff: string;
    musicAria: string;
    page: string;
    previousPage: string;
    nextPage: string;
    skipToContent: string;
    cursorRead: string;
  };
  nav: NavChapter[];
  hero: {
    label: string;
    title: string;
    script: string;
    subtitle: string[];
    scroll: string;
  };
  intro: {
    label: string;
    title: string;
    kicker: string;
    paragraphs: string[];
    margin: string;
  };
  eyes: {
    label: string;
    title: string;
    statement: string[];
    body: string[];
    margin: string;
  };
  mind: {
    label: string;
    title: string;
    kicker: string;
    hint: string;
    cards: MindCard[];
  };
  book: {
    label: string;
    title: string;
    kicker: string;
    spreads: BookSpread[];
  };
  contradiction: {
    label: string;
    title: string;
    left: string;
    right: string;
    pairs: ContradictionPair[];
    closing: string;
  };
  letter: {
    label: string;
    title: string;
    salutation: string;
    paragraphs: string[];
    signoff: string;
    signature: string;
  };
  question: {
    label: string;
    title: string;
    intro: string;
    cta: string;
    letter: string[];
    yes: string;
    time: string;
    yesResponse: string[];
    timeResponse: string[];
    reset: string;
    autonomy: string;
  };
  final: {
    label: string;
    title: string;
    titleAfter: string;
    lines: string[];
    signature: string;
    dedication: string;
  };
  footer: {
    line: string;
    year: string;
  };
  easterEgg: {
    equation: string;
    lines: string[];
    dismiss: string;
  };
}

/* ------------------------------------------------------------------ */
/*                               ARABIC                                */
/* ------------------------------------------------------------------ */

const ar: SiteContent = {
  meta: {
    title: "إلى بسملة",
    description: "رسالةٌ رقمية في ثمانية فصول، كُتبت لشخصٍ واحد.",
  },
  ui: {
    menu: "الفصول",
    close: "إغلاق",
    chapters: "الفهرس",
    language: "اللغة",
    languageName: "العربية",
    musicOn: "شغّلي الأجواء",
    musicOff: "أعيدي الصمت",
    musicAria: "التحكّم في الموسيقى المحيطة",
    page: "صفحة",
    previousPage: "الصفحة السابقة",
    nextPage: "الصفحة التالية",
    skipToContent: "تخطّي إلى المحتوى",
    cursorRead: "اقرئي",
  },
  nav: [
    { title: "البداية", label: "الفصل الأول" },
    { title: "عيناها", label: "الفصل الثاني" },
    { title: "عقلها", label: "الفصل الثالث" },
    { title: "فصلٌ روسي", label: "الفصل الرابع" },
    { title: "التناقض", label: "الفصل الخامس" },
    { title: "الرسالة", label: "الفصل السادس" },
    { title: "السؤال", label: "الفصل السابع" },
    { title: "النهاية", label: "الفصل الثامن" },
  ],
  hero: {
    label: "الفصل الأول",
    title: "إلى بسملة",
    script: "إلى بسملة",
    subtitle: [
      "بعض الأشخاص يدخلون حياتنا كلحظات،",
      "والبعض الآخر يصبح فصلًا منها.",
    ],
    scroll: "انزلي لتقرئي",
  },
  intro: {
    label: "الفصل الأول — البداية",
    title: "لماذا أنتِ؟",
    kicker: "مقدّمة",
    paragraphs: [
      "لا أملك إجابة بسيطة. وربما لهذا السبب أكتب لكِ بدل أن أجيب.",
      "أستطيع أن أقول إنكِ جميلة، وسيكون هذا صحيحًا، ولن يفسّر شيئًا. الجمال هو الجملة الأولى في كتاب: يجعلكِ تفتحينه، لكنه ليس السبب الذي يُبقيكِ مستيقظًا حتى ينطفئ المصباح.",
      "ما جعلني أواصل القراءة هو طريقتكِ في التفكير. فيكِ فضولٌ من طرازٍ قديم: تريدين أن تعرفي كيف تنكسر الدول، ولماذا تُقرَّر الحروب في غرفٍ بعيدة عن ميدان القتال، وكم تكلّف المعاهدةُ أولئك الذين لم يوقّعوا عليها قط.",
      "أنتِ تقرئين التاريخ لا كقائمةِ تواريخ، بل كجدالٍ طويل حول ما يقبل الناس أن يفعلوه ببعضهم، وما يرفضون.",
      "وتحملين أناقةً لا تُعلن عن نفسها؛ ثم يبقى فيكِ شيءٌ لم أستطع تسميته بعد: هدوءٌ يتصرّف كبابٍ مغلق في بيتٍ أودّ أن أعرفه.",
      "إذًا، لماذا أنتِ؟ لأنكِ أوّل شخصٍ جعلني عقلُه أرغب في أن أكون أكثر دقّةً، وأكثر صدقًا.",
    ],
    margin: "لا يُكتب هذا كي يُعجب، بل كي يكون دقيقًا.",
  },
  eyes: {
    label: "الفصل الثاني",
    title: "عيناها",
    statement: [
      "هناك عيون جميلة،",
      "وهناك عيون تجعلكِ تعيدين التفكير في معنى الجمال نفسه.",
    ],
    body: [
      "شبّه الشعراء القدامى مثل هذه العيون بعيني غزال، لا لشكلها، بل ليقظتها: نظرةُ كائنٍ ينتبه إلى كل شيء ولا يملكه أحد.",
      "هذا ما في نظرتكِ: انتباهٌ قبل أن يكون جمالًا. أنتِ لا تنظرين إلى الأشياء، أنتِ تقرئينها.",
      "ولهذا لا تُوصف عيناكِ وصفًا جيدًا؛ فالوصف يحتاج إلى شيءٍ ساكن، وما فيهما لا يسكن.",
    ],
    margin: "الغزال: يقظةٌ لا يملكها أحد.",
  },
  mind: {
    label: "الفصل الثالث",
    title: "عقلها",
    kicker: "أربع بطاقات، وأربع ملاحظات",
    hint: "المسي البطاقة لتُكشَف",
    cards: [
      {
        index: "٠١",
        title: "العقل",
        reveal:
          "هي لا تكتفي بالإجابات، بل تسأل لماذا وُجد السؤال أصلًا.",
      },
      {
        index: "٠٢",
        title: "الفضول",
        reveal:
          "فضولها ليس جوعًا إلى المعلومات، بل إلى شكل الأشياء: من المستفيد، ومن الصامت، وما الذي حُذف من السجل.",
      },
      {
        index: "٠٣",
        title: "الأناقة",
        reveal:
          "الأناقة عندها ضبطٌ للنفس: لا تقول أكثر مما تعني، ولا أقلّ مما تؤمن به.",
      },
      {
        index: "٠٤",
        title: "الأسئلة",
        reveal:
          "تسأل ذلك النوع من الأسئلة الذي يُنهي حوارًا، ويبدأ فكرةً تدوم أيامًا.",
      },
    ],
  },
  book: {
    label: "الفصل الرابع",
    title: "فصلٌ روسي",
    kicker: "كتابٌ مفتوح على صفحتين",
    spreads: [
      {
        title: "لماذا الروس",
        paragraphs: [
          "قلتِ مرّةً إنكِ تقرئين الأدب الروسي، وقد فكّرت في هذه الجملة أكثر مما ينبغي أن أعترف به.",
          "تلك الكتب طويلة لأنها ترفض الكذبة المهذّبة القائلة إن الإنسان يمكن أن يُختصر. تمنح شخصيةً واحدة ثلاثمئة صفحة قبل أن تسمح لنا بالحكم عليها، ثم تسحب الحكم من أيدينا.",
          "دوستويفسكي، تولستوي، تشيخوف: رجالٌ مختلفون تجمعهم شبهةٌ واحدة، وهي أنّ حقيقة الإنسان ليست أبدًا أوّل ما يقوله عن نفسه.",
        ],
      },
      {
        title: "التناقض بوصفه منهجًا",
        paragraphs: [
          "في تلك الروايات يستطيع المرء أن يكون قاسيًا يوم الثلاثاء وقدّيسًا يوم الخميس، ولا يعتذر المؤلف عن أيٍّ من اليومين.",
          "هذا ليس ارتباكًا، بل دقّة. السلطة والحرب والإيمان والمال والحبّ تُختبر كلّها في الشخص نفسه وفي الوقت نفسه، ولا يخرج أحدٌ من الاختبار كما دخله.",
          "والحرية هناك ليست احتفالًا؛ إنها ثقلٌ يوضع في يد من لم يطلبه، ثم تصير الحكاية كلّها: ماذا سيفعل به.",
        ],
      },
      {
        title: "الشتاء، ولماذا يشبهكِ",
        paragraphs: [
          "شتاؤهم ليس زينة، بل هو الحالة الصادقة: بردٌ طويل يُجبر الناس على أن يقرّروا فيمَ يؤمنون فعلًا.",
          "والوحدة في تلك الصفحات ليست حزنًا، بل الغرفة التي يُصنع فيها المعنى قبل أن يُسمح لأحدٍ بالدخول.",
          "ولعلّ هذا ما جعل حبّكِ لتلك الكتب لا يفاجئني: فيكِ الغريزة نفسها. لا تريدين الرواية المريحة، بل الصحيحة، حتى لو كانت أغلى ثمنًا.",
        ],
      },
    ],
  },
  contradiction: {
    label: "الفصل الخامس",
    title: "التناقض",
    left: "الفتاة التي أراها",
    right: "الإنسانة التي أريد أن أعرفها",
    pairs: [
      {
        left: "الجمال",
        right: "العقل",
        line: "الأول هو ما انتبهت إليه، والثاني هو سبب بقائي.",
      },
      {
        left: "الصمت",
        right: "الأسئلة",
        line: "صمتكِ يشبه صمت المكتبات: ممتلئ.",
      },
      {
        left: "الأناقة",
        right: "التمرّد",
        line: "تُبقين صوتكِ منخفضًا وموقفكِ غير قابل للمساومة.",
      },
      {
        left: "التاريخ",
        right: "المستقبل",
        line: "تدرسين ما تقرّر سلفًا، وترفضين أن يُقرّر عنكِ.",
      },
      {
        left: "الحرب",
        right: "السلام",
        line: "تفهمين العنف جيدًا إلى حدّ أن لا رومانسية لديكِ تجاهه.",
      },
      {
        left: "القوة",
        right: "الرقّة",
        line: "قويّةٌ بطريقةٍ لا تحتاج إلى ضعف أحد.",
      },
    ],
    closing: "الناس ليسوا صفحتين متقابلتين، لكنهم يُقرأون هكذا أحيانًا.",
  },
  letter: {
    label: "الفصل السادس",
    title: "الرسالة",
    salutation: "بسملة،",
    paragraphs: [
      "أكتب إليكِ كما كان الناس يكتبون قديمًا: على مهل، وعلى افتراضِ أنّ للكلمات ثمنًا ما زال يُدفع.",
      "لن أتظاهر بأنّ هذه رسالة صغيرة. كان الأسهل أن أصمت وأحتفظ بأمانِ البقاء مجرّد شخصٍ تتحدّثين معه؛ لكنّ الصمت لا يكون أنيقًا إلا حين لا يوجد شيء صحيح يُقال، وليست هذه حالي.",
      "إليكِ ما أعرفه: لم يبدأ اهتمامي بكِ لأنكِ جميلة. بدأ لأنكِ جميلة، ثم تبيّن أنّ الجمال أقلّ ما فيكِ إثارةً للاهتمام. عقلكِ هو ما جعل الجمال يبقى في الذاكرة.",
      "أنتِ تفكّرين بالأسئلة. يعنيكِ التاريخ والسياسة والحروب، لا بوصفها مشهدًا، بل لأنكِ تريدين أن تفهمي ما الذي يصير إليه الناس تحت الضغط. قليلون هم الفضوليون بصدق؛ والفضول الحقيقي شكلٌ من أشكال الشجاعة، لأنه يقبل أن تكلّفه الإجابةُ يقينًا كان يحبّه.",
      "لا أعرف ماذا كتب المستقبل. قرأت ما يكفي لأرتاب بكلّ من يدّعي معرفته؛ فالقرن مليءٌ برجالٍ واثقين كانوا مخطئين في كل شيء.",
      "لذلك لن أفرض نهايةً على شيءٍ لم يكد يبدأ. لا أريد وعدًا يُنتزع منكِ؛ الوعد تحت الضغط ليس وعدًا بل استسلامًا، ولا حاجة لي بشيءٍ لم تختاريه بحرّية.",
      "لكنّني أعرف شيئًا واحدًا بوضوح: أريد أن أعرفكِ أكثر. لا النسخة المرتّبة للعالم، بل النسخة الحقيقية بتناقضاتها، وأيامها الثقيلة، وآرائها التي لم تُلطّفيها إرضاءً لأحد.",
      "أريد أن أمنح هذا فرصةً حقيقية: على مهل، وبصدق، ودون مسرح. وإن سمحت الحياة، أودّ أن يصير شيئًا ذا معنى؛ شيئًا يُبنى لا شيئًا يُعلَن.",
      "وإن قرّرتِ غير ذلك، فسيُحترم قراركِ احترامًا كاملًا، بلا جدال وبلا محاولةٍ ثانية للإقناع. لا أحد مدينٌ لأحدٍ بعاطفة، وهذا ليس تهديدًا بالانسحاب، بل هو شكل الاحترام حين يكون حقيقيًا.",
      "ومهما كان جوابكِ، فأنا ممتنٌّ أنّ العالم رُتِّب على نحوٍ سمح لي بأن أتحدّث إليكِ أصلًا.",
    ],
    signoff: "كُتبت ليلًا، وقُرئت مرّةً أخرى في الصباح، وأُرسلت رغم ذلك.",
    signature: "CL4Y",
  },
  question: {
    label: "الفصل السابع",
    title: "السؤال",
    intro: "لديّ سؤال لكِ يا بسملة.",
    cta: "افتحي الرسالة",
    letter: [
      "أنا لا أعرف ماذا سيكتب المستقبل، ولا أريد أن أفرض عليه نهايةً من الآن.",
      "لكنني أعرف شيئًا واحدًا:",
      "أريد أن أكون قريبًا منكِ، أن أعرفكِ أكثر، وأن أعطي هذه العلاقة فرصةً حقيقية.",
      "إذا كان قلبكِ يشعر بشيءٍ مشابه…",
      "فهل تسمحين لي أن أكون أكثر من مجرّد شخصٍ تتحدّثين معه؟",
      "ربما نبدأ بشيءٍ جميل، ونترك للأيام أن تخبرنا إن كان يمكن أن نصبح يومًا شريكين في الحياة.",
    ],
    yes: "نعم — لنرَ إلى أين يمضي هذا",
    time: "أحتاج بعض الوقت",
    yesResponse: ["إذن ربما…", "من هنا يبدأ فصلنا الأول."],
    timeResponse: [
      "خذي كل الوقت الذي تحتاجينه.",
      "بعض الإجابات تستحق الانتظار.",
    ],
    reset: "أغلقي الرسالة",
    autonomy: "لا يوجد جوابٌ صحيح هنا؛ يوجد جوابكِ فقط.",
  },
  final: {
    label: "الفصل الثامن",
    title: "النهاية",
    titleAfter: "النهاية؟",
    lines: ["ربما هذه ليست النهاية.", "ربما هي مجرّد الصفحة الأولى."],
    signature: "— CL4Y",
    dedication: "إلى بسملة.",
  },
  footer: {
    line: "كُتبت في مكانٍ ما بين سؤالٍ وإجابة.",
    year: "لا تاريخ لها — إنما ليل",
  },
  easterEgg: {
    equation: "٢ + ٢ = ٤",
    lines: [
      "أحيانًا تكون الحقيقة بسيطة،",
      "والعالم هو الذي يحاول أن يجعلها معقّدة.",
    ],
    dismiss: "اضغطي للإغلاق",
  },
};

/* ------------------------------------------------------------------ */
/*                               ENGLISH                               */
/* ------------------------------------------------------------------ */

const en: SiteContent = {
  meta: {
    title: "To Besmala",
    description: "A digital letter in eight chapters, written for one person.",
  },
  ui: {
    menu: "Chapters",
    close: "Close",
    chapters: "Contents",
    language: "Language",
    languageName: "English",
    musicOn: "Play the atmosphere",
    musicOff: "Return to silence",
    musicAria: "Ambient sound control",
    page: "Page",
    previousPage: "Previous page",
    nextPage: "Next page",
    skipToContent: "Skip to content",
    cursorRead: "Read",
  },
  nav: [
    { title: "The Beginning", label: "Chapter I" },
    { title: "Her Eyes", label: "Chapter II" },
    { title: "Her Mind", label: "Chapter III" },
    { title: "A Russian Chapter", label: "Chapter IV" },
    { title: "The Contradiction", label: "Chapter V" },
    { title: "The Letter", label: "Chapter VI" },
    { title: "The Question", label: "Chapter VII" },
    { title: "The End", label: "Chapter VIII" },
  ],
  hero: {
    label: "Chapter I",
    title: "To Besmala",
    script: "إلى بسملة",
    subtitle: [
      "Some people enter our lives as moments.",
      "Others become chapters.",
    ],
    scroll: "Scroll to read",
  },
  intro: {
    label: "Chapter I — The Beginning",
    title: "Why You?",
    kicker: "Introduction",
    paragraphs: [
      "I don’t have a simple answer. Perhaps that is exactly why I am writing to you instead of answering.",
      "I could say you are beautiful, and it would be true, and it would explain nothing. Beauty is the first sentence of a book: it makes you open it. It is not the reason anyone stays awake until the lamp burns low.",
      "What kept me reading was the way you think. You are curious in a way that is almost old-fashioned — you want to know how countries break, why wars are decided in rooms far from the fighting, what a treaty really costs the people who never signed it.",
      "You read history not as a list of dates, but as a long argument about what people are willing to do to one another, and what they refuse.",
      "You carry an elegance that never announces itself. And then there is something I still cannot name: a quiet in you that behaves like a closed door in a house I would like to know.",
      "So — why you? Because you are the first person whose mind made me want to be more precise, and more honest.",
    ],
    margin: "This is not written to impress. It is written to be accurate.",
  },
  eyes: {
    label: "Chapter II",
    title: "Her Eyes",
    statement: [
      "Some eyes are beautiful.",
      "Yours make beauty itself difficult to define.",
    ],
    body: [
      "The old poets compared such eyes to a gazelle’s — not for their shape, but for their alertness: the look of a creature that notices everything and belongs to no one.",
      "That is what is in your gaze: attention before it is beauty. You do not look at things. You read them.",
      "Which is why your eyes are described badly by everyone who tries. Description needs something that holds still, and what is in them does not.",
    ],
    margin: "The gazelle: alertness that belongs to no one.",
  },
  mind: {
    label: "Chapter III",
    title: "Her Mind",
    kicker: "Four cards, four notes",
    hint: "Hover or tap to reveal",
    cards: [
      {
        index: "01",
        title: "The Mind",
        reveal:
          "She does not simply accept answers. She asks what made the question exist.",
      },
      {
        index: "02",
        title: "The Curiosity",
        reveal:
          "Her curiosity is not hunger for facts, but for the shape of things: who benefits, who stays silent, what was left out of the record.",
      },
      {
        index: "03",
        title: "The Elegance",
        reveal:
          "Elegance, in her, is restraint: she never says more than she means, and never less than she believes.",
      },
      {
        index: "04",
        title: "The Questions",
        reveal:
          "She asks the kind of question that ends a conversation and begins a thought that lasts for days.",
      },
    ],
  },
  book: {
    label: "Chapter IV",
    title: "A Russian Chapter",
    kicker: "A book, open at two pages",
    spreads: [
      {
        title: "Why the Russians",
        paragraphs: [
          "You told me once that you read Russian novels. I have thought about that sentence more than I should admit.",
          "Those books are long because they refuse the polite lie that a person can be summarised. They give a character three hundred pages before they allow us to judge them — and then they take the judgement back.",
          "Dostoevsky, Tolstoy, Chekhov: different men with one shared suspicion — that the truth about a human being is never the first thing they say about themselves.",
        ],
      },
      {
        title: "Contradiction as a method",
        paragraphs: [
          "In those novels a person can be cruel on Tuesday and holy on Thursday, and the author apologises for neither day.",
          "That is not confusion. It is accuracy. Power, war, faith, money, love — all of it is tested inside the same person at the same time, and no one leaves the test as they entered it.",
          "Freedom, there, is never a celebration. It is a weight handed to someone who did not ask for it, and the whole story becomes what they do with it.",
        ],
      },
      {
        title: "Winter, and why it suits you",
        paragraphs: [
          "Their winter is not decoration. It is the honest condition: a long cold in which people are forced to decide what they actually believe.",
          "And loneliness, in those pages, is not sadness. It is the room where meaning is made, before anyone else is allowed in.",
          "Perhaps that is why it did not surprise me that you love these books. You have the same instinct: you don’t want the comfortable version. You want the true one, even when it costs more.",
        ],
      },
    ],
  },
  contradiction: {
    label: "Chapter V",
    title: "The Contradiction",
    left: "The girl I see",
    right: "The person I want to know",
    pairs: [
      {
        left: "Beauty",
        right: "Mind",
        line: "The first is what I noticed. The second is why I stayed.",
      },
      {
        left: "Silence",
        right: "Questions",
        line: "You are quiet the way a library is quiet: full.",
      },
      {
        left: "Elegance",
        right: "Rebellion",
        line: "You keep your voice low and your position uncompromising.",
      },
      {
        left: "History",
        right: "Future",
        line: "You study what has already been decided, and refuse to be decided.",
      },
      {
        left: "War",
        right: "Peace",
        line: "You understand violence well enough to have no romance about it.",
      },
      {
        left: "Strength",
        right: "Tenderness",
        line: "You are strong in a way that requires no one else to be weak.",
      },
    ],
    closing:
      "People are not two facing pages. But sometimes that is how they are read.",
  },
  letter: {
    label: "Chapter VI",
    title: "The Letter",
    salutation: "Besmala,",
    paragraphs: [
      "I am writing this the way people used to write: slowly, and on the assumption that words still cost something.",
      "I will not pretend this is a small message. It would be easier to stay quiet and keep the safety of being merely someone you talk to. But silence is only elegant when there is nothing true to say, and that is not my situation.",
      "Here is what I know. My interest did not begin because you are beautiful. It began because you are beautiful — and then beauty turned out to be the least interesting thing about you. Your mind is what made it memorable.",
      "You think in questions. History, politics, wars matter to you not as spectacle but because you want to understand what people become under pressure. Very few people are honestly curious. Real curiosity is a form of courage: it accepts that the answer may cost you a belief you were fond of.",
      "I don’t know what the future has written. I have read enough to distrust anyone who claims otherwise; the century is full of confident men who were wrong about everything.",
      "So I will not force an ending onto something that has barely begun. I don’t want a promise extracted from you. A promise given under pressure is not a promise, it is a surrender, and I have no use for anything you did not choose freely.",
      "But I know one thing clearly: I want to know you more. Not the version arranged for the world — the actual one, with its contradictions, its heavy days, its opinions you have softened for no one.",
      "I want to give this a real chance. Slowly, honestly, without theatre. If life allows it, I would like it to become something meaningful — something built rather than declared.",
      "And if you decide otherwise, that decision will be respected completely: no argument, no second attempt to persuade you. Nobody owes anyone an emotion. This is not a threat of withdrawal; it is what respect looks like when it is real.",
      "Whatever you answer, I am glad the world was arranged in such a way that I got to talk to you at all.",
    ],
    signoff: "Written at night, read again in the morning, and sent anyway.",
    signature: "CL4Y",
  },
  question: {
    label: "Chapter VII",
    title: "The Question",
    intro: "I have a question for you, Besmala.",
    cta: "Open the letter",
    letter: [
      "I do not know what the future will write, and I do not want to force an ending onto it now.",
      "But I know one thing:",
      "I want to be close to you, to know you more, and to give this a real chance.",
      "If your heart feels something similar…",
      "would you allow me to be more than someone you simply talk to?",
      "Perhaps we begin with something beautiful, and let the days tell us whether we could one day become partners in life.",
    ],
    yes: "Yes — let’s see where this goes",
    time: "I need time",
    yesResponse: ["Then perhaps…", "this is where our first chapter begins."],
    timeResponse: [
      "Take all the time you need.",
      "Some answers are worth waiting for.",
    ],
    reset: "Close the letter",
    autonomy: "There is no correct answer here. There is only yours.",
  },
  final: {
    label: "Chapter VIII",
    title: "The End",
    titleAfter: "The End?",
    lines: ["Perhaps this is not the end.", "Perhaps it is simply the first page."],
    signature: "— CL4Y",
    dedication: "To Besmala.",
  },
  footer: {
    line: "Written somewhere between a question and an answer.",
    year: "Undated — it was night",
  },
  easterEgg: {
    equation: "2 + 2 = 4",
    lines: [
      "Sometimes the truth is simple.",
      "It is the world that tries to make it complicated.",
    ],
    dismiss: "Click to close",
  },
};

/* ------------------------------------------------------------------ */
/*                                FRENCH                               */
/* ------------------------------------------------------------------ */

const fr: SiteContent = {
  meta: {
    title: "À Besmala",
    description: "Une lettre numérique en huit chapitres, écrite pour une seule personne.",
  },
  ui: {
    menu: "Chapitres",
    close: "Fermer",
    chapters: "Sommaire",
    language: "Langue",
    languageName: "Français",
    musicOn: "Jouer l’atmosphère",
    musicOff: "Revenir au silence",
    musicAria: "Contrôle du son d’ambiance",
    page: "Page",
    previousPage: "Page précédente",
    nextPage: "Page suivante",
    skipToContent: "Aller au contenu",
    cursorRead: "Lire",
  },
  nav: [
    { title: "Le Commencement", label: "Chapitre I" },
    { title: "Ses Yeux", label: "Chapitre II" },
    { title: "Son Esprit", label: "Chapitre III" },
    { title: "Un Chapitre Russe", label: "Chapitre IV" },
    { title: "La Contradiction", label: "Chapitre V" },
    { title: "La Lettre", label: "Chapitre VI" },
    { title: "La Question", label: "Chapitre VII" },
    { title: "La Fin", label: "Chapitre VIII" },
  ],
  hero: {
    label: "Chapitre I",
    title: "À Besmala",
    script: "إلى بسملة",
    subtitle: [
      "Certaines personnes entrent dans nos vies comme des instants.",
      "D’autres en deviennent un chapitre.",
    ],
    scroll: "Faites défiler pour lire",
  },
  intro: {
    label: "Chapitre I — Le Commencement",
    title: "Pourquoi toi ?",
    kicker: "Introduction",
    paragraphs: [
      "Je n’ai pas de réponse simple. C’est peut-être précisément pour cela que je t’écris au lieu de répondre.",
      "Je pourrais dire que tu es belle : ce serait vrai, et cela n’expliquerait rien. La beauté est la première phrase d’un livre — elle donne envie de l’ouvrir. Elle n’est pas la raison pour laquelle on veille jusqu’à ce que la lampe faiblisse.",
      "Ce qui m’a fait continuer la lecture, c’est ta façon de penser. Tu as une curiosité presque d’un autre siècle : tu veux savoir comment les pays se brisent, pourquoi les guerres se décident dans des pièces loin des combats, ce qu’un traité coûte réellement à ceux qui ne l’ont jamais signé.",
      "Tu lis l’histoire non comme une liste de dates, mais comme une longue dispute sur ce que les gens acceptent de se faire les uns aux autres, et ce qu’ils refusent.",
      "Tu portes une élégance qui ne s’annonce jamais. Et il reste en toi quelque chose que je ne sais pas encore nommer : un silence qui se comporte comme une porte fermée dans une maison que j’aimerais connaître.",
      "Alors, pourquoi toi ? Parce que tu es la première personne dont l’esprit m’a donné envie d’être plus précis, et plus honnête.",
    ],
    margin: "Ceci n’est pas écrit pour plaire, mais pour être juste.",
  },
  eyes: {
    label: "Chapitre II",
    title: "Ses Yeux",
    statement: [
      "Certains yeux sont beaux.",
      "Les tiens rendent la beauté elle-même difficile à définir.",
    ],
    body: [
      "Les anciens poètes comparaient de tels yeux à ceux d’une gazelle — non pour leur forme, mais pour leur vigilance : le regard d’un être qui remarque tout et n’appartient à personne.",
      "C’est ce qu’il y a dans ton regard : de l’attention avant d’être de la beauté. Tu ne regardes pas les choses, tu les lis.",
      "C’est pourquoi tes yeux sont mal décrits par tous ceux qui essaient : décrire exige quelque chose d’immobile, et ce qui les habite ne tient pas en place.",
    ],
    margin: "La gazelle : une vigilance qui n’appartient à personne.",
  },
  mind: {
    label: "Chapitre III",
    title: "Son Esprit",
    kicker: "Quatre cartes, quatre notes",
    hint: "Survolez ou touchez pour révéler",
    cards: [
      {
        index: "01",
        title: "L’Esprit",
        reveal:
          "Elle ne se contente pas des réponses. Elle demande ce qui a fait exister la question.",
      },
      {
        index: "02",
        title: "La Curiosité",
        reveal:
          "Sa curiosité n’est pas une faim de faits, mais de la forme des choses : qui en profite, qui se tait, ce qu’on a retiré du registre.",
      },
      {
        index: "03",
        title: "L’Élégance",
        reveal:
          "Chez elle, l’élégance est une retenue : elle ne dit jamais plus qu’elle ne pense, ni moins qu’elle ne croit.",
      },
      {
        index: "04",
        title: "Les Questions",
        reveal:
          "Elle pose ce genre de question qui met fin à une conversation et commence une pensée qui dure des jours.",
      },
    ],
  },
  book: {
    label: "Chapitre IV",
    title: "Un Chapitre Russe",
    kicker: "Un livre, ouvert sur deux pages",
    spreads: [
      {
        title: "Pourquoi les Russes",
        paragraphs: [
          "Tu m’as dit un jour que tu lisais les romans russes. J’ai pensé à cette phrase plus que je ne devrais l’avouer.",
          "Ces livres sont longs parce qu’ils refusent le mensonge poli selon lequel une personne peut se résumer. Ils accordent trois cents pages à un personnage avant de nous permettre de le juger — puis ils nous reprennent le jugement.",
          "Dostoïevski, Tolstoï, Tchekhov : des hommes différents, une même suspicion — la vérité d’un être humain n’est jamais la première chose qu’il dit de lui-même.",
        ],
      },
      {
        title: "La contradiction comme méthode",
        paragraphs: [
          "Dans ces romans, on peut être cruel le mardi et saint le jeudi, et l’auteur ne s’excuse d’aucun des deux jours.",
          "Ce n’est pas de la confusion, c’est de l’exactitude. Le pouvoir, la guerre, la foi, l’argent, l’amour : tout est éprouvé dans la même personne en même temps, et personne ne sort de l’épreuve tel qu’il y est entré.",
          "La liberté, là-bas, n’est jamais une fête. C’est un poids remis à quelqu’un qui ne l’a pas demandé, et toute l’histoire devient : qu’en fera-t-il.",
        ],
      },
      {
        title: "L’hiver, et pourquoi il te ressemble",
        paragraphs: [
          "Leur hiver n’est pas un décor. C’est la condition honnête : un long froid où les gens sont forcés de décider ce qu’ils croient vraiment.",
          "Et la solitude, dans ces pages, n’est pas de la tristesse. C’est la pièce où le sens se fabrique, avant qu’on n’y laisse entrer quiconque.",
          "C’est peut-être pour cela que ton amour de ces livres ne m’a pas surpris. Tu as le même instinct : tu ne veux pas la version confortable, tu veux la vraie, même quand elle coûte davantage.",
        ],
      },
    ],
  },
  contradiction: {
    label: "Chapitre V",
    title: "La Contradiction",
    left: "La fille que je vois",
    right: "La personne que je veux connaître",
    pairs: [
      {
        left: "Beauté",
        right: "Esprit",
        line: "La première est ce que j’ai remarqué. Le second, la raison pour laquelle je suis resté.",
      },
      {
        left: "Silence",
        right: "Questions",
        line: "Tu es silencieuse comme une bibliothèque est silencieuse : pleine.",
      },
      {
        left: "Élégance",
        right: "Révolte",
        line: "Tu gardes la voix basse et la position intransigeante.",
      },
      {
        left: "Histoire",
        right: "Avenir",
        line: "Tu étudies ce qui a déjà été décidé, et tu refuses qu’on décide de toi.",
      },
      {
        left: "Guerre",
        right: "Paix",
        line: "Tu comprends assez bien la violence pour n’en avoir aucune romance.",
      },
      {
        left: "Force",
        right: "Douceur",
        line: "Tu es forte d’une manière qui n’exige la faiblesse de personne.",
      },
    ],
    closing:
      "Les gens ne sont pas deux pages qui se font face. Mais c’est parfois ainsi qu’on les lit.",
  },
  letter: {
    label: "Chapitre VI",
    title: "La Lettre",
    salutation: "Besmala,",
    paragraphs: [
      "Je t’écris comme on écrivait autrefois : lentement, et en supposant que les mots coûtent encore quelque chose.",
      "Je ne prétendrai pas que ceci est un petit message. Il serait plus facile de me taire et de garder la sécurité de n’être qu’une personne à qui tu parles. Mais le silence n’est élégant que lorsqu’il n’y a rien de vrai à dire, et ce n’est pas mon cas.",
      "Voici ce que je sais. Mon intérêt n’a pas commencé parce que tu es belle. Il a commencé parce que tu es belle — puis la beauté s’est révélée être ce qu’il y a de moins intéressant chez toi. C’est ton esprit qui l’a rendue mémorable.",
      "Tu penses par questions. L’histoire, la politique, les guerres t’importent non comme spectacle, mais parce que tu veux comprendre ce que deviennent les gens sous la pression. Très peu de gens sont honnêtement curieux. La vraie curiosité est une forme de courage : elle accepte que la réponse puisse te coûter une conviction à laquelle tu tenais.",
      "Je ne sais pas ce que l’avenir a écrit. J’ai assez lu pour me méfier de quiconque prétend le savoir ; le siècle est plein d’hommes sûrs d’eux qui se trompaient sur tout.",
      "Je n’imposerai donc pas de fin à quelque chose qui a à peine commencé. Je ne veux pas d’une promesse arrachée. Une promesse donnée sous pression n’est pas une promesse, c’est une reddition, et je n’ai que faire de ce que tu n’aurais pas choisi librement.",
      "Mais je sais une chose avec clarté : je veux te connaître davantage. Non pas la version arrangée pour le monde, mais la vraie — avec ses contradictions, ses jours lourds, ses opinions que tu n’as adoucies pour personne.",
      "Je veux donner à cela une vraie chance. Lentement, honnêtement, sans théâtre. Si la vie le permet, j’aimerais que cela devienne quelque chose qui ait du sens : quelque chose qui se construit plutôt qu’il ne se déclare.",
      "Et si tu en décides autrement, cette décision sera respectée entièrement : sans discussion, sans seconde tentative de te convaincre. Personne ne doit à personne une émotion. Ce n’est pas une menace de retrait ; c’est à quoi ressemble le respect quand il est réel.",
      "Quelle que soit ta réponse, je suis heureux que le monde ait été agencé de telle sorte que j’aie pu, tout simplement, te parler.",
    ],
    signoff: "Écrite la nuit, relue au matin, et envoyée malgré tout.",
    signature: "CL4Y",
  },
  question: {
    label: "Chapitre VII",
    title: "La Question",
    intro: "J’ai une question pour toi, Besmala.",
    cta: "Ouvrir la lettre",
    letter: [
      "Je ne sais pas ce que l’avenir écrira, et je ne veux pas lui imposer une fin dès maintenant.",
      "Mais je sais une chose :",
      "je veux être près de toi, te connaître davantage, et donner à cela une vraie chance.",
      "Si ton cœur ressent quelque chose de semblable…",
      "m’autoriserais-tu à être plus qu’une personne à qui tu parles ?",
      "Peut-être commencerons-nous par quelque chose de beau, en laissant aux jours le soin de nous dire si nous pourrions un jour devenir des partenaires de vie.",
    ],
    yes: "Oui — voyons où cela nous mène",
    time: "J’ai besoin de temps",
    yesResponse: ["Alors peut-être…", "c’est ici que commence notre premier chapitre."],
    timeResponse: [
      "Prends tout le temps qu’il te faut.",
      "Certaines réponses méritent qu’on les attende.",
    ],
    reset: "Fermer la lettre",
    autonomy: "Il n’y a pas de bonne réponse ici. Il n’y a que la tienne.",
  },
  final: {
    label: "Chapitre VIII",
    title: "La Fin",
    titleAfter: "La Fin ?",
    lines: [
      "Ce n’est peut-être pas la fin.",
      "C’est peut-être simplement la première page.",
    ],
    signature: "— CL4Y",
    dedication: "À Besmala.",
  },
  footer: {
    line: "Écrit quelque part entre une question et une réponse.",
    year: "Sans date — c’était la nuit",
  },
  easterEgg: {
    equation: "2 + 2 = 4",
    lines: [
      "Parfois la vérité est simple.",
      "C’est le monde qui essaie de la compliquer.",
    ],
    dismiss: "Cliquez pour fermer",
  },
};

export const besmalaContent: Record<Lang, SiteContent> = { ar, en, fr };

export function getContent(lang: Lang): SiteContent {
  return besmalaContent[lang] ?? besmalaContent[DEFAULT_LANG];
}

/** The language used for the facing (translated) page of the Russian book. */
export function facingLang(lang: Lang): Exclude<Lang, "ar"> {
  return lang === "ar" ? "en" : lang;
}
