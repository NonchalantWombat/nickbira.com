/**
 * Interactive Controller for Nicholas P. Bira, PhD Website
 * --------------------------------------------------------
 * Handles:
 *  - Tab navigation & URL hash routing (#overview, #experience, #making, #publications)
 *  - Collapsible accordions & Expand/Collapse All groups
 *  - Global Search / Command Palette (Ctrl+K or /) with deep-linking & highlight pulse
 *  - In-section filters (Skills, Experience, Publications)
 *  - Dual side-by-side Instagram carousels (alternating autoplay, hover pause, swap, grid mode)
 *  - Dark / Light theme toggle persisted in localStorage
 */
(function () {
  'use strict';

  const TABS = ['overview', 'experience', 'making', 'publications'];
  let activeTab = 'overview';

  // Carousel State (art, makes, bakes)
  const CAROUSEL_COLS = ['art', 'makes', 'bakes'];
  let igDisplayMode = 'carousel'; // 'carousel' | 'grid'
  const igColumnState = { art: 0, makes: 0, bakes: 0 };
  let igAutoplayEnabled = true;
  let igHoverPaused = false;
  let igNextColIndex = 0;
  let igTickProgress = 0;
  const IG_TIMER_STEP_MS = 100;
  let igAutoplayIntervalId = null;
  let igScriptState = 'idle'; // 'idle' | 'loading' | 'loaded' | 'blocked'
  let igVerifyTimerId = null;

  // Publications Filter State
  let activePubType = 'all';

  // Search Index Cache
  let searchIndex = [];

  /* ========================================================================= */
  /* NAVIGATION & HASH ROUTING                                                 */
  /* ========================================================================= */
  function activateTab(tabKey, options = {}) {
    if (!TABS.includes(tabKey)) tabKey = 'overview';
    activeTab = tabKey;

    TABS.forEach((key) => {
      const panel = document.getElementById(`view-${key}`);
      const btn = document.getElementById(`tab-btn-${key}`);
      const isActive = key === tabKey;

      if (panel) {
        panel.classList.toggle('active-view', isActive);
      }

      if (btn) {
        btn.className = isActive
          ? 'nav-tab-btn px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold badge-teal transition'
          : 'nav-tab-btn px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium text-[var(--muted)] hover:text-[var(--text)] border border-transparent transition';
      }
    });

    if (options.updateHash !== false) {
      const desiredHash = `#${tabKey}`;
      if (window.location.hash !== desiredHash) {
        history.replaceState(null, '', desiredHash);
      }
    }

    if (options.scrollToTop !== false) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    if (tabKey === 'making') {
      renderAllIgColumns();
      updateTurnHighlightUI();
      ensureInstagramEmbedsLoaded();
    }
  }

  function jumpToElement(tabKey, elementId, accordionBodyId, chevronId) {
    activateTab(tabKey, { scrollToTop: !elementId });

    // Ensure parent Fleet Robotics R&D Domains wrapper opens when jumping to any domain
    if (elementId && elementId.startsWith('fleet-sec-')) {
      setAccordionState('fleet-domains-wrapper', 'fleet-domains-chevron', true);
    }

    if (accordionBodyId) {
      setAccordionState(accordionBodyId, chevronId, true);
    }

    if (elementId) {
      requestAnimationFrame(() => {
        const el = document.getElementById(elementId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          el.classList.remove('flash-highlight');
          void el.offsetWidth;
          el.classList.add('flash-highlight');
        }
      });
    }
  }

  /* ========================================================================= */
  /* ACCORDIONS                                                                */
  /* ========================================================================= */
  function setAccordionState(bodyId, chevronId, shouldOpen) {
    const body = document.getElementById(bodyId);
    const chevron = chevronId ? document.getElementById(chevronId) : null;
    if (!body) return;

    body.classList.toggle('collapsed', !shouldOpen);
    if (chevron) {
      chevron.classList.toggle('rotated', !shouldOpen);
    }
  }

  function toggleAccordion(bodyId, chevronId) {
    const body = document.getElementById(bodyId);
    if (!body) return;
    const isCollapsed = body.classList.contains('collapsed');
    setAccordionState(bodyId, chevronId, isCollapsed);
  }

  function setAccordionGroup(groupName, shouldOpen) {
    document.querySelectorAll(`[data-accordion-group="${groupName}"]`).forEach((body) => {
      const bodyId = body.id;
      const toggleEl = document.querySelector(`[data-accordion-toggle="${bodyId}"]`);
      const chevronId = toggleEl ? toggleEl.getAttribute('data-chevron') : null;
      setAccordionState(bodyId, chevronId, shouldOpen);
    });
  }

  /* ========================================================================= */
  /* IN-SECTION FILTERS (SKILLS, EXPERIENCE, PUBLICATIONS)                     */
  /* ========================================================================= */
  function applySkillFilter(query) {
    const q = query.trim().toLowerCase();
    const cards = Array.from(document.querySelectorAll('.skill-card'));
    let visible = 0;

    cards.forEach((card) => {
      const hay = card.getAttribute('data-search') || '';
      const match = !q || hay.includes(q);
      card.classList.toggle('hidden', !match);
      if (match) visible++;
    });

    const badge = document.getElementById('skillsCountBadge');
    if (badge) {
      badge.textContent = q ? `${visible} / ${cards.length} Matching` : `${cards.length} Categories`;
    }

    const empty = document.getElementById('skillsEmptyState');
    if (empty) empty.classList.toggle('hidden', visible > 0);
  }

  function applyExperienceFilter(query) {
    const q = query.trim().toLowerCase();

    // Sync desktop and mobile inputs
    document.querySelectorAll('.exp-filter-input').forEach((inp) => {
      if (inp.value !== query) inp.value = query;
    });

    // Filter Fleet Robotics domains
    const domainCards = Array.from(document.querySelectorAll('.fleet-domain-card'));
    let visibleDomains = 0;
    domainCards.forEach((card) => {
      const hay = card.getAttribute('data-search') || '';
      const match = !q || hay.includes(q);
      card.classList.toggle('hidden', !match);
      if (match) {
        visibleDomains++;
        if (q) {
          setAccordionState(`${card.id}-body`, `${card.id}-chev`, true);
        }
      }
    });

    if (q && visibleDomains > 0) {
      setAccordionState('fleet-domains-wrapper', 'fleet-domains-chevron', true);
    }

    const fleetBadge = document.getElementById('fleetFilterCount');
    if (fleetBadge) fleetBadge.textContent = `${visibleDomains} / ${domainCards.length}`;
    const fleetEmpty = document.getElementById('fleetEmptyState');
    if (fleetEmpty) fleetEmpty.classList.toggle('hidden', visibleDomains > 0);

    // Filter Prior Roles
    const roleCards = Array.from(document.querySelectorAll('.prior-role-card'));
    let visibleRoles = 0;
    roleCards.forEach((card) => {
      const hay = card.getAttribute('data-search') || '';
      const match = !q || hay.includes(q);
      card.classList.toggle('hidden', !match);
      if (match) visibleRoles++;
    });

    const rolesBadge = document.getElementById('priorRolesCount');
    if (rolesBadge) {
      rolesBadge.textContent = q ? `${visibleRoles} / ${roleCards.length} Roles` : `${roleCards.length} Roles`;
    }
    const rolesEmpty = document.getElementById('priorRolesEmptyState');
    if (rolesEmpty) rolesEmpty.classList.toggle('hidden', visibleRoles > 0);
  }

  function applyPublicationFilters() {
    const searchInput = document.getElementById('pubSearchInput');
    const q = searchInput ? searchInput.value.trim().toLowerCase() : '';
    const items = Array.from(document.querySelectorAll('.pub-item'));
    let visible = 0;

    items.forEach((item) => {
      const type = item.getAttribute('data-pub-type');
      const hay = item.getAttribute('data-search') || '';
      const typeMatch = activePubType === 'all' || type === activePubType;
      const textMatch = !q || hay.includes(q);
      const show = typeMatch && textMatch;
      item.classList.toggle('hidden', !show);
      if (show) visible++;
    });

    const badge = document.getElementById('pubCountBadge');
    if (badge) {
      badge.textContent = activePubType !== 'all' || q ? `${visible} / ${items.length} Entries` : `${items.length} Entries`;
    }

    const empty = document.getElementById('pubsEmptyState');
    if (empty) empty.classList.toggle('hidden', visible > 0);
  }

  /* ========================================================================= */
  /* GLOBAL SEARCH / COMMAND PALETTE                                           */
  /* ========================================================================= */
  function buildSearchIndex() {
    const data = window.SITE_DATA;
    const entries = [];

    data.education.forEach((edu) => {
      entries.push({
        category: 'Education',
        title: `${edu.title} — ${edu.institution}`,
        snippet: edu.details.map((d) => `${d.label}: ${d.value}`).join(' • '),
        tab: 'overview',
        elementId: `edu-${edu.id}`,
        accordionBodyId: 'education-body',
        chevronId: 'education-chevron'
      });
    });

    data.skills.forEach((skill) => {
      entries.push({
        category: 'Skills',
        title: `${skill.code} / ${skill.title}`,
        snippet: `${skill.description} ${(skill.tags || []).join(' ')}`,
        tab: 'overview',
        elementId: `skill-${skill.code}`,
        accordionBodyId: 'skills-body',
        chevronId: 'skills-chevron'
      });
    });

    if (data.experience.currentRole) {
      const cr = data.experience.currentRole;
      entries.push({
        category: `${cr.company} • Current Role`,
        title: `${cr.role} — ${cr.company} (${cr.dates})`,
        snippet: `${cr.overview} ${(cr.highlights || []).join(' ')}`,
        tab: 'experience',
        elementId: 'eccentric-card-top'
      });
    }

    data.experience.featuredRole.executiveSummary.forEach((bullet) => {
      const clean = bullet.replace(/<[^>]*>/g, '');
      entries.push({
        category: 'Fleet Robotics • Summary',
        title: clean.slice(0, 95) + (clean.length > 95 ? '…' : ''),
        snippet: clean,
        tab: 'experience',
        elementId: 'fleet-exec-card',
        accordionBodyId: 'fleet-exec-summary',
        chevronId: 'fleet-exec-chevron'
      });
    });

    data.experience.featuredRole.domains.forEach((dom) => {
      entries.push({
        category: `Fleet Robotics • ${dom.shortTitle}`,
        title: `${dom.code} — ${dom.title}`,
        snippet: `${dom.subtitle} ${dom.items.map((i) => i.replace(/<[^>]*>/g, '')).join(' ')}`,
        tab: 'experience',
        elementId: dom.id,
        accordionBodyId: `${dom.id}-body`,
        chevronId: `${dom.id}-chev`
      });
    });

    data.experience.priorRoles.forEach((role) => {
      entries.push({
        category: 'Prior Experience',
        title: `${role.title} (${role.period})`,
        snippet: (role.bullets || [role.summary || '']).join(' '),
        tab: 'experience',
        elementId: role.id,
        accordionBodyId: `${role.id}-body`,
        chevronId: `${role.id}-chev`
      });
    });

    data.publications.forEach((pub, idx) => {
      entries.push({
        category: `Publication • ${pub.year}`,
        title: pub.title || pub.venue,
        snippet: `${pub.venue} ${pub.title || ''} ${pub.description || ''}`,
        tab: 'publications',
        elementId: `pub-${idx}`,
        accordionBodyId: 'publications-body',
        chevronId: 'publications-chevron'
      });
    });

    data.awards.forEach((aw, idx) => {
      entries.push({
        category: `Award • ${aw.date}`,
        title: aw.text,
        snippet: aw.text,
        tab: 'publications',
        elementId: `award-${idx}`,
        accordionBodyId: 'awards-body',
        chevronId: 'awards-chevron'
      });
    });

    data.making.volunteering.forEach((v, idx) => {
      entries.push({
        category: 'Volunteering & Hobbies',
        title: v.text,
        snippet: `${v.period} ${v.text}`,
        tab: 'making',
        elementId: `volunteer-${idx}`,
        accordionBodyId: 'volunteering-body',
        chevronId: 'volunteering-chevron'
      });
    });

    searchIndex = entries.map((e) => ({
      ...e,
      haystack: `${e.category} ${e.title} ${e.snippet}`.toLowerCase()
    }));
  }

  function openSearchModal() {
    const modal = document.getElementById('searchModal');
    const input = document.getElementById('globalSearchInput');
    if (!modal || !input) return;
    modal.classList.remove('hidden');
    input.value = '';
    renderSearchResults('');
    setTimeout(() => input.focus(), 20);
  }

  function closeSearchModal() {
    const modal = document.getElementById('searchModal');
    if (modal) modal.classList.add('hidden');
  }

  function renderSearchResults(query) {
    const container = document.getElementById('globalSearchResults');
    const countLabel = document.getElementById('globalSearchCount');
    if (!container) return;

    const q = query.trim().toLowerCase();
    const matches = q
      ? searchIndex.filter((item) => item.haystack.includes(q)).slice(0, 20)
      : searchIndex.filter((item) => ['Education', 'Skills', 'Fleet Robotics • EPM Adhesion', 'Publication • 2022'].includes(item.category)).slice(0, 8);

    if (countLabel) {
      countLabel.textContent = q
        ? `${matches.length} result${matches.length === 1 ? '' : 's'} shown`
        : 'Suggested quick jumps — or type any keyword';
    }

    if (matches.length === 0) {
      container.innerHTML = `<div class="p-6 text-center text-sm text-[var(--muted)]">No matching entries found for "<strong>${query.replace(/</g, '&lt;')}</strong>".</div>`;
      return;
    }

    container.innerHTML = '';
    matches.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'w-full text-left p-3 rounded-xl border border-transparent hover:border-[var(--line-hover)] hover:bg-white/[0.04] transition flex flex-col gap-0.5';
      btn.innerHTML = `
        <div class="flex items-center justify-between gap-2">
          <span class="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">${item.category}</span>
          <span class="font-mono text-[10px] text-[var(--muted)]">#${item.tab}</span>
        </div>
        <div class="text-sm font-semibold text-[var(--text)] line-clamp-1">${item.title}</div>
        <div class="text-xs text-[var(--muted)] line-clamp-1">${item.snippet}</div>
      `;
      btn.addEventListener('click', () => {
        closeSearchModal();
        jumpToElement(item.tab, item.elementId, item.accordionBodyId, item.chevronId);
      });
      container.appendChild(btn);
    });
  }

  /* ========================================================================= */
  /* DUAL INSTAGRAM CAROUSELS                                                  */
  /* ========================================================================= */
  function setInstagramViewMode(mode) {
    igDisplayMode = mode;
    const carouselBtn = document.getElementById('igModeCarouselBtn');
    const gridBtn = document.getElementById('igModeGridBtn');
    const artToolbar = document.getElementById('artCarouselToolbar');
    const makesToolbar = document.getElementById('makesCarouselToolbar');
    const bakesToolbar = document.getElementById('bakesCarouselToolbar');
    const statusStrip = document.getElementById('igAutoplayStatusStrip');

    const isGrid = mode === 'grid';
    if (carouselBtn) {
      carouselBtn.className = isGrid
        ? 'px-3 py-1 rounded-lg text-xs font-medium text-[var(--muted)] hover:text-[var(--text)] border border-transparent transition'
        : 'px-3 py-1 rounded-lg text-xs font-semibold badge-teal transition';
    }
    if (gridBtn) {
      gridBtn.className = isGrid
        ? 'px-3 py-1 rounded-lg text-xs font-semibold badge-teal transition'
        : 'px-3 py-1 rounded-lg text-xs font-medium text-[var(--muted)] hover:text-[var(--text)] border border-transparent transition';
    }
    if (artToolbar) artToolbar.classList.toggle('hidden', isGrid);
    if (makesToolbar) makesToolbar.classList.toggle('hidden', isGrid);
    if (bakesToolbar) bakesToolbar.classList.toggle('hidden', isGrid);
    if (statusStrip) statusStrip.classList.toggle('hidden', isGrid);

    renderAllIgColumns();
    updateTurnHighlightUI();
    processInstagramEmbeds();
  }

  function swapInstagramPanels() {
    const makesViewport = document.getElementById('makesViewport');
    const bakesViewport = document.getElementById('bakesViewport');
    if (!makesViewport || !bakesViewport) return;

    const makesSlides = Array.from(makesViewport.querySelectorAll('.ig-slide-card'));
    const bakesSlides = Array.from(bakesViewport.querySelectorAll('.ig-slide-card'));

    makesSlides.forEach((slide) => {
      slide.setAttribute('data-ig-col', 'bakes');
      bakesViewport.appendChild(slide);
    });

    bakesSlides.forEach((slide) => {
      slide.setAttribute('data-ig-col', 'makes');
      makesViewport.appendChild(slide);
    });

    igColumnState.makes = 0;
    igColumnState.bakes = 0;
    igTickProgress = 0;
    renderAllIgColumns();
    processInstagramEmbeds();
  }

  function stepIgColumn(colKey, delta, resetTimer = false) {
    const slides = Array.from(document.querySelectorAll(`.ig-slide-card[data-ig-col="${colKey}"]`));
    if (slides.length === 0) return;
    igColumnState[colKey] = (igColumnState[colKey] + delta + slides.length) % slides.length;
    if (resetTimer) igTickProgress = 0;
    renderSingleIgColumn(colKey);
    processInstagramEmbeds();
  }

  function jumpToIgSlide(colKey, index) {
    igColumnState[colKey] = index;
    igTickProgress = 0;
    renderSingleIgColumn(colKey);
    processInstagramEmbeds();
  }

  function renderSingleIgColumn(colKey) {
    const slides = Array.from(document.querySelectorAll(`.ig-slide-card[data-ig-col="${colKey}"]`));
    if (slides.length === 0) return;
    if (igColumnState[colKey] >= slides.length) igColumnState[colKey] = 0;

    const currentIndex = igColumnState[colKey];
    slides.forEach((slide, idx) => {
      if (igDisplayMode === 'grid') {
        slide.classList.remove('ig-slide-hidden');
      } else {
        slide.classList.toggle('ig-slide-hidden', idx !== currentIndex);
      }
    });

    const badge = document.getElementById(`${colKey}CounterBadge`);
    if (badge) badge.textContent = `${currentIndex + 1} / ${slides.length}`;

    const dotsBar = document.getElementById(`${colKey}DotsBar`);
    if (dotsBar) {
      dotsBar.innerHTML = '';
      const activeDotClass =
        colKey === 'art'
          ? 'bg-[var(--accent-2)]'
          : colKey === 'makes'
          ? 'bg-[var(--accent)]'
          : 'bg-[var(--accent-3)]';
      slides.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', `Slide ${idx + 1}`);
        dot.addEventListener('click', () => jumpToIgSlide(colKey, idx));
        dot.className =
          idx === currentIndex
            ? `w-5 h-2 rounded-full ${activeDotClass} transition-all`
            : 'w-2 h-2 rounded-full bg-white/25 hover:bg-white/50 transition-all';
        dotsBar.appendChild(dot);
      });
    }
  }

  function renderAllIgColumns() {
    CAROUSEL_COLS.forEach((colKey) => renderSingleIgColumn(colKey));
  }

  function toggleIgAutoplay() {
    igAutoplayEnabled = !igAutoplayEnabled;
    igTickProgress = 0;

    const btn = document.getElementById('igAutoplayToggleBtn');
    const dot = document.getElementById('igAutoplayDot');
    const label = document.getElementById('igAutoplayLabel');
    const progressBar = document.getElementById('igAutoplayProgressBar');

    if (igAutoplayEnabled) {
      if (btn) btn.className = 'px-3 py-1.5 rounded-xl text-xs font-semibold badge-teal hover:opacity-90 transition inline-flex items-center gap-2';
      if (dot) dot.className = 'w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse';
      if (label) label.textContent = 'Autoplay';
    } else {
      if (btn) btn.className = 'px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/5 text-[var(--muted)] border border-[var(--line)] hover:text-[var(--text)] transition inline-flex items-center gap-2';
      if (dot) dot.className = 'w-2 h-2 rounded-full bg-slate-400';
      if (label) label.textContent = 'Paused';
      if (progressBar) progressBar.style.width = '0%';
    }

    updateTurnHighlightUI();
  }

  function setIgHoverPause(isHovering, colKey) {
    igHoverPaused = isHovering;
    const hoverStatus = document.getElementById('igHoverPauseStatus');
    if (!hoverStatus) return;

    if (isHovering && igAutoplayEnabled) {
      const handleName = colKey === 'makes' ? '@nick_makes_stuff' : '@nick_bakes_stuff';
      hoverStatus.textContent = `Paused while inspecting ${handleName}`;
      hoverStatus.className = 'text-[var(--accent)] font-semibold';
    } else {
      hoverStatus.textContent = 'Hover over either carousel to pause';
      hoverStatus.className = 'text-[var(--muted)]';
    }
  }

  function updateTurnHighlightUI() {
    const activeCol = CAROUSEL_COLS[igNextColIndex];
    CAROUSEL_COLS.forEach((colKey) => {
      const card = document.getElementById(`${colKey}PanelCard`);
      if (card) {
        card.classList.toggle(
          'ig-panel-active-turn',
          igAutoplayEnabled && igDisplayMode === 'carousel' && colKey === activeCol
        );
      }
    });
  }

  function startAlternatingAutoplayLoop() {
    if (igAutoplayIntervalId) clearInterval(igAutoplayIntervalId);
    const intervalMs = (window.SITE_DATA.making && window.SITE_DATA.making.autoplayIntervalMs) || 2500;

    igAutoplayIntervalId = setInterval(() => {
      const makingView = document.getElementById('view-making');
      const isMakingVisible = makingView && makingView.classList.contains('active-view');
      if (!igAutoplayEnabled || igHoverPaused || igDisplayMode !== 'carousel' || !isMakingVisible) {
        return;
      }

      igTickProgress += (IG_TIMER_STEP_MS / intervalMs) * 100;
      if (igTickProgress >= 100) {
        igTickProgress = 0;
        const colKey = CAROUSEL_COLS[igNextColIndex];
        stepIgColumn(colKey, 1, false);
        igNextColIndex = (igNextColIndex + 1) % CAROUSEL_COLS.length;
        updateTurnHighlightUI();
      }
    }, IG_TIMER_STEP_MS);
  }

  function setIgBlockedNoticeVisible(show) {
    const notice = document.getElementById('igBlockedNotice');
    if (notice) notice.classList.toggle('hidden', !show);
  }

  function scheduleInstagramVerification() {
    if (igVerifyTimerId) clearTimeout(igVerifyTimerId);
    igVerifyTimerId = setTimeout(() => {
      const makingView = document.getElementById('view-making');
      if (!makingView || !makingView.classList.contains('active-view')) return;

      const hasInstgrm = Boolean(window.instgrm && window.instgrm.Embeds);
      const renderedIframes = makingView.querySelectorAll('iframe.instagram-media-rendered, iframe[src*="instagram.com"]').length;
      if (!hasInstgrm || renderedIframes === 0) {
        setIgBlockedNoticeVisible(true);
      } else {
        setIgBlockedNoticeVisible(false);
      }
    }, 3500);
  }

  function processInstagramEmbeds() {
    const makingView = document.getElementById('view-making');
    if (!makingView || !makingView.classList.contains('active-view')) return;

    requestAnimationFrame(() => {
      try {
        if (window.instgrm && window.instgrm.Embeds && typeof window.instgrm.Embeds.process === 'function') {
          window.instgrm.Embeds.process();
          scheduleInstagramVerification();
        }
      } catch (_) {
        // Ignore cross-origin iframe warnings when opened via file://
      }
    });
  }

  function ensureInstagramEmbedsLoaded(forceRetry = false) {
    if (forceRetry) {
      const existing = document.getElementById('ig-embed-script');
      if (existing) existing.remove();
      igScriptState = 'idle';
      setIgBlockedNoticeVisible(false);
    }

    if (window.instgrm && window.instgrm.Embeds && typeof window.instgrm.Embeds.process === 'function') {
      igScriptState = 'loaded';
      setIgBlockedNoticeVisible(false);
      processInstagramEmbeds();
      return;
    }

    if (igScriptState === 'loading') {
      scheduleInstagramVerification();
      return;
    }

    if (igScriptState === 'blocked' && !forceRetry) {
      setIgBlockedNoticeVisible(true);
      return;
    }

    igScriptState = 'loading';
    const script = document.createElement('script');
    script.id = 'ig-embed-script';
    script.src = 'https://www.instagram.com/embed.js';
    script.async = true;
    script.onload = () => {
      igScriptState = 'loaded';
      setIgBlockedNoticeVisible(false);
      processInstagramEmbeds();
    };
    script.onerror = () => {
      igScriptState = 'blocked';
      setIgBlockedNoticeVisible(true);
    };
    document.body.appendChild(script);
    scheduleInstagramVerification();
  }

  /* ========================================================================= */
  /* THEME PERSISTENCE                                                         */
  /* ========================================================================= */
  function applyTheme(theme) {
    const isLight = theme === 'light';
    const htmlEl = document.documentElement;
    htmlEl.classList.toggle('light', isLight);
    htmlEl.classList.toggle('dark', !isLight);

    const sun = document.getElementById('themeIconSun');
    const moon = document.getElementById('themeIconMoon');
    if (sun) sun.classList.toggle('hidden', !isLight);
    if (moon) moon.classList.toggle('hidden', isLight);

    try {
      localStorage.setItem('nickbira-theme', theme);
    } catch (_) {
      // Ignore storage restrictions
    }
  }

  function initTheme() {
    let saved = 'dark';
    try {
      saved = localStorage.getItem('nickbira-theme') || 'dark';
    } catch (_) {
      saved = 'dark';
    }
    applyTheme(saved);
  }

  /* ========================================================================= */
  /* EVENT WIRING                                                              */
  /* ========================================================================= */
  function bindEvents() {
    // Header brand & tabs
    const brandBtn = document.getElementById('brandHomeBtn');
    if (brandBtn) brandBtn.addEventListener('click', () => activateTab('overview'));

    document.querySelectorAll('.nav-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => activateTab(btn.getAttribute('data-tab')));
    });

    // Theme toggle
    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const isCurrentlyLight = document.documentElement.classList.contains('light');
        applyTheme(isCurrentlyLight ? 'dark' : 'light');
      });
    }

    // Global Search Modal
    const openSearchBtn = document.getElementById('openSearchBtn');
    const closeSearchBtn = document.getElementById('closeSearchBtn');
    const searchModal = document.getElementById('searchModal');
    const globalSearchInput = document.getElementById('globalSearchInput');

    if (openSearchBtn) openSearchBtn.addEventListener('click', openSearchModal);
    if (closeSearchBtn) closeSearchBtn.addEventListener('click', closeSearchModal);
    if (searchModal) {
      searchModal.addEventListener('click', (e) => {
        if (e.target === searchModal) closeSearchModal();
      });
    }
    if (globalSearchInput) {
      globalSearchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));
    }

    // Keyboard shortcuts: Ctrl+K or '/' opens search; Esc closes it
    document.addEventListener('keydown', (e) => {
      const isInputFocused = ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearchModal();
      } else if (e.key === '/' && !isInputFocused) {
        e.preventDefault();
        openSearchModal();
      } else if (e.key === 'Escape') {
        closeSearchModal();
      }
    });

    // Delegated click handlers inside main content
    document.querySelector('main').addEventListener('click', (e) => {
      const accordionTrigger = e.target.closest('[data-accordion-toggle]');
      if (accordionTrigger) {
        toggleAccordion(
          accordionTrigger.getAttribute('data-accordion-toggle'),
          accordionTrigger.getAttribute('data-chevron')
        );
        return;
      }

      const jumpTabBtn = e.target.closest('[data-jump-tab]');
      if (jumpTabBtn) {
        jumpToElement(
          jumpTabBtn.getAttribute('data-jump-tab'),
          jumpTabBtn.getAttribute('data-jump-target') || null
        );
        return;
      }

      const jumpDomainBtn = e.target.closest('[data-jump-domain]');
      if (jumpDomainBtn) {
        const domainId = jumpDomainBtn.getAttribute('data-jump-domain');
        jumpToElement('experience', domainId, `${domainId}-body`, `${domainId}-chev`);
        return;
      }

      const jumpRoleBtn = e.target.closest('[data-jump-role]');
      if (jumpRoleBtn) {
        const roleId = jumpRoleBtn.getAttribute('data-jump-role');
        jumpToElement('experience', roleId, `${roleId}-body`, `${roleId}-chev`);
        return;
      }

      const scrollBtn = e.target.closest('[data-scroll-id]');
      if (scrollBtn) {
        const el = document.getElementById(scrollBtn.getAttribute('data-scroll-id'));
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }

      const expandBtn = e.target.closest('[data-expand-group]');
      if (expandBtn) {
        setAccordionGroup(expandBtn.getAttribute('data-expand-group'), true);
        return;
      }

      const collapseBtn = e.target.closest('[data-collapse-group]');
      if (collapseBtn) {
        setAccordionGroup(collapseBtn.getAttribute('data-collapse-group'), false);
        return;
      }

      const igStepBtn = e.target.closest('[data-ig-step]');
      if (igStepBtn) {
        stepIgColumn(
          igStepBtn.getAttribute('data-ig-step'),
          parseInt(igStepBtn.getAttribute('data-ig-delta'), 10),
          true
        );
        return;
      }

      const pubFilterBtn = e.target.closest('[data-pub-filter]');
      if (pubFilterBtn) {
        activePubType = pubFilterBtn.getAttribute('data-pub-filter');
        document.querySelectorAll('.pub-filter-btn').forEach((btn) => {
          const isSelected = btn.getAttribute('data-pub-filter') === activePubType;
          btn.className = isSelected
            ? 'pub-filter-btn px-3 py-1 rounded-xl text-xs font-semibold badge-teal transition'
            : 'pub-filter-btn px-3 py-1 rounded-xl text-xs font-medium text-[var(--muted)] hover:text-[var(--text)] border border-[var(--line)] transition';
        });
        applyPublicationFilters();
      }
    });

    // In-section filter inputs
    const skillFilterInput = document.getElementById('skillFilterInput');
    if (skillFilterInput) {
      skillFilterInput.addEventListener('input', (e) => applySkillFilter(e.target.value));
    }

    document.querySelectorAll('.exp-filter-input').forEach((input) => {
      input.addEventListener('input', (e) => applyExperienceFilter(e.target.value));
    });

    const pubSearchInput = document.getElementById('pubSearchInput');
    if (pubSearchInput) {
      pubSearchInput.addEventListener('input', applyPublicationFilters);
    }

    // Instagram toolbar buttons & hover pause
    const igAutoplayBtn = document.getElementById('igAutoplayToggleBtn');
    if (igAutoplayBtn) igAutoplayBtn.addEventListener('click', toggleIgAutoplay);

    const igSwapBtn = document.getElementById('igSwapPanelsBtn');
    if (igSwapBtn) igSwapBtn.addEventListener('click', swapInstagramPanels);

    const igCarouselBtn = document.getElementById('igModeCarouselBtn');
    if (igCarouselBtn) igCarouselBtn.addEventListener('click', () => setInstagramViewMode('carousel'));

    const igGridBtn = document.getElementById('igModeGridBtn');
    if (igGridBtn) igGridBtn.addEventListener('click', () => setInstagramViewMode('grid'));

    const igRetryBtn = document.getElementById('igRetryEmbedsBtn');
    if (igRetryBtn) igRetryBtn.addEventListener('click', () => ensureInstagramEmbedsLoaded(true));

    document.querySelectorAll('[data-ig-hover]').forEach((card) => {
      const colKey = card.getAttribute('data-ig-hover');
      card.addEventListener('mouseenter', () => setIgHoverPause(true, colKey));
      card.addEventListener('mouseleave', () => setIgHoverPause(false, colKey));
    });

    // Hash change support (Back/Forward navigation)
    window.addEventListener('hashchange', () => {
      const hashTab = window.location.hash.replace('#', '');
      if (TABS.includes(hashTab) && hashTab !== activeTab) {
        activateTab(hashTab, { updateHash: false });
      }
    });
  }

  /* ========================================================================= */
  /* INITIALIZATION                                                            */
  /* ========================================================================= */
  window.addEventListener('DOMContentLoaded', () => {
    initTheme();
    window.renderAllViews();
    buildSearchIndex();
    bindEvents();

    const initialHash = window.location.hash.replace('#', '');
    activateTab(TABS.includes(initialHash) ? initialHash : 'overview', {
      updateHash: false,
      scrollToTop: false
    });

    renderAllIgColumns();
    updateTurnHighlightUI();
    startAlternatingAutoplayLoop();
    if (activeTab === 'making') {
      ensureInstagramEmbedsLoaded();
    }
  });
})();
