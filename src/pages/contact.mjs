import { site, profiles } from "../data/site.mjs";
import { esc, ext } from "../lib/html.mjs";
import { pageHead, bookingLink, bookingIsPlaceholder } from "../lib/layout.mjs";

export function contact() {
  const bookingNote = bookingIsPlaceholder()
    ? `<p class="entry-note">Online scheduling is not set up yet, so the button opens an e-mail request. A scheduling link can be added in <code>src/data/site.mjs</code> (<code>bookingUrl</code>).</p>`
    : "";

  const body = `
${pageHead({
  title: "Contact",
  lede: "Academic correspondence is welcome: questions about a publication, research collaboration, teaching materials, or an invitation to speak or review.",
})}
<section class="section" aria-label="Ways to get in touch">
  <div class="container contact-grid">
    <div class="contact-main">
      <h2>Write or arrange a meeting</h2>
      <p class="prose">A short message that says who you are, which work you are asking about and what you would like to discuss makes a reply easier. Please use an institutional address when you can.</p>
      <p><a class="contact-mail" href="mailto:${site.email}">${esc(site.email)}</a></p>
      <div class="hero-actions">
        ${bookingLink("Book a meeting", "btn btn-primary")}
        ${ext("NU research profile", profiles.nu.url, "btn btn-secondary")}
      </div>
      ${bookingNote}
    </div>
    <aside class="contact-side" aria-label="Affiliation">
      <h2>Affiliation</h2>
      <address>
        ${esc(site.jobTitle)}<br>
        ${esc(site.department)}<br>
        ${esc(site.school)}<br>
        ${esc(site.university)}<br>
        ${esc(site.place)}
      </address>
      <h2>Profiles</h2>
      <ul class="profile-links">
        <li>${ext("ORCID 0000-0002-8906-5876", profiles.orcid.url)}</li>
        <li>${ext("Scopus author profile", profiles.scopus.url)}</li>
        <li>${ext("ResearchGate", profiles.researchgate.url)}</li>
        <li>${ext("Academia.edu", profiles.academia.url)}</li>
      </ul>
    </aside>
  </div>
</section>`;

  return {
    path: "/contact/",
    title: "Contact / Book a Meeting",
    description:
      "Contact Zhanar Baiteliyeva at Nazarbayev University by e-mail or request a meeting. Academic correspondence about publications, collaboration and teaching materials is welcome.",
    body,
  };
}

export function notFound() {
  return {
    path: "/404.html",
    title: "Page not found",
    description: "The page you asked for does not exist. Return to the home page or open the publications of Zhanar Baiteliyeva.",
    body: `
<section class="page-head">
  <div class="container page-head-inner">
    <h1>Page not found</h1>
    <p class="lede">The address may be mistyped or the page may have moved. Start from the <a href="/">home page</a> or open the <a href="/publications/">publications</a>.</p>
  </div>
</section>`,
  };
}
