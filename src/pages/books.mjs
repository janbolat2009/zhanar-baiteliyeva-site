import { publications } from "../data/publications.mjs";
import { materials } from "../data/service.mjs";
import { materialsKk } from "../data/i18n.mjs";
import { esc, ext, t } from "../lib/html.mjs";
import { pageHead } from "../lib/layout.mjs";
import { pubItem, split } from "../lib/components.mjs";

const list = (type) =>
  `<ol class="pub-grid">${publications.filter((p) => p.type === type).map((p, i) => pubItem(p, { filterable: false, i })).join("")}</ol>`;

export function books() {
  const m = publications.find((p) => p.type === "book");

  const feature = `
    <div class="book-stage">
      <div class="book-cover" data-anim data-anim-from="left" aria-hidden="true">
        <span class="cover-top">${t("Monograph", "Монография")} · 2023</span>
        <span class="cover-title" lang="kk">${esc(m.altTitle)}</span>
        <span class="cover-authors">Қ. Күдеринова, Ж. Байтелиева</span>
      </div>
      <article class="card book-card" data-anim data-anim-from="right">
        <p class="book-title" lang="kk">${esc(m.altTitle)}</p>
        <p class="book-title-en">${esc(m.title)}</p>
        <p class="book-authors">${esc(m.authors)}</p>
        <p class="book-ref">${esc(m.ref)}</p>
        <ul class="pub-links">${m.links.map(([l, u]) => `<li>${ext(l, u)}</li>`).join("")}</ul>
        <p>${t(
          "The KazNEB catalogue summarises the monograph as a description of the national character, norms, structure and style of Kazakh public speaking and of its present state. Its subject and authors overlap with the NU project on public speaking in Kazakh.",
          "KazNEB каталогы бойынша монографияда қазақ шаршысөзінің ұлттық ерекшелігі, сипаты, қазіргі жай-күйі, нормалары, құрылымы мен стилі баяндалады. Тақырыбы мен авторлары NU-дағы қазақ шаршысөзі жобасымен сабақтас."
        )}</p>
        <details class="pub-more"><summary>${t("Notes on sources", "Дереккөздер туралы")}</summary><dl><div><dt>${t("Note", "Ескерту")}</dt><dd>${esc(m.note)}</dd></div></dl></details>
      </article>
    </div>`;

  const digital = `<div class="card-grid three">${materials
    .filter((x) => x.year !== 2020)
    .map(
      (x, i) => `
    <article class="card mat-card" data-anim style="--i:${i}">
      <span class="edu-year">${x.year}</span>
      <h3>${esc(x.title)}</h3>
      <p>${t(x.text, materialsKk[x.title])}</p>
    </article>`
    )
    .join("")}</div>`;

  const body = `
${pageHead({
  title: "Books & Teaching Materials",
  titleKk: "Кітаптар мен оқу құралдары",
  lede: "A monograph, textbooks for Kazakh as a second language, an online course and an encyclopedic work, in the languages in which they were published.",
  ledeKk: "Монография, қазақ тілін екінші тіл ретінде оқытуға арналған оқулықтар, онлайн курс және энциклопедиялық басылым – жарияланған тілінде.",
})}
${split("monograph", "Monograph", feature, { kk: "Монография" })}
${split("textbooks", "Textbooks", list("textbook"), {
  kk: "Оқулықтар",
  tone: "sand",
  intro: "Kazakh B1 and Kazakh B2.2 were co-written with Zeinekhan Kuzekova; Kazakh ethnolinguistics appeared in Almaty in 2011.",
  introKk: "Kazakh B1 және Kazakh B2.2 оқулықтары Зейнехан Күзекова бірге жазылған; «Қазақ этнолингвистикасы» 2011 жылы Алматыда шықты.",
})}
${split("course", "Online course", list("course"), { kk: "Онлайн курс", intro: "The C1 course is hosted on the platform tilqural.kz.", introKk: "C1 деңгейіндегі курс tilqural.kz платформасында орналасқан." })}
${split("digital", "Course and digital materials", digital, { kk: "Курстық және цифрлық материалдар", tone: "teal", intro: "Developed at Nazarbayev University, as listed in the CV.", introKk: "Назарбаев Университетінде әзірленген, CV бойынша." })}
${split("encyclopedia", "Encyclopedic publication", list("encyclopedia"), { kk: "Энциклопедиялық басылым" })}`;

  return {
    path: "/books/",
    title: "Books & Teaching Materials",
    titleKk: "Кітаптар мен оқу құралдары",
    description: "Monograph, Kazakh textbooks (B1, B2.2, ethnolinguistics), the Kazakh C1 online course, an encyclopedic work and digital teaching materials by Zhanar Baiteliyeva.",
    body,
  };
}
