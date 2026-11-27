import { publications } from "../data/publications.mjs";
import { materials } from "../data/service.mjs";
import { esc, ext } from "../lib/html.mjs";
import { pageHead } from "../lib/layout.mjs";
import { pubItem, split } from "../lib/components.mjs";

const list = (type) =>
  `<ol class="pub-list">${publications.filter((p) => p.type === type).map((p) => pubItem(p, { filterable: false })).join("")}</ol>`;

export function books() {
  const monograph = publications.find((p) => p.type === "book");

  const feature = `
    <article class="book-feature">
      <p class="book-title" lang="kk">${esc(monograph.altTitle)}</p>
      <p class="book-title-en">${esc(monograph.title)}</p>
      <p class="book-authors">${esc(monograph.authors)}</p>
      <p class="book-ref">${esc(monograph.ref)}</p>
      <ul class="pub-links">${monograph.links.map(([l, u]) => `<li>${ext(l, u)}</li>`).join("")}</ul>
      <p class="prose">The KazNEB catalogue summarises the monograph as a description of the national character, norms, structure and style of Kazakh public speaking and of its present state. Its subject and authors overlap with the NU project on public speaking in Kazakh, described on the <a href="/research/#project">Research page</a>.</p>
      <p class="entry-note">${esc(monograph.note)}</p>
    </article>`;

  const digital = `<ul class="entries">${materials
    .filter((m) => m.year !== 2020)
    .map(
      (m) => `
    <li class="entry">
      <p class="entry-when">${m.year}</p>
      <div><h3>${esc(m.title)}</h3><p>${esc(m.text)}</p></div>
    </li>`
    )
    .join("")}</ul>`;

  const body = `
${pageHead({
  title: "Books & Teaching Materials",
  lede: "A monograph, textbooks for Kazakh as a second language, an online course and an encyclopedic work, in the languages in which they were published.",
})}
${split("monograph", "Monograph", feature)}
${split("textbooks", "Textbooks", list("textbook"), {
  intro: "Kazakh B1 and Kazakh B2.2 were co-written with Zeinekhan Kuzekova and published in Astana; Kazakh ethnolinguistics appeared in Almaty in 2011.",
})}
${split("course", "Online course", list("course"), {
  intro: "The C1 course is hosted on the platform tilqural.kz. The link opens the platform’s home page, as the CV gives no deeper link.",
})}
${split("digital", "Course and digital materials", digital, { intro: "Developed at Nazarbayev University, as listed in the CV." })}
${split("encyclopedia", "Encyclopedic publication", list("encyclopedia"))}`;

  return {
    path: "/books/",
    title: "Books & Teaching Materials",
    description:
      "Monograph, Kazakh textbooks (B1, B2.2, ethnolinguistics), the Kazakh C1 online course, an encyclopedic work and digital teaching materials by Zhanar Baiteliyeva.",
    body,
  };
}
