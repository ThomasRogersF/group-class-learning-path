/* =====================================================
   SpanishVIP — Learning Path · Data + Render + Logic
   ===================================================== */

const LEVELS = [
  { code: "A0", badge: "From Zero",          tone: "var(--a0)", toneSoft: "var(--a0-soft)",
    title: "Starting Your Spanish Journey",
    skill: "Recognize and use a few basic words and phrases",
    lessons: "60+", activities: "320+", students: "2,500+",
    hours: "20–40h", focus: "Greetings · Numbers · Survival phrases",
    progress: 8 },
  { code: "A1", badge: "Beginner",           tone: "var(--a1)", toneSoft: "var(--a1-soft)",
    title: "Laying the Foundations of Spanish",
    skill: "Interact in a simple way in everyday situations",
    lessons: "90+", activities: "530+", students: "3,100+",
    hours: "60–80h", focus: "Present tense · Daily routines · Travel basics",
    progress: 22 },
  { code: "A2", badge: "Upper Beginner",     tone: "var(--a2)", toneSoft: "var(--a2-soft)",
    title: "Expanding Your Language Horizons",
    skill: "Handle simple, routine tasks and talk about your past",
    lessons: "150+", activities: "640+", students: "2,800+",
    hours: "90–120h", focus: "Past tenses · Opinions · Storytelling",
    progress: 38 },
  { code: "B1", badge: "Intermediate",       tone: "var(--b1)", toneSoft: "var(--b1-soft)",
    title: "Gaining Independence in Spanish",
    skill: "Manage situations while traveling; describe experiences and give reasons",
    lessons: "250+", activities: "800+", students: "2,400+",
    hours: "150–180h", focus: "Subjunctive intro · Hypotheticals · Debate",
    progress: 56 },
  { code: "B2", badge: "Upper-Intermediate", tone: "var(--b2)", toneSoft: "var(--b2-soft)",
    title: "Mastering Everyday Communication",
    skill: "Communicate with ease across diverse conversations; grasp complex speech",
    lessons: "350+", activities: "1200+", students: "1,900+",
    hours: "200–240h", focus: "Idioms · Nuance · Professional Spanish",
    progress: 76 },
  { code: "C1", badge: "Advanced",           tone: "var(--c1)", toneSoft: "var(--c1-soft)",
    title: "Express Yourself Like a Native",
    skill: "Speak and write with near-native fluency and nuance",
    lessons: "400+", activities: "1600+", students: "1,200+",
    hours: "260–320h", focus: "Literature · Argumentation · Native idiom",
    progress: 94 },
];

function shapeFor(code) {
  const c = "currentColor";
  switch (code) {
    case "A0": return `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="10" fill="${c}" opacity=".95"/>
        <g stroke="${c}" stroke-width="2.4" stroke-linecap="round" opacity=".85">
          <line x1="32" y1="10" x2="32" y2="16"/><line x1="32" y1="48" x2="32" y2="54"/>
          <line x1="10" y1="32" x2="16" y2="32"/><line x1="48" y1="32" x2="54" y2="32"/>
          <line x1="16" y1="16" x2="20" y2="20"/><line x1="44" y1="44" x2="48" y2="48"/>
          <line x1="48" y1="16" x2="44" y2="20"/><line x1="20" y1="44" x2="16" y2="48"/>
        </g></svg>`;
    case "A1": return `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M32 52 V30" stroke="${c}" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>
        <path d="M32 32 C20 30 16 22 18 14 C28 14 34 22 32 32 Z" fill="${c}" opacity=".95"/>
        <path d="M32 36 C44 34 48 28 46 20" stroke="${c}" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".7"/>
        <circle cx="46" cy="20" r="3" fill="${c}" opacity=".9"/>
      </svg>`;
    case "A2": return `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M10 44 Q32 18 54 44" stroke="${c}" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".55"/>
        <path d="M14 48 Q32 28 50 48" stroke="${c}" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".8"/>
        <circle cx="32" cy="34" r="4" fill="${c}"/></svg>`;
    case "B1": return `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="18" stroke="${c}" stroke-width="2.4" fill="none" opacity=".55"/>
        <path d="M32 18 L37 32 L32 46 L27 32 Z" fill="${c}" opacity=".95"/>
        <circle cx="32" cy="32" r="2.4" fill="#fff"/></svg>`;
    case "B2": return `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="24" cy="32" r="12" stroke="${c}" stroke-width="2.6" fill="none" opacity=".75"/>
        <circle cx="40" cy="32" r="12" stroke="${c}" stroke-width="2.6" fill="none" opacity=".95"/>
        <circle cx="32" cy="32" r="2.4" fill="${c}"/></svg>`;
    case "C1": return `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <g fill="${c}">
          <rect x="14" y="34" width="6" height="14" rx="2" opacity=".55"/>
          <rect x="23" y="26" width="6" height="22" rx="2" opacity=".75"/>
          <rect x="32" y="18" width="6" height="30" rx="2" opacity=".9"/>
          <rect x="41" y="10" width="6" height="38" rx="2"/>
        </g>
        <circle cx="44" cy="8" r="3" fill="${c}"/></svg>`;
  }
  return "";
}

