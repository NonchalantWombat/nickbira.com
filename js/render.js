/**
 * DOM Renderer for Nicholas P. Bira, PhD Website
 * ----------------------------------------------
 * Renders all four views and the footer from window.SITE_DATA.
 */
(function () {
  'use strict';

  const EXTERNAL_ICON = `<svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>`;
  const CHEVRON_ICON = (id, rotated = false) =>
    `<svg id="${id}" class="chevron-icon w-5 h-5 text-[var(--muted)] shrink-0 ${rotated ? 'rotated' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>`;

  function accentTextClass(accent) {
    if (accent === 'blue') return 'accent-blue';
    if (accent === 'gold') return 'accent-gold';
    if (accent === 'muted') return 'accent-muted';
    return 'accent-teal';
  }

  function accentBadgeClass(accent) {
    if (accent === 'blue') return 'badge-blue';
    if (accent === 'gold') return 'badge-gold';
    if (accent === 'muted') return 'badge-muted';
    return 'badge-teal';
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function stripHtml(str) {
    return String(str).replace(/<[^>]*>/g, '');
  }

  /* ========================================================================= */
  /* VIEW 1: OVERVIEW & SKILLS                                                 */
  /* ========================================================================= */
  function renderOverview() {
    const { profile, education, skills } = window.SITE_DATA;
    const container = document.getElementById('view-overview');
    if (!container) return;

    const highlightsHtml = profile.highlights
      .map(
        (h) => `
        <button
          type="button"
          data-jump-tab="${h.targetTab}"
          ${h.scrollTarget ? `data-jump-target="${h.scrollTarget}"` : ''}
          class="sub-panel sub-panel-interactive rounded-2xl p-4 text-left group"
        >
          <div class="flex items-baseline justify-between gap-2">
            <span class="text-xl sm:text-2xl font-extrabold tracking-tight ${accentTextClass(h.accent)}">${escapeHtml(h.value)}</span>
            <svg class="w-3.5 h-3.5 text-[var(--muted)] opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
          </div>
          <div class="text-xs sm:text-sm font-bold text-[var(--text)] mt-0.5">${escapeHtml(h.label)}</div>
          <div class="text-[11px] sm:text-xs text-[var(--muted)] mt-1 leading-snug">${escapeHtml(h.detail)}</div>
        </button>`
      )
      .join('');

    const educationHtml = education
      .map((edu) => {
        const linesHtml = edu.details
          .map((d) => {
            const valClass = d.highlight
              ? `font-bold ${accentTextClass(d.accent || 'teal')}`
              : d.bold
              ? 'font-semibold text-[var(--text)]'
              : '';
            return `<div><span class="text-[var(--muted)]">${escapeHtml(d.label)}:</span> <span class="${valClass}">${escapeHtml(d.value)}</span></div>`;
          })
          .join('');

        return `
          <article id="edu-${edu.id}" class="sub-panel rounded-2xl p-4 flex items-start gap-4">
            <div class="achievement-image-box rounded-xl border border-[var(--line)] bg-white/5 p-2 flex items-center justify-center overflow-hidden">
              <img
                src="${edu.logo}"
                onerror="this.onerror=null; this.src='${edu.fallbackLogo}';"
                alt="${escapeHtml(edu.alt)}"
                class="w-full h-full object-contain"
                loading="lazy"
              />
            </div>
            <div class="flex-1 min-w-0 text-left">
              <div class="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">${escapeHtml(edu.labelType)}</div>
              <h3 class="text-base sm:text-lg font-extrabold leading-snug ${accentTextClass(edu.accent)}">
                ${escapeHtml(edu.title)}
              </h3>
              <div class="text-xs sm:text-sm text-[var(--text)] mt-1.5 space-y-0.5 leading-snug">
                ${linesHtml}
              </div>
            </div>
          </article>`;
      })
      .join('');

    const skillsHtml = skills
      .map((skill) => {
        const bulletsHtml = skill.bullets
          ? `<ul class="fleet-list text-xs sm:text-sm mt-2">${skill.bullets
              .map((b) => `<li>${escapeHtml(b)}</li>`)
              .join('')}</ul>`
          : '';
        const tagsHtml = (skill.tags || [])
          .map(
            (t) =>
              `<span class="font-mono text-[11px] px-2 py-0.5 rounded-md border border-[var(--line)] bg-white/[0.03] text-[var(--muted)]">${escapeHtml(t)}</span>`
          )
          .join('');
        const searchIndex = `${skill.title} ${skill.description} ${(skill.bullets || []).join(' ')} ${(skill.tags || []).join(' ')}`.toLowerCase();

        return `
          <div id="skill-${skill.code}" class="skill-card sub-panel rounded-2xl p-5 ${skill.spanFull ? 'md:col-span-2' : ''}" data-search="${escapeHtml(searchIndex)}">
            <span class="font-mono text-xs font-semibold ${accentTextClass(skill.accent)}">${escapeHtml(skill.code)} / ${escapeHtml(skill.title)}</span>
            <p class="text-sm text-[var(--text)] mt-1.5">${escapeHtml(skill.description)}</p>
            ${bulletsHtml}
            <div class="flex flex-wrap gap-1.5 mt-3">${tagsHtml}</div>
          </div>`;
      })
      .join('');

    container.innerHTML = `
      <!-- 1. HERO SUMMARY CARD -->
      <section class="cv-card rounded-3xl p-6 sm:p-10 relative overflow-hidden">
        <div class="pointer-events-none absolute -right-24 -bottom-24 w-80 h-80 rounded-full bg-teal-400/10 blur-3xl"></div>
        <div class="pointer-events-none absolute -left-24 -top-24 w-72 h-72 rounded-full bg-blue-400/10 blur-3xl"></div>

        <div class="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-8">
          <div class="shrink-0 flex flex-col items-center">
            <div class="w-48 h-56 sm:w-56 sm:h-64 rounded-2xl overflow-hidden border-2 border-teal-400/35 shadow-2xl bg-[var(--panel-2)]">
              <img
                id="profilePhotoImg"
                src="${profile.photo.url}"
                onerror="this.onerror=null; this.src='${profile.photo.fallback}';"
                alt="${escapeHtml(profile.photo.alt)}"
                class="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>

          <div class="flex-1 text-center md:text-left">
            <div class="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full badge-teal text-xs font-bold uppercase tracking-widest">
              <span class="eyebrow-dot"></span>
              <span>${escapeHtml(profile.eyebrow)}</span>
            </div>

            <h1 class="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              ${escapeHtml(profile.name)}, <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#66d0c8] to-[#8eb7ff]">${escapeHtml(profile.credentials)}</span>
            </h1>

            <p class="mt-2 text-sm sm:text-base font-medium text-[var(--accent-2)]">
              ${escapeHtml(profile.role)} • ${escapeHtml(profile.location)}
            </p>

            <p class="mt-4 text-base sm:text-lg text-[var(--text)] opacity-95 leading-relaxed">
              ${escapeHtml(profile.bio)}
            </p>

            <div class="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-2.5 no-print">
              <button
                type="button"
                data-jump-tab="experience"
                class="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold badge-teal hover:opacity-90 transition inline-flex items-center gap-2"
              >
                <span>Explore Work Experience &amp; Fleet Robotics CV</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
              </button>
              <button
                type="button"
                data-jump-tab="making"
                class="px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border border-[var(--line)] text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--accent-2)] transition"
              >
                Making &amp; Instagram Feeds
              </button>
              <a
                href="${profile.links.googleScholar}"
                target="_blank"
                rel="noopener noreferrer"
                class="px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border border-[var(--line)] text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--accent)] transition inline-flex items-center gap-1.5"
              >
                <span>Google Scholar</span>
                ${EXTERNAL_ICON}
              </a>
            </div>
          </div>
        </div>

        <!-- Clickable At-a-Glance Highlights -->
        <div class="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-8 pt-6 border-t border-[var(--line)]">
          ${highlightsHtml}
        </div>
      </section>

      <!-- 2. EDUCATION & ACADEMIC TRAINING -->
      <section id="section-education" class="cv-card rounded-3xl p-6 sm:p-8">
        <div class="flex items-center justify-between gap-4 cursor-pointer select-none" data-accordion-toggle="education-body" data-chevron="education-chevron">
          <div>
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">Academic Credentials &amp; Research Training</span>
              <span class="text-xs font-mono px-2.5 py-0.5 rounded-full badge-teal">${education.length} Institutions</span>
            </div>
            <h2 class="text-xl sm:text-2xl font-bold tracking-tight mt-0.5">EDUCATION &amp; ACADEMIC TRAINING</h2>
          </div>
          <button type="button" aria-label="Toggle Education Section" class="p-2 rounded-xl border border-[var(--line)] text-[var(--muted)] hover:text-[var(--text)] transition no-print">
            ${CHEVRON_ICON('education-chevron', false)}
          </button>
        </div>

        <div id="education-body" class="accordion-content mt-5">
          <div class="accordion-inner grid grid-cols-1 md:grid-cols-2 gap-3.5">
            ${educationHtml}
          </div>
        </div>
      </section>

      <!-- 3. TECH COMPETENCIES AND SKILLS -->
      <section id="section-skills" class="cv-card rounded-3xl p-6 sm:p-8">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div class="cursor-pointer select-none flex-1" data-accordion-toggle="skills-body" data-chevron="skills-chevron">
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="font-mono text-xs uppercase tracking-widest text-[var(--accent-2)]">Core Engineering Stack</span>
              <span id="skillsCountBadge" class="text-xs font-mono px-2.5 py-0.5 rounded-full badge-teal">${skills.length} Categories</span>
            </div>
            <h2 class="text-xl sm:text-2xl font-bold tracking-tight mt-0.5">TECH COMPETENCIES and SKILLS</h2>
          </div>

          <div class="flex items-center gap-2 no-print">
            <input
              id="skillFilterInput"
              type="search"
              placeholder="Filter skills (e.g. COMSOL, Python)..."
              class="site-input rounded-xl px-3 py-1.5 text-xs sm:text-sm w-52 sm:w-64"
            />
            <button type="button" aria-label="Toggle Tech Competencies Section" data-accordion-toggle="skills-body" data-chevron="skills-chevron" class="p-2 rounded-xl border border-[var(--line)] text-[var(--muted)] hover:text-[var(--text)] transition">
              ${CHEVRON_ICON('skills-chevron', false)}
            </button>
          </div>
        </div>

        <div id="skills-body" class="accordion-content mt-6">
          <div id="skillsGrid" class="accordion-inner grid grid-cols-1 md:grid-cols-2 gap-4">
            ${skillsHtml}
          </div>
          <p id="skillsEmptyState" class="hidden text-sm text-[var(--muted)] text-center py-6">No skill categories match that filter.</p>
        </div>
      </section>
    `;
  }

  /* ========================================================================= */
  /* VIEW 2: WORK EXPERIENCE                                                   */
  /* ========================================================================= */
  function renderExperience() {
    const { currentRole, featuredRole, priorRoles } = window.SITE_DATA.experience;
    const container = document.getElementById('view-experience');
    if (!container) return;

    const totalDeliverables = featuredRole.domains.reduce((sum, d) => sum + d.items.length, 0);

    const currentRoleHtml = currentRole
      ? `
          <!-- CURRENT ROLE: ECCENTRIC MACHINES -->
          <section id="eccentric-card-top" class="cv-card rounded-3xl p-6 sm:p-8 border border-teal-400/25">
            <div class="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[var(--line)]">
              <div>
                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full badge-teal text-xs font-mono uppercase tracking-wider">
                  <span class="eyebrow-dot"></span>
                  <span>${escapeHtml(currentRole.dates)} • ${escapeHtml(currentRole.location)}</span>
                </div>
                <h2 class="text-2xl sm:text-4xl font-extrabold tracking-tight mt-3">${escapeHtml(currentRole.company)}</h2>
                <p class="text-base sm:text-lg font-semibold text-[var(--accent)] mt-0.5">
                  ${escapeHtml(currentRole.role)}
                </p>
              </div>
              <span class="font-mono text-xs px-3 py-1.5 rounded-xl badge-teal">Current Role</span>
            </div>

            <p class="mt-5 text-sm sm:text-base text-[var(--muted)] leading-relaxed">
              ${escapeHtml(currentRole.overview)}
            </p>

            <div class="sub-panel rounded-2xl p-5 mt-5">
              <ul class="fleet-list text-sm space-y-1.5">
                ${currentRole.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
              </ul>
            </div>
          </section>`
      : '';

    const railPriorRolesHtml = priorRoles
      .map((role) => {
        const parts = role.title.split(' — ');
        const shortLabel = parts.length > 1 ? parts[0] : role.title;
        const orgLabel = parts.length > 1 ? parts[1] : role.period;
        return `
        <button type="button" class="rail-link flex-col !items-start !gap-0.5 py-1.5" data-jump-role="${role.id}">
          <span class="text-[11px] font-medium text-[var(--text)] leading-tight line-clamp-1 w-full">${escapeHtml(shortLabel)}</span>
          <span class="font-mono text-[10px] text-[var(--muted)] leading-tight line-clamp-1 w-full">${escapeHtml(orgLabel)} • ${escapeHtml(role.period)}</span>
        </button>`;
      })
      .join('');

    const pillarsHtml = featuredRole.pillars
      .map(
        (p) => `
        <button type="button" data-jump-domain="${p.domainId}" class="sub-panel sub-panel-interactive rounded-2xl p-4 text-left">
          <strong class="block text-sm font-bold ${accentTextClass(p.accent)}">${escapeHtml(p.title)}</strong>
          <span class="block text-xs text-[var(--muted)] mt-1">${escapeHtml(p.subtitle)}</span>
        </button>`
      )
      .join('');

    const execBulletsHtml = featuredRole.executiveSummary
      .map((item) => `<li data-exp-bullet>${item}</li>`)
      .join('');

    const domainsHtml = featuredRole.domains
      .map((d) => {
        const isCollapsed = !d.defaultOpen;
        const itemsHtml = d.items
          .map((item) => `<li data-exp-bullet>${item}</li>`)
          .join('');
        const searchBlob = `${d.title} ${d.subtitle} ${d.items.map(stripHtml).join(' ')}`.toLowerCase();

        return `
          <article id="${d.id}" class="fleet-domain-card sub-panel rounded-2xl p-5" data-search="${escapeHtml(searchBlob)}">
            <div class="flex items-start justify-between gap-4 cursor-pointer select-none" data-accordion-toggle="${d.id}-body" data-chevron="${d.id}-chev">
              <div class="flex items-start gap-3.5">
                <span class="font-mono text-xs font-bold px-2.5 py-1 rounded-lg ${accentBadgeClass(d.accent)} mt-0.5 shrink-0">${escapeHtml(d.code)}</span>
                <div>
                  <h3 class="text-base sm:text-lg font-bold">${escapeHtml(d.title)}</h3>
                  <p class="text-xs sm:text-sm text-[var(--muted)]">${escapeHtml(d.subtitle)} <span class="font-mono text-[11px] opacity-80">(${d.items.length} items)</span></p>
                </div>
              </div>
              ${CHEVRON_ICON(`${d.id}-chev`, isCollapsed)}
            </div>
            <div id="${d.id}-body" class="accordion-content ${isCollapsed ? 'collapsed' : ''} mt-4" data-accordion-group="fleet-domains">
              <div class="accordion-inner border-t border-[var(--line)] pt-3.5">
                <ul class="fleet-list text-sm space-y-1.5">
                  ${itemsHtml}
                </ul>
              </div>
            </div>
          </article>`;
      })
      .join('');

    const priorRolesHtml = priorRoles
      .map((role) => {
        const meta = [role.period, role.location].filter(Boolean).join(' • ');
        const bodyContent = role.bullets
          ? `<ul class="fleet-list text-sm space-y-1">${role.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`
          : `<p class="text-sm text-[var(--muted)]">${escapeHtml(role.summary || '')}</p>`;
        const searchBlob = `${role.title} ${meta} ${role.category || ''} ${(role.bullets || []).join(' ')} ${role.summary || ''}`.toLowerCase();

        return `
          <article id="${role.id}" class="prior-role-card timeline-item sub-panel rounded-2xl p-5" data-search="${escapeHtml(searchBlob)}">
            <div class="flex items-start justify-between gap-3 cursor-pointer select-none" data-accordion-toggle="${role.id}-body" data-chevron="${role.id}-chev">
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <span class="font-mono text-xs ${accentTextClass(role.accent)}">${escapeHtml(meta)}</span>
                  ${role.category ? `<span class="font-mono text-[10px] px-2 py-0.5 rounded-full badge-muted">${escapeHtml(role.category)}</span>` : ''}
                </div>
                <h3 class="text-base sm:text-lg font-bold mt-0.5">${escapeHtml(role.title)}</h3>
              </div>
              ${CHEVRON_ICON(`${role.id}-chev`, false)}
            </div>
            <div id="${role.id}-body" class="accordion-content mt-3" data-accordion-group="prior-roles">
              <div class="accordion-inner border-t border-[var(--line)] pt-3">
                ${bodyContent}
              </div>
            </div>
          </article>`;
      })
      .join('');

    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <!-- STICKY QUICK-JUMP NAVIGATION RAIL (Desktop) -->
        <aside class="hidden lg:block lg:col-span-3 sticky top-20 space-y-4 no-print">
          <div class="cv-card rounded-2xl p-4 space-y-3">
            <div>
              <span class="font-mono text-[10px] uppercase tracking-widest text-[var(--accent)]">Experience Navigator</span>
              <div class="mt-2">
                <input
                  id="expFilterInputDesktop"
                  type="search"
                  placeholder="Filter roles &amp; deliverables..."
                  class="exp-filter-input site-input w-full rounded-xl px-3 py-1.5 text-xs"
                />
              </div>
            </div>

            <div class="space-y-1">
              <div class="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)] px-1.5 mb-1">Current Role</div>
              ${
                currentRole
                  ? `<button type="button" class="rail-link font-semibold text-[var(--text)]" data-scroll-id="eccentric-card-top">
                <span class="w-2 h-2 rounded-full bg-[var(--accent)] shrink-0"></span>
                <span class="truncate">${escapeHtml(currentRole.company)}</span>
              </button>`
                  : ''
              }
            </div>

            <div class="pt-2 border-t border-[var(--line)]">
              <div class="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)] px-1.5 mb-1">Prior Roles (${priorRoles.length + 1})</div>
              <div class="space-y-0.5 max-h-[55vh] overflow-y-auto pr-1">
                <button type="button" class="rail-link flex-col !items-start !gap-0.5 py-1.5" data-scroll-id="fleet-card-top">
                  <span class="text-[11px] font-semibold text-[var(--text)] leading-tight line-clamp-1 w-full">${escapeHtml(featuredRole.company)}</span>
                  <span class="font-mono text-[10px] text-[var(--muted)] leading-tight line-clamp-1 w-full">Principle R&amp;D Engineer • ${escapeHtml(featuredRole.dates)}</span>
                </button>
                ${railPriorRolesHtml}
              </div>
            </div>
          </div>
        </aside>

        <!-- MAIN EXPERIENCE CONTENT -->
        <div class="lg:col-span-9 space-y-6">
          <!-- Mobile Filter Bar -->
          <div class="lg:hidden cv-card rounded-2xl p-4 no-print">
            <input
              id="expFilterInputMobile"
              type="search"
              placeholder="Filter Fleet Robotics domains &amp; prior roles (e.g. MuJoCo, EPM, patent)..."
              class="exp-filter-input site-input w-full rounded-xl px-3.5 py-2 text-sm"
            />
          </div>

          ${currentRoleHtml}

          <!-- PREVIOUS FEATURED ROLE: FLEET ROBOTICS -->
          <section id="fleet-card-top" class="cv-card rounded-3xl p-6 sm:p-8">
            <div class="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[var(--line)]">
              <div>
                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full badge-blue text-xs font-mono uppercase tracking-wider">
                  <span>${escapeHtml(featuredRole.dates)} • ${escapeHtml(featuredRole.location)}</span>
                </div>
                <h2 class="text-2xl sm:text-4xl font-extrabold tracking-tight mt-3">${escapeHtml(featuredRole.company)}</h2>
                <p class="text-base sm:text-lg font-semibold text-[var(--accent-2)] mt-0.5">
                  ${escapeHtml(featuredRole.role)}
                </p>
              </div>
              <span class="font-mono text-xs px-3 py-1.5 rounded-xl border border-[var(--line)] bg-white/5 text-[var(--muted)]">
                ${featuredRole.domains.length} Collapsible R&amp;D Domains • ${totalDeliverables} Technical Deliverables
              </span>
            </div>

            <p class="mt-5 text-sm sm:text-base text-[var(--muted)] leading-relaxed">
              ${escapeHtml(featuredRole.overview)}
            </p>

            <!-- 4 Interactive Pillar Cards -->
            <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5 mt-6">
              ${pillarsHtml}
            </div>

            <!-- Executive Summary -->
            <div id="fleet-exec-card" class="sub-panel rounded-2xl p-5 mt-6">
              <div class="flex items-center justify-between gap-4 cursor-pointer select-none" data-accordion-toggle="fleet-exec-summary" data-chevron="fleet-exec-chevron">
                <div>
                  <span class="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">Role Highlights</span>
                  <h3 class="text-base sm:text-lg font-bold">Executive Summary of Impact at Fleet Robotics</h3>
                </div>
                ${CHEVRON_ICON('fleet-exec-chevron', false)}
              </div>
              <div id="fleet-exec-summary" class="accordion-content mt-3">
                <div class="accordion-inner">
                  <ul class="fleet-list text-sm space-y-1.5">
                    ${execBulletsHtml}
                  </ul>
                </div>
              </div>
            </div>

            <!-- Collapsible Technical Deep-Dive Domains Wrapper under Fleet Robotics -->
            <div id="fleet-domains-section" class="sub-panel rounded-2xl p-5 mt-6">
              <div class="flex flex-wrap items-center justify-between gap-4 cursor-pointer select-none" data-accordion-toggle="fleet-domains-wrapper" data-chevron="fleet-domains-chevron">
                <div>
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="font-mono text-xs uppercase tracking-wider text-[var(--accent-2)]">Technical Deep-Dive Domains</span>
                    <span id="fleetFilterCount" class="font-mono text-[11px] px-2 py-0.5 rounded-full badge-teal">${featuredRole.domains.length} / ${featuredRole.domains.length}</span>
                  </div>
                  <h3 class="text-base sm:text-lg font-bold mt-0.5">R&amp;D Domains &amp; Technical Deliverables (${totalDeliverables} Items)</h3>
                </div>
                <button type="button" aria-label="Toggle Fleet Robotics R&D Domains" class="p-1.5 rounded-xl border border-[var(--line)] text-[var(--muted)] hover:text-[var(--text)] transition no-print">
                  ${CHEVRON_ICON('fleet-domains-chevron', true)}
                </button>
              </div>

              <div id="fleet-domains-wrapper" class="accordion-content collapsed mt-4">
                <div class="accordion-inner border-t border-[var(--line)] pt-4">
                  <div class="mb-3.5 flex items-center justify-end gap-2 no-print">
                    <button type="button" data-expand-group="fleet-domains" class="px-3 py-1 rounded-lg text-xs font-medium border border-[var(--line)] text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--accent)] transition">
                      Expand All Domains
                    </button>
                    <button type="button" data-collapse-group="fleet-domains" class="px-3 py-1 rounded-lg text-xs font-medium border border-[var(--line)] text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--accent)] transition">
                      Collapse All Domains
                    </button>
                  </div>

                  <!-- 8 Collapsible Technical Deep-Dive Domains -->
                  <div id="fleetDomainsList" class="space-y-3.5">
                    ${domainsHtml}
                  </div>
                  <p id="fleetEmptyState" class="hidden text-sm text-[var(--muted)] text-center py-6">No Fleet Robotics domains match that filter.</p>
                </div>
              </div>
            </div>
          </section>

          <!-- PRIOR WORK & LEADERSHIP EXPERIENCES -->
          <section id="prior-roles-section" class="cv-card rounded-3xl p-6 sm:p-8">
            <div class="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[var(--line)]">
              <div>
                <span class="font-mono text-xs uppercase tracking-widest text-[var(--accent-2)]">Career Progression</span>
                <h2 class="text-xl sm:text-2xl font-bold tracking-tight mt-0.5">Prior Work &amp; Leadership Experiences</h2>
              </div>
              <div class="flex items-center gap-2 no-print">
                <span id="priorRolesCount" class="text-xs font-mono px-2.5 py-1 rounded-full badge-muted">${priorRoles.length} Roles</span>
                <button type="button" data-expand-group="prior-roles" class="px-2.5 py-1 rounded-lg text-xs font-medium border border-[var(--line)] text-[var(--muted)] hover:text-[var(--text)] transition">
                  Expand All
                </button>
                <button type="button" data-collapse-group="prior-roles" class="px-2.5 py-1 rounded-lg text-xs font-medium border border-[var(--line)] text-[var(--muted)] hover:text-[var(--text)] transition">
                  Collapse All
                </button>
              </div>
            </div>

            <div id="priorRolesList" class="timeline-wrapper mt-6 space-y-3.5">
              ${priorRolesHtml}
            </div>
            <p id="priorRolesEmptyState" class="hidden text-sm text-[var(--muted)] text-center py-6">No prior roles match that filter.</p>
          </section>
        </div>
      </div>
    `;
  }

  /* ========================================================================= */
  /* VIEW 3: MAKING & COMMUNITY                                                */
  /* ========================================================================= */
  function buildIgSlidesHtml(channel) {
    const accentCls = accentTextClass(channel.accent);

    return channel.posts
      .map((postId, idx) => {
        const permalink = `https://www.instagram.com/p/${postId}/`;
        return `
          <div class="ig-slide-card ${idx === 0 ? '' : 'ig-slide-hidden'}" data-ig-col="${channel.key}">
            <div class="ig-embed-shell">
              <blockquote class="instagram-media" data-instgrm-permalink="${permalink}" data-instgrm-version="14">
                <div class="p-5 text-left space-y-2">
                  <span class="font-mono text-xs ${accentCls}">${escapeHtml(channel.handle)}</span>
                  <a href="${permalink}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold ${accentBadgeClass(channel.accent)} hover:opacity-90 transition">
                    <span>View on Instagram</span>
                    ${EXTERNAL_ICON}
                  </a>
                </div>
              </blockquote>
            </div>
          </div>`;
      })
      .join('');
  }

  function buildPhotoSlidesHtml(gallery) {
    return gallery.photos
      .map((photo, idx) => {
        const captionHtml = photo.caption
          ? `<figcaption class="mt-2 text-xs text-[var(--muted)] px-1">${escapeHtml(photo.caption)}</figcaption>`
          : '';
        return `
          <figure class="ig-slide-card ${idx === 0 ? '' : 'ig-slide-hidden'}" data-ig-col="${gallery.key}">
            <div class="rounded-2xl overflow-hidden border border-[var(--line)] bg-black/20 aspect-square flex items-center justify-center">
              <img
                src="${photo.src}"
                alt="${escapeHtml(photo.alt || photo.caption || gallery.title)}"
                class="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                loading="lazy"
              />
            </div>
            ${captionHtml}
          </figure>`;
      })
      .join('');
  }

  function renderMaking() {
    const { channels, artGallery, volunteering } = window.SITE_DATA.making;
    const container = document.getElementById('view-making');
    if (!container) return;

    const makes = channels.makes;
    const bakes = channels.bakes;
    const art = artGallery;

    const volunteeringHtml = volunteering
      .map(
        (v, idx) => `
        <div id="volunteer-${idx}" class="sub-panel rounded-2xl p-4">
          <span class="text-xs font-mono ${accentTextClass(v.accent)}">${escapeHtml(v.period)}</span>
          <p class="text-sm font-semibold mt-1">${escapeHtml(v.text)}</p>
        </div>`
      )
      .join('');

    container.innerHTML = `
      <!-- MAKING, ART & BAKING CAROUSELS -->
      <section class="cv-card rounded-3xl p-6 sm:p-8">
        <div class="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[var(--line)]">
          <h2 class="text-2xl sm:text-3xl font-bold tracking-tight">Making, Art &amp; Baking</h2>

          <div class="flex flex-wrap items-center gap-2 no-print">
            <button
              type="button"
              id="igAutoplayToggleBtn"
              class="px-3 py-1.5 rounded-xl text-xs font-semibold badge-teal hover:opacity-90 transition inline-flex items-center gap-2"
              title="Toggle Autoplay"
            >
              <span id="igAutoplayDot" class="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse"></span>
              <span id="igAutoplayLabel">Autoplay</span>
            </button>

            <div class="inline-flex rounded-xl p-1 border border-[var(--line)] bg-black/20">
              <button
                type="button"
                id="igModeCarouselBtn"
                class="px-3 py-1 rounded-lg text-xs font-semibold badge-teal transition"
              >
                Carousel
              </button>
              <button
                type="button"
                id="igModeGridBtn"
                class="px-3 py-1 rounded-lg text-xs font-medium text-[var(--muted)] hover:text-[var(--text)] border border-transparent transition"
              >
                Grid
              </button>
            </div>
          </div>
        </div>

        <!-- Blocked Embeds Notice (auto-shown only if browser tracking protection blocks Instagram) -->
        <div id="igBlockedNotice" class="hidden mt-4 rounded-2xl border border-amber-400/35 bg-amber-400/10 px-4 py-3 flex flex-wrap items-center justify-between gap-3 no-print">
          <span class="text-xs sm:text-sm text-[var(--muted)]">Instagram embeds are blocked by your browser's tracking protection.</span>
          <button
            type="button"
            id="igRetryEmbedsBtn"
            class="shrink-0 px-3 py-1 rounded-lg text-xs font-semibold badge-gold hover:opacity-90 transition"
          >
            Retry
          </button>
        </div>

        <!-- 3-COLUMN SIDE-BY-SIDE FEED -->
        <div class="mt-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-start">
          <!-- Manufacturing as Art and Sculpture (Local Photos) -->
          <div id="artPanelCard" data-ig-hover="art" class="ig-panel-card sub-panel rounded-2xl p-4 sm:p-5 border border-blue-400/25">
            <div class="flex items-start justify-between gap-2 pb-3 border-b border-[var(--line)]">
              <div>
                <h3 class="text-lg font-bold leading-snug text-[var(--accent-2)]">${escapeHtml(art.title)}</h3>
                <p class="text-xs text-[var(--muted)] mt-0.5">${escapeHtml(art.tagline)}</p>
              </div>
              <span id="artCounterBadge" class="font-mono text-xs px-2.5 py-1 rounded-lg badge-blue font-semibold shrink-0">1 / ${art.photos.length}</span>
            </div>

            <div id="artCarouselToolbar" class="flex items-center justify-between gap-2 my-3 no-print">
              <div class="flex items-center gap-1.5">
                <button type="button" data-ig-step="art" data-ig-delta="-1" aria-label="Previous photo" class="p-1.5 rounded-lg border border-[var(--line)] bg-white/5 hover:border-[var(--accent-2)] transition">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
                </button>
                <button type="button" data-ig-step="art" data-ig-delta="1" aria-label="Next photo" class="p-1.5 rounded-lg border border-[var(--line)] bg-white/5 hover:border-[var(--accent-2)] transition">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                </button>
              </div>
              <div id="artDotsBar" class="flex items-center gap-1.5"></div>
            </div>

            <div id="artViewport" class="ig-carousel-viewport space-y-4">
              ${buildPhotoSlidesHtml(art)}
            </div>
          </div>

          <!-- @nick_makes_stuff -->
          <div id="makesPanelCard" data-ig-hover="makes" class="ig-panel-card sub-panel rounded-2xl p-4 sm:p-5 border border-teal-400/25">
            <div class="flex items-start justify-between gap-2 pb-3 border-b border-[var(--line)]">
              <div>
                <h3 class="text-lg font-bold">
                  <a href="${makes.profileUrl}" target="_blank" rel="noopener noreferrer" class="hover:text-[var(--accent)] transition inline-flex items-center gap-1.5">
                    <span>${escapeHtml(makes.handle)}</span>
                    ${EXTERNAL_ICON}
                  </a>
                </h3>
                <p class="text-xs text-[var(--muted)] mt-0.5">${escapeHtml(makes.tagline)}</p>
              </div>
              <span id="makesCounterBadge" class="font-mono text-xs px-2.5 py-1 rounded-lg badge-teal font-semibold shrink-0">1 / ${makes.posts.length}</span>
            </div>

            <div id="makesCarouselToolbar" class="flex items-center justify-between gap-2 my-3 no-print">
              <div class="flex items-center gap-1.5">
                <button type="button" data-ig-step="makes" data-ig-delta="-1" aria-label="Previous post" class="p-1.5 rounded-lg border border-[var(--line)] bg-white/5 hover:border-[var(--accent)] transition">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
                </button>
                <button type="button" data-ig-step="makes" data-ig-delta="1" aria-label="Next post" class="p-1.5 rounded-lg border border-[var(--line)] bg-white/5 hover:border-[var(--accent)] transition">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                </button>
              </div>
              <div id="makesDotsBar" class="flex items-center gap-1.5"></div>
            </div>

            <div id="makesViewport" class="ig-carousel-viewport space-y-4">
              ${buildIgSlidesHtml(makes)}
            </div>
          </div>

          <!-- @nick_bakes_stuff -->
          <div id="bakesPanelCard" data-ig-hover="bakes" class="ig-panel-card sub-panel rounded-2xl p-4 sm:p-5 border border-amber-400/25">
            <div class="flex items-start justify-between gap-2 pb-3 border-b border-[var(--line)]">
              <div>
                <h3 class="text-lg font-bold">
                  <a href="${bakes.profileUrl}" target="_blank" rel="noopener noreferrer" class="hover:text-[var(--accent-3)] transition inline-flex items-center gap-1.5">
                    <span>${escapeHtml(bakes.handle)}</span>
                    ${EXTERNAL_ICON}
                  </a>
                </h3>
                <p class="text-xs text-[var(--muted)] mt-0.5">${escapeHtml(bakes.tagline)}</p>
              </div>
              <span id="bakesCounterBadge" class="font-mono text-xs px-2.5 py-1 rounded-lg badge-gold font-semibold shrink-0">1 / ${bakes.posts.length}</span>
            </div>

            <div id="bakesCarouselToolbar" class="flex items-center justify-between gap-2 my-3 no-print">
              <div class="flex items-center gap-1.5">
                <button type="button" data-ig-step="bakes" data-ig-delta="-1" aria-label="Previous post" class="p-1.5 rounded-lg border border-[var(--line)] bg-white/5 hover:border-[var(--accent-3)] transition">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
                </button>
                <button type="button" data-ig-step="bakes" data-ig-delta="1" aria-label="Next post" class="p-1.5 rounded-lg border border-[var(--line)] bg-white/5 hover:border-[var(--accent-3)] transition">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                </button>
              </div>
              <div id="bakesDotsBar" class="flex items-center gap-1.5"></div>
            </div>

            <div id="bakesViewport" class="ig-carousel-viewport space-y-4">
              ${buildIgSlidesHtml(bakes)}
            </div>
          </div>
        </div>
      </section>

      <!-- VOLUNTEERING & HOBBIES -->
      <section id="section-volunteering" class="cv-card rounded-3xl p-6 sm:p-8">
        <div class="flex items-center justify-between gap-4 cursor-pointer select-none" data-accordion-toggle="volunteering-body" data-chevron="volunteering-chevron">
          <h2 class="text-xl sm:text-2xl font-bold tracking-tight">Volunteering &amp; Hobbies</h2>
          <button type="button" aria-label="Toggle Volunteering Section" class="p-2 rounded-xl border border-[var(--line)] text-[var(--muted)] hover:text-[var(--text)] transition no-print">
            ${CHEVRON_ICON('volunteering-chevron', false)}
          </button>
        </div>

        <div id="volunteering-body" class="accordion-content mt-5">
          <div class="accordion-inner grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            ${volunteeringHtml}
          </div>
        </div>
      </section>
    `;
  }

  /* ========================================================================= */
  /* VIEW 4: PUBLICATIONS & AWARDS                                             */
  /* ========================================================================= */
  function renderPublications() {
    const { profile, publications, awards } = window.SITE_DATA;
    const container = document.getElementById('view-publications');
    if (!container) return;

    const counts = {
      all: publications.length,
      journal: publications.filter((p) => p.type === 'journal').length,
      conference: publications.filter((p) => p.type === 'conference').length,
      thesis: publications.filter((p) => p.type === 'thesis').length,
      talk: publications.filter((p) => p.type === 'talk').length
    };

    const typeLabels = {
      journal: 'Journal / Article',
      conference: 'Conference',
      thesis: 'Thesis / Patent',
      talk: 'Talk / Outreach'
    };

    const pubsHtml = publications
      .map((pub, idx) => {
        const bodyText = pub.title
          ? `${escapeHtml(pub.venue)} – <strong class="font-bold text-[var(--text)]">${escapeHtml(pub.title)}</strong>`
          : `${escapeHtml(pub.venue)} – ${escapeHtml(pub.description || '')}`;
        const searchBlob = `${pub.year} ${pub.type} ${pub.venue} ${pub.title || ''} ${pub.description || ''}`.toLowerCase();

        return `
          <article id="pub-${idx}" class="pub-item sub-panel rounded-xl p-4 flex flex-col sm:flex-row sm:items-start gap-2.5 sm:gap-3" data-pub-type="${pub.type}" data-search="${escapeHtml(searchBlob)}">
            <div class="flex items-center gap-2 shrink-0">
              <span class="text-xs font-mono px-2 py-0.5 rounded ${accentBadgeClass(pub.accent)}">${escapeHtml(pub.year)}</span>
              <span class="text-[10px] font-mono px-2 py-0.5 rounded badge-muted uppercase tracking-wide">${escapeHtml(typeLabels[pub.type] || pub.type)}</span>
            </div>
            <p class="text-sm leading-relaxed">${bodyText}</p>
          </article>`;
      })
      .join('');

    const awardsHtml = awards
      .map(
        (aw, idx) => `
        <article id="award-${idx}" class="sub-panel rounded-xl p-4">
          <span class="font-mono text-xs ${accentTextClass(aw.accent)}">${escapeHtml(aw.date)}</span>
          <p class="text-sm font-medium mt-1">${escapeHtml(aw.text)}</p>
        </article>`
      )
      .join('');

    container.innerHTML = `
      <!-- PUBLICATIONS & PRESENTATIONS -->
      <section id="section-publications" class="cv-card rounded-3xl p-6 sm:p-8">
        <div class="flex flex-wrap items-center justify-between gap-4 cursor-pointer select-none" data-accordion-toggle="publications-body" data-chevron="publications-chevron">
          <div>
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">Peer-Reviewed Journals, Patents &amp; Talks</span>
              <span id="pubCountBadge" class="text-xs font-mono px-2.5 py-0.5 rounded-full badge-teal">${publications.length} Entries</span>
              <a
                href="${profile.links.googleScholar}"
                target="_blank"
                rel="noopener noreferrer"
                onclick="event.stopPropagation()"
                class="text-xs font-semibold text-[var(--accent-2)] hover:underline inline-flex items-center gap-1"
              >
                <span>Google Scholar</span>
                ${EXTERNAL_ICON}
              </a>
            </div>
            <h2 class="text-xl sm:text-2xl font-bold tracking-tight mt-0.5">PUBLICATIONS &amp; PRESENTATIONS</h2>
          </div>
          <button type="button" aria-label="Toggle Publications Section" class="p-2 rounded-xl border border-[var(--line)] text-[var(--muted)] hover:text-[var(--text)] transition no-print">
            ${CHEVRON_ICON('publications-chevron', false)}
          </button>
        </div>

        <!-- Category Filters + Search -->
        <div class="mt-4 flex flex-wrap items-center justify-between gap-3 no-print">
          <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter publications by type">
            <button type="button" data-pub-filter="all" class="pub-filter-btn px-3 py-1 rounded-xl text-xs font-semibold badge-teal transition">All (${counts.all})</button>
            <button type="button" data-pub-filter="journal" class="pub-filter-btn px-3 py-1 rounded-xl text-xs font-medium text-[var(--muted)] hover:text-[var(--text)] border border-[var(--line)] transition">Journals (${counts.journal})</button>
            <button type="button" data-pub-filter="conference" class="pub-filter-btn px-3 py-1 rounded-xl text-xs font-medium text-[var(--muted)] hover:text-[var(--text)] border border-[var(--line)] transition">Conferences (${counts.conference})</button>
            <button type="button" data-pub-filter="thesis" class="pub-filter-btn px-3 py-1 rounded-xl text-xs font-medium text-[var(--muted)] hover:text-[var(--text)] border border-[var(--line)] transition">Thesis (${counts.thesis})</button>
            <button type="button" data-pub-filter="talk" class="pub-filter-btn px-3 py-1 rounded-xl text-xs font-medium text-[var(--muted)] hover:text-[var(--text)] border border-[var(--line)] transition">Talks &amp; Outreach (${counts.talk})</button>
          </div>
          <input
            id="pubSearchInput"
            type="search"
            placeholder="Filter publications..."
            class="site-input rounded-xl px-3 py-1.5 text-xs sm:text-sm w-full sm:w-56"
          />
        </div>

        <div id="publications-body" class="accordion-content mt-5">
          <div id="publicationsList" class="accordion-inner space-y-2.5">
            ${pubsHtml}
          </div>
          <p id="pubsEmptyState" class="hidden text-sm text-[var(--muted)] text-center py-6">No publications match that filter.</p>
        </div>
      </section>

      <!-- ACHIEVEMENTS & AWARDS -->
      <section id="section-awards" class="cv-card rounded-3xl p-6 sm:p-8">
        <div class="flex items-center justify-between gap-4 cursor-pointer select-none" data-accordion-toggle="awards-body" data-chevron="awards-chevron">
          <div>
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="font-mono text-xs uppercase tracking-widest text-[var(--accent-3)]">Fellowships &amp; Academic Honors</span>
              <span class="text-xs font-mono px-2.5 py-0.5 rounded-full badge-teal">${awards.length} Awards</span>
            </div>
            <h2 class="text-xl sm:text-2xl font-bold tracking-tight mt-0.5">ACHIEVEMENTS &amp; AWARDS</h2>
          </div>
          <button type="button" aria-label="Toggle Awards Section" class="p-2 rounded-xl border border-[var(--line)] text-[var(--muted)] hover:text-[var(--text)] transition no-print">
            ${CHEVRON_ICON('awards-chevron', false)}
          </button>
        </div>

        <div id="awards-body" class="accordion-content mt-5">
          <div class="accordion-inner grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            ${awardsHtml}
          </div>
        </div>
      </section>
    `;
  }

  /* ========================================================================= */
  /* FOOTER                                                                    */
  /* ========================================================================= */
  function renderFooter() {
    const { profile } = window.SITE_DATA;
    const footer = document.getElementById('site-footer');
    if (!footer) return;

    footer.innerHTML = `
      <div class="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-2">
        <span class="font-bold text-[var(--text)]">${escapeHtml(profile.fullTitle)}</span>
        <span>•</span>
        <span>${escapeHtml(profile.role)}</span>
        <span>•</span>
        <a href="${profile.links.linkedin}" target="_blank" rel="noopener noreferrer" class="text-[var(--accent)] hover:underline">LinkedIn</a>
        <span>•</span>
        <a href="${profile.links.googleScholar}" target="_blank" rel="noopener noreferrer" class="text-[var(--accent)] hover:underline">Google Scholar</a>
        <span>•</span>
        <a href="${profile.links.igMakes}" target="_blank" rel="noopener noreferrer" class="text-[var(--accent-2)] hover:underline">@nick_makes_stuff</a>
        <span>•</span>
        <a href="${profile.links.igBakes}" target="_blank" rel="noopener noreferrer" class="text-[var(--accent-3)] hover:underline">@nick_bakes_stuff</a>
      </div>
      <p class="text-xs opacity-75">Interactive Curriculum Vitae &amp; Personal Portfolio</p>
    `;
  }

  window.renderAllViews = function () {
    renderOverview();
    renderExperience();
    renderMaking();
    renderPublications();
    renderFooter();
  };
})();
