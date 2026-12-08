// GitHub Pages project sites are served from a subpath (e.g. /mead-website/).
// import.meta.env.BASE_URL is "/mead-website/" on Pages and "/" locally.
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Prefix a root-absolute path with the configured site base path. */
export const withBase = (path: string) => `${base}${path}`;

export const company = {
  name: "[Company Name]",
  shortName: "[Company Name]",
  tagline: "Rooted in Southern California. Crafted with purpose.",
  intro:
    "We are developing a mead company grounded in Southern California honey, thoughtful craftsmanship, and disciplined production.",
  email: "[Business email]",
};

export const navigation = {
  en: [
    { href: withBase("/en/"), label: "Home", key: "home" },
    { href: withBase("/en/approach/"), label: "Our Approach", key: "approach" },
    { href: withBase("/en/founders/"), label: "Founders", key: "founders" },
    { href: withBase("/en/region/"), label: "Our Region", key: "region" },
    { href: withBase("/en/contact/"), label: "Contact", key: "contact" },
  ],
  ja: [
    { href: withBase("/ja/"), label: "ホーム", key: "home" },
    { href: withBase("/ja/approach/"), label: "私たちの姿勢", key: "approach" },
    { href: withBase("/ja/founders/"), label: "創業者", key: "founders" },
    { href: withBase("/ja/region/"), label: "地域と蜂蜜", key: "region" },
    { href: withBase("/ja/contact/"), label: "お問い合わせ", key: "contact" },
  ],
};

