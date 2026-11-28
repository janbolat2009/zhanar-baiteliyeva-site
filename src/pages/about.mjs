import { site, profiles } from "../data/site.mjs";
import { education, employment } from "../data/profile.mjs";
import { kk, educationKk, employmentKk } from "../data/i18n.mjs";
import { esc, ext, t, tb } from "../lib/html.mjs";
import { pageHead } from "../lib/layout.mjs";
import { split } from "../lib/components.mjs";

export function about() {
  const bioEn = `
    <p>Zhanar Baiteliyeva is Assistant Professor in the Department of Kazakh Language and Turkic Studies at Nazarbayev University in Astana, where she has taught since January 2012. She holds a BA in Kazakh Language and Literature (1997) and the degree of Candidate of Philological Sciences with a specialization in Turkic Languages (2008), both from the International Kazakh-Turkish University named after Khoja Akhmet Yassawi.</p>
    <p>Her earlier publications, from 2004 to about 2014, concern Kazakh ethnolinguistics and phraseology, above all the language of the horse in Kazakh culture, together with comparative notes on Kazakh and Turkish. Later work turns to sociolinguistics: language contact and multilingualism in Kazakhstan, the speech of Kazakh youth, the Kazakh national speech culture, and the Kazakh of the Bayan-Ölgii region of Mongolia.</p>
    <p>At Nazarbayev University she teaches Kazakh from basic to academic level and courses on language and ethnicity, Kazakh mythology and professional academic communication. With colleagues she carried out the project “Public speaking in Kazakh and ways to improve students’ elocution” and co-authored the monograph <span lang="kk">«Қазақ шаршысөзі және жастар тілі»</span> (2023). She co-wrote the NU textbooks Kazakh B1 and Kazakh B2.2 and works as an expert for KAZTEST and for the Republican Center for Evaluation of the Content of Scientific and Practical Education.</p>`;
  const bioKk = `
    <p>Жанар Байтелиева – Астанадағы Назарбаев Университетінің Қазақ тілі және түркітану кафедрасының ассистент-профессоры, 2012 жылдың қаңтарынан бері осы университетте сабақ береді. Қожа Ахмет Ясауи атындағы Халықаралық қазақ-түрік университетінде қазақ тілі мен әдебиеті бакалавры (1997) дәрежесін алып, түркі тілдері мамандығы бойынша филология ғылымдарының кандидаты (2008) атанды.</p>
    <p>2004–2014 жылдардағы алғашқы еңбектері қазақ этнолингвистикасы мен фразеологиясына, әсіресе қазақ мәдениетіндегі жылқыға қатысты тілдік бірліктерге, сондай-ақ қазақ және түрік тілдерін салыстыруға арналған. Кейінгі зерттеулері әлеуметтік лингвистикаға ойысты: Қазақстандағы тілдік контактілер мен көптілділік, қазақ жастарының тілі, ұлттық сөйлеу мәдениеті және Моңғолияның Баян-Өлгей аймағындағы қазақ тілі.</p>
    <p>Назарбаев Университетінде қазақ тілін бастапқы деңгейден академиялық деңгейге дейін, сондай-ақ «Тіл және этнос», «Қазақ мифологиясы», «Кәсіби академиялық коммуникация» курстарын оқытады. Әріптестерімен бірге «Public speaking in Kazakh and ways to improve students’ elocution» жобасын жүргізіп, «Қазақ шаршысөзі және жастар тілі» (2023) монографиясын бірлесіп жазды. NU-дың Kazakh B1 және Kazakh B2.2 оқулықтарының авторларының бірі, KAZTEST пен Ғылыми-практикалық білім беру мазмұнын бағалаудың республикалық орталығының сарапшысы.</p>`;

  const facts = [
    [t("Position", "Лауазымы"), t(site.jobTitle, kk.jobTitle)],
    [t("Department", "Кафедра"), t(site.department, kk.department)],
    [t("Degree", "Ғылыми дәрежесі"), t("Candidate of Philological Sciences, Turkic Languages", kk.degree)],
    [t("At NU since", "NU-да"), t("January 2012", "2012 жылдың қаңтарынан")],
    ["ORCID", ext("0000-0002-8906-5876", profiles.orcid.url)],
  ];
  const bio = `
    <div class="about-grid">
      <div class="card prose-card" data-anim data-anim-from="left">${tb(bioEn, bioKk)}</div>
      <aside class="card card-teal fact-card" data-anim data-anim-from="right">
        <dl class="fact-list">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
      </aside>
    </div>`;

  const edu = `<div class="card-grid two">${education
    .map(
      (e, i) => `
    <article class="card edu-card" data-anim style="--i:${i}">
      <span class="edu-year">${esc(e.year)}</span>
      <h3>${t(e.title, educationKk[i].title)}</h3>
      <p>${t(e.org, educationKk[i].org)}</p>
      ${e.note ? `<p class="entry-note">${t(e.note, educationKk[i].note)}</p>` : ""}
    </article>`
    )
    .join("")}</div>`;

  const career = `<div class="card"><ol class="timeline">${employment
    .map(
      (j, i) => `
    <li class="timeline-item${i === 0 ? " is-current" : ""}" style="--i:${i}">
      <p class="timeline-when">${t(j.period, employmentKk[i].period)}</p>
      <div>
        <h3>${t(j.role, employmentKk[i].role)}</h3>
        <p>${t(j.org, employmentKk[i].org)}</p>
        <p class="timeline-place">${t(j.place, employmentKk[i].place)}</p>
      </div>
    </li>`
    )
    .join("")}</ol></div>`;

  const metrics = `
    <div class="card-grid two">
      <article class="card metric-card" data-anim style="--i:0">
        <span class="metric-n">1</span>
        <h3>${t("Scopus h-index", "Scopus h-индексі")}</h3>
        <p>${t("As of August 2026. Source: the 2026 CV.", "2026 жылғы тамыздағы жағдай. Дереккөз: 2026 жылғы CV.")}</p>
      </article>
      <article class="card metric-card" data-anim style="--i:1">
        <span class="metric-n">1</span>
        <h3>${t("NU Research Portal h-index", "NU Research Portal h-индексі")}</h3>
        <p>${t("With 1 citation, from Scopus citations of publications held in the portal. Checked 27 November 2026.", "1 дәйексөзбен, портал жарияланымдарының Scopus дәйексөздері негізінде. Тексерілген күні: 2026 жылғы 27 қараша.")}</p>
      </article>
    </div>
    <ul class="chip-links">
      <li>${ext("NU research profile", profiles.nu.url)}</li>
      <li>${ext("ORCID", profiles.orcid.url)}</li>
      <li>${ext("Scopus", profiles.scopus.url)}</li>
      <li>${ext("ResearchGate", profiles.researchgate.url)}</li>
      <li>${ext("Academia.edu", profiles.academia.url)}</li>
    </ul>`;

  const body = `
${pageHead({
  title: "About",
  titleKk: "Туралы",
  lede: "Assistant Professor in Kazakh and Turkic linguistics at Nazarbayev University, Astana.",
  ledeKk: "Назарбаев Университетінің қазақ және түркі тіл білімі саласындағы ассистент-профессоры, Астана.",
})}
${split("biography", "Academic biography", bio, { kk: "Ғылыми өмірбаян" })}
${split("education", "Education", edu, { kk: "Білімі", tone: "sand" })}
${split("career", "Professional path", career, { kk: "Еңбек жолы", intro: "Positions and dates as listed in the CV.", introKk: "Лауазымдар мен мерзімдер CV бойынша." })}
${split("metrics", "Profiles and metrics", metrics, { kk: "Профильдер мен көрсеткіштер", tone: "teal", intro: "Figures from different platforms are shown separately.", introKk: "Әр платформаның көрсеткіштері бөлек беріледі." })}`;

  return {
    path: "/about/",
    title: "About",
    titleKk: "Туралы",
    description: "Academic biography of Zhanar Baiteliyeva: education, professional path from 1998 to the present, profiles and metrics. Assistant Professor at Nazarbayev University.",
    body,
  };
}
