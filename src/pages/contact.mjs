import { site, profiles } from "../data/site.mjs";
import { kk } from "../data/i18n.mjs";
import { esc, ext, t } from "../lib/html.mjs";
import { pageHead, bookingLink } from "../lib/layout.mjs";

export function contact() {
  const body = `
${pageHead({
  title: "Contact",
  titleKk: "Байланыс",
  lede: "Academic correspondence is welcome: questions about a publication, research collaboration, teaching materials, or an invitation to speak or review.",
  ledeKk: "Ғылыми хат алмасуға әрдайым ашық: жарияланым туралы сұрақтар, ғылыми ынтымақтастық, оқу құралдары, баяндамаға немесе рецензияға шақыру.",
})}
<section class="section tone-sand" aria-label="Ways to get in touch">
  <div class="container contact-grid">
    <div class="card contact-card" data-anim data-anim-from="left">
      <h2>${t("Write or arrange a meeting", "Хат жазу немесе кездесу белгілеу")}</h2>
      <p>${t(
        "A short message that says who you are, which work you are asking about and what you would like to discuss makes a reply easier.",
        "Кім екеніңізді, қай еңбек туралы сұрайтыныңызды және не талқылағыңыз келетінін қысқаша жазсаңыз, жауап беру жеңілірек болады."
      )}</p>
      <a class="contact-mail" href="mailto:${site.email}">${esc(site.email)}</a>
      <div class="hero-actions">
        ${bookingLink(t("Book a meeting", "Кездесуге жазылу"), "btn btn-primary")}
        ${ext("NU research profile", profiles.nu.url, "btn btn-secondary")}
      </div>
    </div>
    <aside class="card card-teal" data-anim data-anim-from="right">
      <h2>${t("Affiliation", "Жұмыс орны")}</h2>
      <address>
        ${t(site.jobTitle, kk.jobTitle)}<br>
        ${t(site.department, kk.department)}<br>
        ${t(site.school, kk.school)}<br>
        ${t(site.university, kk.university)}<br>
        ${t(site.place, kk.place)}
      </address>
      <h2>${t("Profiles", "Профильдер")}</h2>
      <ul class="chip-links">
        <li>${ext("ORCID", profiles.orcid.url)}</li>
        <li>${ext("Scopus", profiles.scopus.url)}</li>
        <li>${ext("ResearchGate", profiles.researchgate.url)}</li>
        <li>${ext("Academia.edu", profiles.academia.url)}</li>
      </ul>
    </aside>
  </div>
</section>`;

  return {
    path: "/contact/",
    title: "Contact / Book a Meeting",
    titleKk: "Байланыс / Кездесуге жазылу",
    description: "Contact Zhanar Baiteliyeva at Nazarbayev University by e-mail or book a meeting. Academic correspondence about publications, collaboration and teaching materials is welcome.",
    body,
  };
}

export function notFound() {
  return {
    path: "/404.html",
    title: "Page not found",
    titleKk: "Бет табылмады",
    description: "The page you asked for does not exist. Return to the home page or open the publications of Zhanar Baiteliyeva.",
    body: `
<section class="page-head">
  <div class="container page-head-inner">
    <h1>${t("Page not found", "Бет табылмады")}</h1>
    <p class="lede">${t("The address may be mistyped or the page may have moved.", "Мекенжай қате терілген немесе бет көшірілген болуы мүмкін.")} <a href="/">${t("Home page", "Басты бет")}</a></p>
  </div>
</section>`,
  };
}
