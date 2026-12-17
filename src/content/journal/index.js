// Sample articles. Step 7 adds the MDX bodies and the article pages.
export const POSTS = [
    {
      slug: "inside-the-craft-of-an-executive-chauffeur",
      date: "2026-12-12",
      category: "stories",
      cover: { src: null, alt: "", label: "Chauffeur at the rear door" },
      title: {
        en: "Inside the quiet craft of an executive chauffeur",
        fr: "Dans les coulisses du métier discret de chauffeur exécutif",
        ar: "داخل الحرفة الهادئة للسائق التنفيذي",
      },
    },
    {
      slug: "race-weekend-abu-dhabi-arriving-without-the-queue",
      date: "2026-11-28",
      category: "guides",
      cover: { src: null, alt: "", label: "Helicopter over the circuit" },
      title: {
        en: "Race weekend in Abu Dhabi: arriving without the queue",
        fr: "Week-end de course à Abou Dhabi : arriver sans attendre",
        ar: "عطلة السباق في أبوظبي: وصول بلا انتظار",
      },
    },
    {
      slug: "art-week-dubai-moving-collectors-between-fairs",
      date: "2026-11-10",
      category: "guides",
      cover: { src: null, alt: "", label: "Gallery evening" },
      title: {
        en: "Art week in Dubai: moving collectors between fairs",
        fr: "Semaine de l’art à Dubaï : accompagner les collectionneurs",
        ar: "أسبوع الفن في دبي: تنقّل المقتنين بين المعارض",
      },
    },
    {
      slug: "planning-a-riviera-yacht-season-from-the-gulf",
      date: "2026-10-22",
      category: "stories",
      cover: { src: null, alt: "", label: "Yacht on the Riviera" },
      title: {
        en: "Planning a Riviera yacht season from the Gulf",
        fr: "Préparer une saison de yachting sur la Riviera depuis le Golfe",
        ar: "التخطيط لموسم يخوت على الريفييرا من الخليج",
      },
    },
  ];
  
  export const getPosts = (locale) =>
    [...POSTS]
      .sort((a, b) => b.date.localeCompare(a.date))
      .map((p) => ({ ...p, title: p.title[locale] ?? p.title.en }));