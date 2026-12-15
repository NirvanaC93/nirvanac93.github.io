(() => {
  const d = window.SITE_CONTENT || {};
  const $ = (id) => document.getElementById(id);
  const safe = (value) => String(value ?? "");
  const escapeHtml = (value) => safe(value)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const link = (label, url, cls = "") => {
    const href = safe(url);
    if (!/^https:\/\//i.test(href)) return "";
    return `<a class="${escapeHtml(cls)}" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} ↗</a>`;
  };
  const empty = (message) => `<p class="empty-state">${escapeHtml(message)}</p>`;
  const ui = {
    en: {
      skip:"Skip to content", menu:"Menu", navProjects:"Projects", navPublications:"Publications", navTalks:"Talks & events", navTeaching:"Teaching", navAbout:"About",
      sectionProjects:"Projects & interests", selectedProjects:"Selected projects", sectionPublications:"Publications & preprints", publications:"Publications", preprints:"Preprints",
      sectionTalks:"Talks & academic activities", selectedTalks:"Selected talks", organisedEvents:"Organised events", sectionTeaching:"Teaching experience", sectionAbout:"About", elsewhere:"Elsewhere",
      footerNote:"Made with care · Hosted on GitHub Pages", backToTop:"Back to top ↑", position:"Mathematician",
      intro:"I am a mathematician with a background in number theory and arithmetic geometry. My interests also include formal methods, machine learning, and mathematical approaches to problem-solving.",
      researchSummary:"My academic research has focused on number theory and arithmetic geometry, particularly arithmetic aspects of algebraic curves and abelian varieties, Galois representations, reduction types, conductors and local-global principles. I have also worked on the formalisation of mathematics in Lean, and continue to be interested in the connections between rigorous mathematical reasoning and computation.",
      topics:["Number Theory","Arithmetic Geometry","Formalisation in Lean","Machine Learning"],
      teachingSummary:"Alongside university teaching in Italy and the Netherlands, I have worked as a mathematics tutor and a physics teacher in non-university educational settings.",
      about:"I am a mathematician with a PhD in Mathematics from the University of Bristol (2021), following my studies at the University of Pisa and the Scuola Normale Superiore. I have held research positions at Vrije Universiteit Amsterdam, the University of Strasbourg and the University of Padova. My academic work has centred on number theory and arithmetic geometry, alongside collaborations in the formalisation of mathematics using Lean. I am also interested in exploring computational approaches to mathematical problems, including machine learning.",
      projects:[
        {event:"Personal project",authors:"Exploratory experiments with machine learning methods."},
        {place:"BIRS, Banff · workshop participant",authors:"Co-leader of a collaborative project developed during the workshop."}
      ],
      talksNote:"Slides are linked where publicly available; for other talks, you are welcome to get in touch if you would like a copy.",
      talks:[
        {place:"Online"},
        {place:"Palazzone di Cortona · research talk"},
        {place:"Universitat de Barcelona · poster"},
        {place:"Università del Salento · online"},
        {place:"Cheltenham · keynote talk"},
        {place:"Online"},
        {place:"Università della Calabria · invited talk"},
        {place:"Scuola Normale Superiore · invited talk"},
        {place:"University of Bath · invited talk"},
        {place:"Heidelberg University"},
        {place:"CIRM · contributed talk"},
        {place:"Online · invited talk"}
      ],
      events:[
        {event:"Organiser",place:"Maglie, Italy"},
        {event:"Local organiser",place:"Utrecht University"},
        {event:"Co-organiser",place:"University of Bristol"},
        {event:"Co-organiser",place:"University of Bristol"},
        {event:"Co-organiser",place:"University of Bristol"}
      ],
      teaching:[
        {institution:"University of Padova · Department of Pharmaceutical Sciences"},
        {institution:"University of Padova · Department of Information Engineering"},
        {institution:"University of Salento · Department of Biological and Environmental Sciences and Technologies"},
        {institution:"University of Pisa · 4 hours"},
        {institution:"University of Salento · 10 hours"},
        {title:"Linear Algebra",institution:"Amsterdam University College"},
        {title:"Master Seminar of Algebra and Geometry",institution:"Vrije Universiteit Amsterdam · with Rob de Jeu"},
        {title:"Mathematics Tutor",institution:"LGEducation srl"},
        {title:"Physics Teacher",institution:"AFORISMA School of Future"}
      ],
      empty:"More information will be added soon.", courseMaterials:"Course materials", slides:"Slides", recording:"Watch recording"
    },
    it: {
      skip:"Vai al contenuto", menu:"Menu", navProjects:"Progetti", navPublications:"Pubblicazioni", navTalks:"Seminari e attività", navTeaching:"Didattica", navAbout:"Profilo",
      sectionProjects:"Progetti e interessi", selectedProjects:"Progetti selezionati", sectionPublications:"Pubblicazioni e preprint", publications:"Pubblicazioni", preprints:"Preprint",
      sectionTalks:"Seminari e attività accademiche", selectedTalks:"Seminari selezionati", organisedEvents:"Eventi organizzati", sectionTeaching:"Esperienza didattica", sectionAbout:"Profilo", elsewhere:"Link",
      footerNote:"Realizzato con cura · Ospitato su GitHub Pages", backToTop:"Torna all'inizio ↑", position:"Matematica",
      intro:"Sono una matematica con una formazione in teoria dei numeri e geometria aritmetica. Mi interessano anche i metodi formali, il machine learning e gli approcci matematici alla risoluzione dei problemi.",
      researchSummary:"La mia attività di ricerca si è concentrata sulla teoria dei numeri e sulla geometria aritmetica, in particolare sugli aspetti aritmetici delle curve algebriche e delle varietà abeliane, sulle rappresentazioni di Galois, sui tipi di riduzione, sui conduttori e sui principi locale-globale. Mi sono inoltre occupata di formalizzazione della matematica con Lean e continuo a interessarmi alle connessioni tra ragionamento matematico rigoroso e calcolo.",
      topics:["Teoria dei numeri","Geometria aritmetica","Formalizzazione con Lean","Machine learning"],
      teachingSummary:"Accanto all'insegnamento universitario in Italia e nei Paesi Bassi, ho lavorato come tutor di matematica e insegnante di fisica in contesti formativi non universitari.",
      about:"Sono una matematica, ho conseguito il dottorato in Matematica all'Università di Bristol nel 2021, dopo gli studi all'Università di Pisa e alla Scuola Normale Superiore. Ho svolto attività di ricerca presso la Vrije Universiteit Amsterdam, l'Università di Strasburgo e l'Università di Padova. Il mio lavoro accademico si è concentrato sulla teoria dei numeri e sulla geometria aritmetica, affiancate da collaborazioni sulla formalizzazione della matematica con Lean. Mi interessa inoltre esplorare approcci computazionali ai problemi matematici, incluso il machine learning.",
      projects:[
        {event:"Progetto personale",authors:"Sperimentazioni esplorative con metodi di machine learning."},
        {place:"BIRS, Banff · partecipante al workshop",authors:"Co-responsabile di un progetto collaborativo sviluppato durante il workshop."}
      ],
      talksNote:"Le slide sono collegate quando disponibili pubblicamente; per gli altri seminari, è possibile contattarmi per richiederne una copia.",
      talks:[
        {place:"Online"},
        {place:"Palazzone di Cortona · seminario di ricerca"},
        {place:"Universitat de Barcelona · poster"},
        {place:"Università del Salento · online"},
        {place:"Cheltenham · conferenza su invito"},
        {place:"Online"},
        {place:"Università della Calabria · seminario su invito"},
        {place:"Scuola Normale Superiore · seminario su invito"},
        {place:"University of Bath · seminario su invito"},
        {place:"Università di Heidelberg"},
        {place:"CIRM · comunicazione"},
        {place:"Online · seminario su invito"}
      ],
      events:[
        {event:"Organizzatrice",place:"Maglie, Italia"},
        {event:"Organizzatrice locale",place:"Università di Utrecht"},
        {event:"Co-organizzatrice",place:"Università di Bristol"},
        {event:"Co-organizzatrice",place:"Università di Bristol"},
        {event:"Co-organizzatrice",place:"Università di Bristol"}
      ],
      teaching:[
        {institution:"Università di Padova · Dipartimento di Scienze del Farmaco"},
        {institution:"Università di Padova · Dipartimento di Ingegneria dell'Informazione"},
        {institution:"Università del Salento · Dipartimento di Scienze e Tecnologie Biologiche e Ambientali"},
        {institution:"Università di Pisa · 4 ore"},
        {institution:"Università del Salento · 10 ore"},
        {title:"Algebra lineare",institution:"Amsterdam University College"},
        {title:"Seminario magistrale di algebra e geometria",institution:"Vrije Universiteit Amsterdam · con Rob de Jeu"},
        {title:"Tutor di matematica",institution:"LGEducation srl"},
        {title:"Insegnante di fisica",institution:"AFORISMA School of Future"}
      ],
      empty:"Ulteriori informazioni saranno aggiunte prossimamente.", courseMaterials:"Materiale didattico", slides:"Slide", recording:"Guarda la registrazione"
    }
  };
  const renderEntries = (items, note = "", locale = "en", translations = []) => {
    if (!items?.length) return empty(ui[locale].empty);
    const intro = note ? `<p class="small muted">${escapeHtml(note)}</p>` : "";
    return intro + items.map((item, index) => {
      const t = translations[index] || {};
      const metaDate = escapeHtml(item.date || item.year || item.period);
      const event = t.event ?? item.event;
      const venue = item.venue ? escapeHtml(item.venue) : event
        ? (item.eventUrl ? link(event, item.eventUrl) : escapeHtml(event)) : escapeHtml(item.institution || item.role);
      const metaPlace = escapeHtml(t.place ?? item.place);
      const meta = [metaDate, venue, metaPlace].filter(Boolean).join(" · ");
      const titleText = t.title ?? item.title;
      const title = item.url ? link(titleText, item.url) : escapeHtml(titleText);
      const detail = escapeHtml(t.authors ?? item.authors);
      return `<article class="entry"><div class="entry-meta">${meta}</div><h4>${title}</h4>${detail ? `<p>${detail}</p>` : ""}${item.materials ? link(ui[locale].courseMaterials, item.materials, "text-link") : ""}${item.slidesUrl ? link(ui[locale].slides, item.slidesUrl, "text-link") : ""}${item.videoUrl ? link(ui[locale].recording, item.videoUrl, "text-link") : ""}</article>`;
    }).join("");
  };
  const labels = { orcid:"ORCID", github:"GitHub", researchgate:"ResearchGate", linkedin:"LinkedIn" };
  function render(locale) {
    const t = ui[locale] || ui.en;
    document.documentElement.lang = locale;
    document.title = locale === "it" ? "Nirvana Coppola — Matematica" : "Nirvana Coppola — Mathematician";
    document.querySelectorAll("[data-i18n]").forEach(el => { const key = el.dataset.i18n; if (t[key]) el.textContent = t[key]; });
    $("position").textContent = t.position;
    $("name").textContent = d.name || "Nirvana Coppola";
    $("intro").textContent = t.intro;
    $("research-summary").textContent = t.researchSummary;
    $("research-topics").innerHTML = t.topics.map(topic => `<span class="topic">${escapeHtml(topic)}</span>`).join("");
    $("research-projects-list").innerHTML = renderEntries(d.researchProjects, "", locale, t.projects);
    $("publications-list").innerHTML = renderEntries(d.publications, "", locale);
    $("preprints-list").innerHTML = renderEntries(d.preprints, "", locale);
    $("talks-list").innerHTML = renderEntries(d.talks, t.talksNote, locale, t.talks);
    $("events-list").innerHTML = renderEntries(d.events, "", locale, t.events);
    $("teaching-summary").textContent = t.teachingSummary;
    $("teaching-list").innerHTML = renderEntries(d.teaching, "", locale, t.teaching);
    $("about-text").textContent = t.about;
    $("year").textContent = new Date().getFullYear();
    const profileLinks = Object.entries(labels).map(([k, label]) => link(label, d.links?.[k]));
    if (d.links?.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.links.email)) profileLinks.unshift(`<a href="mailto:${escapeHtml(d.links.email)}">Email ↗</a>`);
    $("profile-links").innerHTML = profileLinks.filter(Boolean).join("");
    $("lang-toggle").textContent = locale === "en" ? "IT" : "EN";
    $("lang-toggle").setAttribute("aria-label", locale === "en" ? "Passa alla versione italiana" : "Switch to English");
  }
  let locale = "en";
  try { locale = localStorage.getItem("site-language") === "it" ? "it" : "en"; } catch (_) {}
  render(locale);
  $("lang-toggle").addEventListener("click", () => {
    locale = locale === "en" ? "it" : "en";
    try { localStorage.setItem("site-language", locale); } catch (_) {}
    render(locale);
  });
  const toggle = document.querySelector(".menu-toggle"), nav = $("site-nav");
  toggle?.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open)); nav.classList.toggle("is-open", !open);
  });
  nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("is-open"); toggle?.setAttribute("aria-expanded", "false");
  }));
})();