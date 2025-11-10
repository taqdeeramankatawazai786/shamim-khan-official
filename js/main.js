
const translations = {
  en: {
    hero_kicker: "Official website",
    hero_name: "Shamim Khan Katawazai",
    hero_lead:
      "Afghan public servant, former Governor of Paktia province and former Director General of the Independent Directorate of Local Governance (IDLG).",
    btn_bio: "Read full biography",
    btn_contact: "Contact & social links",
    bio_title: "A life rooted in education and public service",
    bio_intro:
      "This biography offers an overview of the life and work of Shamim Khan Katawazai, combining his academic foundations with youth activism and leadership at provincial and national levels.",
    gallery_title: "Gallery",
    gallery_intro:
      "Moments from public service, governance, field visits and engagement with communities and security forces.",
    contact_title: "Contact & social links",
    contact_intro:
      "Official communication and latest updates are shared through the verified public pages below."
  },
  ps: {
    hero_kicker: "رسمي وېب پاڼه",
    hero_name: "شميم خان کټوازی",
    hero_lead:
      "افغان دولتي چارواکی، د پکتيا پخوانی والي او د محلي ارګانونو خپلواکه ادارې پخوانی عمومي رئيس (IDLG).",
    btn_bio: "د ژوند ليکنه ولولئ",
    btn_contact: "اړيکې او ټولنيزې شبکې",
    bio_title: "په زده کړه او عامه خدمت ولاړ ژوند",
    bio_intro:
      "دا ژوند ليکنه د شميم خان کټوازي د ژوند او کار اجمالي انځور وړاندې کوي او د ده علمي بنسټونه د ځوانانو له فعاليت او مشرتابه سره يو ځای بيانوي.",
    gallery_title: "انځورونه",
    gallery_intro:
      "له دولتي خدمت، ميداني سفرونو او له خلکو او امنيتي ځواکونو سره د ليدنو مهمې شېبې.",
    contact_title: "اړيکې او ټولنيزې شبکې",
    contact_intro:
      "رسمي اړيکې او وروستي خبرونه د لاندې تاييد شوو ټولنيزو پاڼو له لارې خلکو سره شريکېږي."
  },
  fa: {
    hero_kicker: "وب‌سایت رسمی",
    hero_name: "شمیم خان کتاوازی",
    hero_lead:
      "کارمند دولتی افغانستان، والی پیشین ولایت پکتیا و رئیس عمومی پیشین اداره مستقل ارگان‌های محلی (IDLG).",
    btn_bio: "مطالعه زندگی‌نامه کامل",
    btn_contact: "ارتباط و شبکه‌های اجتماعی",
    bio_title: "زندگی استوار بر آموزش و خدمت عامه",
    bio_intro:
      "این زندگی‌نامه نگاهی کلی به زندگی و کار شمیم خان کتاوازی ارائه می‌کند و بنیادهای علمی او را با فعالیت جوانان و رهبری در سطوح ولایتی و ملی پیوند می‌دهد.",
    gallery_title: "نگارخانه",
    gallery_intro:
      "لحظه‌هایی از خدمت دولتی، سفرهای میدانی و دیدار با مردم و نیروهای امنیتی.",
    contact_title: "راه‌های ارتباط و شبکه‌های اجتماعی",
    contact_intro:
      "ارتباطات رسمی و تازه‌ترین خبرها از طریق صفحات تایید شده زیر با مردم شریک می‌شود."
  }
};

function setLanguage(lang) {
  const dict = translations[lang] || translations.en;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  // keep layout left-to-right, only switch lang attribute for accessibility
  document.documentElement.lang =
    lang === "en" ? "en" : lang === "ps" ? "ps" : "fa";

  document
    .querySelectorAll(".lang-btn")
    .forEach((btn) => btn.classList.toggle("active", btn.dataset.lang === lang));
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setLanguage(btn.dataset.lang);
    });
  });

  setLanguage("en");
});