export const content = {
  en: {
    home: {
      eyebrow: "A Southern California mead company",
      title: "Rooted in Southern California.",
      titleSecond: "Crafted with purpose.",
      body:
        "Grounded in regional honey and agricultural character, we are building a mead company that brings traditional foundations together with technical precision and careful craftsmanship.",
      primaryCta: "Meet the founders",
      secondaryCta: "Our approach",
      introTitle: "A sense of place, expressed through honey.",
      introBody:
        "Southern California is a varied agricultural and ecological region. Its landscapes, flowering seasons, and local apiaries offer a distinctive starting point for making mead with a clear sense of origin.",
    },
    approach: {
      eyebrow: "Our approach",
      title: "Tradition, precision, and craftsmanship.",
      intro:
        "Our philosophy begins with respect for mead's traditions and for honey as an agricultural ingredient. We pair that foundation with disciplined production methods, thoughtful formulation, and attention to consistency.",
      pillars: [
        ["Traditional foundations", "We value the history and defining character of mead, while remaining attentive to the qualities of each honey."],
        ["Technical precision", "Careful process control, measurement, and documentation support sound production decisions and repeatable quality."],
        ["Regional character", "We aim to express the diversity of Southern California honey and the agricultural landscapes from which it comes."],
      ],
    },
    founders: {
      eyebrow: "The people behind the company",
      title: "The founders",
      intro:
        "Our company brings together complementary experience in commercial mead production, science, technical problem-solving, agriculture, and product development.",
      founders: [
        {
          name: "Andrew [Last Name]",
          role: "Co-founder",
          bio:
            "[Replace with the approved short biography. Suggested themes: commercial meadery experience, science education, cellar operations, regional apiary relationships, and familiarity with Japanese import requirements.]",
        },
        {
          name: "[Your Name]",
          role: "Co-founder",
          bio:
            "[Replace with the approved short biography. Suggested themes: San Diego County roots, architecture, technical diagnostics and quality control, seven years of meadmaking, beekeeping, and regional agricultural interests.]",
        },
      ],
    },
    region: {
      eyebrow: "Our region",
      title: "Southern California, in all its variety.",
      intro:
        "From coastal sage scrub and chaparral to orchards, farms, oak woodlands, and seasonal wildflowers, Southern California contains a wide range of landscapes and flowering environments.",
      sections: [
        ["Honey and provenance", "We intend to build relationships with regional beekeepers and understand the origin and character of the honey used in our meads."],
        ["A diverse agricultural landscape", "Our regional identity is not tied to a single crop or landscape. It reflects the broader mix of native vegetation, orchards, farms, and changing seasons."],
        ["A distinct local expression", "San Diego County chaparral honey is of particular interest as one expression of the region's floral diversity."],
      ],
    },
    contact: {
      eyebrow: "Japan and business inquiries",
      title: "Building relationships in Japan.",
      intro:
        "Our initial focus is to introduce the company to prospective Japanese importers, distributors, and business partners. We welcome conversations about our plans, regional honey sourcing, production approach, and potential export relationships.",
      emailLabel: "Business inquiries",
      note: "This website is an introduction to the company and its developing plans. Product availability, specifications, and export arrangements are subject to confirmation.",
    },
  },
  ja: {
    home: {
      eyebrow: "南カリフォルニアのミードメーカー",
      title: "南カリフォルニアに根ざし、",
      titleSecond: "丁寧なものづくりを。",
      body:
        "地域の蜂蜜と農業の特色を大切にし、伝統を基礎としながら、技術的な精度と丁寧な craftsmanship を重視するミードづくりを目指しています。",
      primaryCta: "創業者について",
      secondaryCta: "私たちの取り組み",
      introTitle: "蜂蜜を通して、その土地らしさを表現する。",
      introBody:
        "南カリフォルニアには、多様な自然環境と農業があります。地域の景観、花の季節、養蜂家とのつながりを、産地の個性を持つミードづくりの出発点としています。",
    },
    approach: {
      eyebrow: "私たちの姿勢",
      title: "伝統、精度、そして craftsmanship。",
      intro:
        "ミードの伝統と、農産物としての蜂蜜への敬意を出発点としています。その基礎の上に、丁寧な原料設計、管理された製造工程、品質の一貫性への取り組みを重ねていきます。",
      pillars: [
        ["伝統を基礎に", "ミードの歴史と本来の個性を尊重し、蜂蜜ごとの特徴を大切にします。"],
        ["技術的な精度", "工程管理、測定、記録を通じて、根拠ある製造判断と安定した品質を目指します。"],
        ["地域の個性", "南カリフォルニアの蜂蜜と、それを育む多様な農業・自然環境の特徴を表現することを目指します。"],
      ],
    },
    founders: {
      eyebrow: "会社を立ち上げる人々",
      title: "創業者",
      intro:
        "商業的なミード製造、科学、技術的な問題解決、農業、製品開発に関する異なる経験を持つ二人が、互いの強みを生かして取り組みます。",
      founders: [
        {
          name: "Andrew [姓]",
          role: "共同創業者",
          bio:
            "[確定した略歴に差し替えてください。商業ミード製造、科学教育、醸造設備・製造管理、地域の養蜂家との関係、日本の輸入要件に関する経験などを記載する想定です。]",
        },
        {
          name: "[お名前]",
          role: "共同創業者",
          bio:
            "[確定した略歴に差し替えてください。サンディエゴ郡での経験、建築、技術診断・品質管理、7年間のミード製造、養蜂、地域農業への関心などを記載する想定です。]",
        },
      ],
    },
    region: {
      eyebrow: "私たちの地域",
      title: "多様な表情を持つ南カリフォルニア。",
      intro:
        "海岸沿いのセージ低木地やチャパラルから、果樹園、農場、オーク林、季節の野花まで、南カリフォルニアには多様な景観と開花環境があります。",
      sections: [
        ["蜂蜜と産地", "地域の養蜂家との関係を築き、使用する蜂蜜の産地と特徴を理解することを大切にします。"],
        ["多様な農業環境", "一つの作物や景観だけを地域の象徴とするのではなく、在来植生、果樹園、農場、季節の移り変わりを含む地域全体に目を向けます。"],
        ["地域ならではの表現", "サンディエゴ郡のチャパラル由来の蜂蜜は、この地域の植物相の多様性を示すものとして、特に関心を寄せています。"],
      ],
    },
    contact: {
      eyebrow: "日本との取り組み・法人のお問い合わせ",
      title: "日本でのパートナーシップに向けて。",
      intro:
        "現在は、日本の輸入業者、販売代理店、その他の事業パートナー候補に向けて、会社の紹介と事業構想の共有を進めています。事業計画、地域の蜂蜜調達、製造方針、輸出に向けた連携について、お話しする機会を歓迎します。",
      emailLabel: "法人・事業に関するお問い合わせ",
      note: "本ウェブサイトは、会社および現在検討中の事業計画をご紹介するものです。製品の販売時期、仕様、輸出条件等は今後確定する予定です。",
    },
  },
};
