// SAMPLE ARTICLES, to be replaced with the client's own.
// Each post's body lives in ./posts/{slug}/{locale}.mdx
export const POSTS = [
    {
      slug: "inside-the-craft-of-an-executive-chauffeur",
      date: "2026-12-12",
      category: "stories",
      minutes: 4,
      cover: { src: null, alt: "", label: "Chauffeur at the rear door" },
      title: {
        en: "Inside the quiet craft of an executive chauffeur",
        fr: "Dans les coulisses du métier discret de chauffeur exécutif",
        ar: "داخل الحرفة الهادئة للسائق التنفيذي",
      },
      excerpt: {
        en: "What makes a great executive chauffeur? Mostly the things you never see: preparation, timing and the judgement to stay quiet.",
        fr: "Qu’est-ce qui fait un grand chauffeur exécutif ? Surtout ce que l’on ne voit pas : la préparation, le sens du timing et le discernement de se taire.",
        ar: "ما الذي يصنع سائقاً تنفيذياً متميّزاً؟ غالباً ما لا تراه: الاستعداد، ودقة التوقيت، وحكمة الصمت.",
      },
    },
    {
      slug: "race-weekend-abu-dhabi-arriving-without-the-queue",
      date: "2026-11-28",
      category: "guides",
      minutes: 5,
      cover: { src: null, alt: "", label: "Helicopter over the circuit" },
      title: {
        en: "Race weekend in Abu Dhabi: arriving without the queue",
        fr: "Week-end de course à Abou Dhabi : arriver sans attendre",
        ar: "عطلة السباق في أبوظبي: وصول بلا انتظار",
      },
      excerpt: {
        en: "How to reach the circuit, the paddock and the after-parties without spending the weekend in traffic.",
        fr: "Comment rejoindre le circuit, le paddock et les soirées sans passer le week-end dans les embouteillages.",
        ar: "كيف تصل إلى الحلبة ومنطقة الصيانة والحفلات دون أن تقضي عطلتك في الزحام.",
      },
    },
    {
      slug: "art-week-dubai-moving-collectors-between-fairs",
      date: "2026-11-10",
      category: "guides",
      minutes: 4,
      cover: { src: null, alt: "", label: "Gallery evening" },
      title: {
        en: "Art week in Dubai: moving collectors between fairs",
        fr: "Semaine de l’art à Dubaï : accompagner les collectionneurs",
        ar: "أسبوع الفن في دبي: تنقّل المقتنين بين المعارض",
      },
      excerpt: {
        en: "Fairs, galleries and private dinners across the city: how we plan a collector’s week so the art stays the focus.",
        fr: "Foires, galeries et dîners privés à travers la ville : comment nous organisons la semaine d’un collectionneur pour que l’art reste au centre.",
        ar: "معارض وصالات عرض وعشاءات خاصة في أنحاء المدينة: كيف نخطّط أسبوع المقتني ليبقى الفن في صدارة المشهد.",
      },
    },
    {
      slug: "planning-a-riviera-yacht-season-from-the-gulf",
      date: "2026-10-22",
      category: "stories",
      minutes: 5,
      cover: { src: null, alt: "", label: "Yacht on the Riviera" },
      title: {
        en: "Planning a Riviera yacht season from the Gulf",
        fr: "Préparer une saison de yachting sur la Riviera depuis le Golfe",
        ar: "التخطيط لموسم يخوت على الريفييرا من الخليج",
      },
      excerpt: {
        en: "A summer on the Mediterranean starts in winter. Here is how we prepare a yacht season from Dubai.",
        fr: "Un été en Méditerranée se prépare dès l’hiver. Voici comment nous organisons une saison de yachting depuis Dubaï.",
        ar: "يبدأ الصيف في البحر المتوسط من الشتاء. إليك كيف نحضّر لموسم يخوت من دبي.",
      },
    },
  ];
  
  const localize = (p, locale) => ({
    ...p,
    title: p.title[locale] ?? p.title.en,
    excerpt: p.excerpt[locale] ?? p.excerpt.en,
  });
  
  export const getPosts = (locale) =>
    [...POSTS].sort((a, b) => b.date.localeCompare(a.date)).map((p) => localize(p, locale));
  
  export const getPost = (locale, slug) => {
    const p = POSTS.find((x) => x.slug === slug);
    return p ? localize(p, locale) : null;
  };
  
  /** Loads the MDX body for a locale, falling back to English if it isn't translated yet. */
  export async function loadPostBody(slug, locale) {
    try {
      const mod = await import(`./posts/${slug}/${locale}.mdx`);
      return { Body: mod.default, fallback: false };
    } catch {
      if (locale === "en") return null;
      try {
        const mod = await import(`./posts/${slug}/en.mdx`);
        return { Body: mod.default, fallback: true };
      } catch {
        return null;
      }
    }
  }