const ICONS = {
  book:  `<svg class="meta__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5C5.5 5 9 4.8 12 6.2"/><path d="M20 5.5C18.5 5 15 4.8 12 6.2"/><path d="M4 5.5V18C5.5 17.5 9 17.3 12 18.7"/><path d="M20 5.5V18C18.5 17.5 15 17.3 12 18.7"/></svg>`,
  spark: `<svg class="meta__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v3M12 17v3M4 12h3M17 12h3M6.5 6.5l2 2M15.5 15.5l2 2M17.5 6.5l-2 2M8.5 15.5l-2 2"/></svg>`,
  users: `<svg class="meta__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="9" r="3.2"/><path d="M3 19c1.2-3 3.5-4.2 6-4.2s4.8 1.2 6 4.2"/><circle cx="17" cy="8" r="2.4"/><path d="M15 13.6c.6-.2 1.3-.3 2-.3 2 0 3.6 1 4.4 3"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13"/><path d="M13 6l6 6-6 6"/></svg>`,
  chev:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,
};

function renderCard(L, idx) {
  const open = idx === 0;
  return `
    <article class="level" data-open="${open}" data-code="${L.code}"
             style="--tone:${L.tone}; --tone-soft:${L.toneSoft};">
      <div class="level__head-action">
        <button class="cta cta--compact cta--icon-only" type="button" aria-label="Enrol in ${L.code}">
          <span class="cta__label">Enrol Now</span> ${ICONS.arrow}
        </button>
        <button class="level__toggle" type="button" aria-label="Toggle level details" aria-expanded="${open}">${ICONS.chev}</button>
      </div>

      <div class="level__top">
        <span class="level__code">${L.code}</span>
        <span class="level__badge">${L.badge}</span>
        <h3 class="level__title">${L.title}</h3>
        <p class="level__skill-peek">${L.skill}</p>
      </div>

      <div class="level__body">
        <div class="level__body-inner">
          <div class="level__body-grid">

            <div class="level__skill">
              <span class="level__skill-label">Skill</span>
              <span class="level__skill-text">${L.skill}</span>
            </div>

            <div class="level__meta">
              <div class="meta">
                <span class="meta__icon-wrap">${ICONS.book}</span>
                <div class="meta__col">
                  <span class="meta__label">Lessons</span>
                  <span class="meta__val">${L.lessons}</span>
                </div>
              </div>
              <div class="meta">
                <span class="meta__icon-wrap">${ICONS.spark}</span>
                <div class="meta__col">
                  <span class="meta__label">Activities</span>
                  <span class="meta__val">${L.activities}</span>
                </div>
              </div>
              <div class="meta">
                <span class="meta__icon-wrap">${ICONS.users}</span>
                <div class="meta__col">
                  <span class="meta__label">Enrolled</span>
                  <span class="meta__val">${L.students}</span>
                </div>
              </div>
            </div>

            <div class="level__action">
              <div class="level__shape" style="color:${L.tone}; background:${L.toneSoft};" aria-hidden="true">
                ${shapeFor(L.code)}
              </div>
            </div>

            <div class="level__detail-extra">
              <div class="detail-grid">
                <div>
                  <span class="detail__k">Time to complete</span>
                  <span class="detail__v">${L.hours}</span>
                </div>
                <div>
                  <span class="detail__k">You'll focus on</span>
                  <span class="detail__v">${L.focus}</span>
                </div>
                <div>
                  <span class="detail__k">Progress on the CEFR scale</span>
                  <div class="progress" aria-hidden="true"><span style="width:${open ? L.progress : 0}%"></span></div>
                  <span class="progress-note">${L.progress}% along the path to native fluency</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </article>
  `;
}

function mount(targetId) {
  const root = document.getElementById(targetId);
  if (!root) return;
  root.innerHTML = LEVELS.map((L, i) => renderCard(L, i)).join("");

  root.querySelectorAll(".level").forEach(card => {
    const toggle = (e) => {
      if (e && e.target.closest(".cta")) return;
      const open = card.getAttribute("data-open") === "true";
      card.setAttribute("data-open", String(!open));
      const btn = card.querySelector(".level__toggle");
      btn?.setAttribute("aria-expanded", String(!open));
      const fill = card.querySelector(".progress > span");
      if (fill) {
        const code = card.getAttribute("data-code");
        const lvl = LEVELS.find(l => l.code === code);
        requestAnimationFrame(() => {
          fill.style.width = (!open ? (lvl?.progress ?? 0) : 0) + "%";
        });
      }
    };
    card.addEventListener("click", toggle);
  });
}

mount("lpCards");
