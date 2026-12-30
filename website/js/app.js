/* ==========================================================================
   HABIT THODAR — INTERACTIVE UI, ANIMATIONS & ACCESSIBILITY CONTROLLER
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.HABIT_THODAR_DATA;
  if (!DATA) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* -------------------- 1. FOOTER YEAR -------------------- */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* -------------------- 2. STICKY NAVBAR, MOBILE MENU & BOTTOM DOCK -------------------- */
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileDock = document.getElementById('mobile-sticky-dock');
  const heroSection = document.getElementById('top');
  const downloadSection = document.getElementById('download');

  function updateNavbarScroll() {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 18);
    }
    if (mobileDock && heroSection && downloadSection) {
      const heroBottom = heroSection.getBoundingClientRect().bottom;
      const dlTop = downloadSection.getBoundingClientRect().top;
      const modalOpen = Boolean(document.querySelector('.modal-backdrop:not([hidden])'));
      const showDock = heroBottom < 80 && dlTop > window.innerHeight * 0.72 && !modalOpen;
      mobileDock.classList.toggle('visible', showDock);
      mobileDock.setAttribute('aria-hidden', String(!showDock));
    }
  }
  window.addEventListener('scroll', updateNavbarScroll, { passive: true });
  updateNavbarScroll();

  function closeMobileMenu() {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
    mobileMenu.hidden = true;
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      menuToggle.setAttribute('aria-label', expanded ? 'Open navigation menu' : 'Close navigation menu');
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', closeMobileMenu);
    });
  }

  /* -------------------- 3. SCROLL REVEAL ANIMATIONS -------------------- */
  let revealObserver = null;
  function observeReveal(el) {
    if (!el) return;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      el.classList.add('is-visible');
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const delay = Number(entry.target.getAttribute('data-delay') || 0);
              setTimeout(() => {
                entry.target.classList.add('is-visible');
              }, delay);
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
      );
    }
    revealObserver.observe(el);
  }
  document.querySelectorAll('.reveal-item').forEach(observeReveal);

  /* -------------------- MODAL ACCESSIBILITY HELPERS -------------------- */
  const pageLandmarks = [
    document.querySelector('header.navbar'),
    document.getElementById('main-content'),
    document.querySelector('footer.footer'),
  ].filter(Boolean);

  function getActiveModal() {
    return [previewModal, downloadModal, contactModal].find((m) => m && !m.hidden) || null;
  }

  function setBackgroundInert(isInert) {
    pageLandmarks.forEach((el) => {
      if (isInert) {
        el.setAttribute('aria-hidden', 'true');
        el.inert = true;
      } else {
        el.removeAttribute('aria-hidden');
        el.inert = false;
      }
    });
  }

  /* -------------------- 4. HERO INTERACTIVE PHONE CHECK-INS -------------------- */
  const heroHabitList = document.getElementById('hero-habit-list');
  const heroRingCircle = document.getElementById('hero-progress-circle');
  const heroRingPct = document.getElementById('hero-ring-pct');
  const heroRingSub = document.getElementById('hero-ring-sub');
  const heroPhoneMascot = document.getElementById('hero-phone-mascot');
  const heroMascotBadgeImg = document.getElementById('hero-mascot-img');
  const heroPhoneHeadline = document.getElementById('hero-phone-headline');
  const heroStreakVal = document.getElementById('hero-streak-val');
  const heroFloatStreak = document.getElementById('hero-float-streak');
  const heroFloatStreakSub = document.getElementById('hero-float-streak-sub');

  const heroState = DATA.heroHabits.map((h) => ({ ...h }));
  const RING_CIRCUMFERENCE = 2 * Math.PI * 31; // 194.78

  function renderHeroPhone() {
    if (!heroHabitList) return;
    heroHabitList.innerHTML = '';

    heroState.forEach((habit) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `app-habit-btn${habit.done ? ' done' : ''}`;
      btn.setAttribute('aria-pressed', String(habit.done));
      btn.innerHTML = `
        <span class="app-habit-left">
          <span class="app-habit-cat">
            <img src="${habit.categoryIcon}" alt="" width="15" height="15" aria-hidden="true" />
          </span>
          <span>
            <span class="app-habit-name" style="display:block">${habit.name}</span>
            <span class="app-habit-meta" style="display:block">${habit.meta}</span>
          </span>
        </span>
        <span class="app-check-circle" aria-hidden="true">${habit.done ? '✓' : ''}</span>
      `;
      btn.addEventListener('click', () => {
        habit.done = !habit.done;
        renderHeroPhone();
      });
      heroHabitList.appendChild(btn);
    });

    const total = heroState.length;
    const doneCount = heroState.filter((h) => h.done).length;
    const pct = Math.round((doneCount / total) * 100);
    const offset = RING_CIRCUMFERENCE * (1 - pct / 100);

    if (heroRingCircle) {
      heroRingCircle.style.strokeDashoffset = offset.toFixed(2);
      heroRingCircle.style.stroke = pct === 100 ? '#22C55E' : '#1677FF';
    }
    if (heroRingPct) heroRingPct.textContent = `${pct}%`;
    if (heroRingSub) heroRingSub.textContent = `${doneCount}/${total} Done`;

    if (doneCount === total) {
      if (heroPhoneMascot) heroPhoneMascot.src = 'assets/mascot/celebrating.png';
      if (heroMascotBadgeImg) heroMascotBadgeImg.src = 'assets/mascot/celebrating.png';
      if (heroPhoneHeadline) heroPhoneHeadline.textContent = 'All habits done today!';
      if (heroStreakVal) heroStreakVal.textContent = '13d';
      if (heroFloatStreak) heroFloatStreak.textContent = '100% Complete Today!';
      if (heroFloatStreakSub) heroFloatStreakSub.textContent = '13d streak • Amazing consistency';
    } else if (doneCount === 0) {
      if (heroPhoneMascot) heroPhoneMascot.src = 'assets/mascot/motivational.png';
      if (heroMascotBadgeImg) heroMascotBadgeImg.src = 'assets/mascot/default.png';
      if (heroPhoneHeadline) heroPhoneHeadline.textContent = 'Ready for today’s first step';
      if (heroStreakVal) heroStreakVal.textContent = '12d';
      if (heroFloatStreak) heroFloatStreak.textContent = 'Start with one habit';
      if (heroFloatStreakSub) heroFloatStreakSub.textContent = '12d streak ready to continue';
    } else {
      if (heroPhoneMascot) heroPhoneMascot.src = 'assets/mascot/happy.png';
      if (heroMascotBadgeImg) heroMascotBadgeImg.src = 'assets/mascot/default.png';
      if (heroPhoneHeadline) heroPhoneHeadline.textContent = 'Keep the flow alive!';
      if (heroStreakVal) heroStreakVal.textContent = '12d';
      if (heroFloatStreak) heroFloatStreak.textContent = 'One step at a time';
      if (heroFloatStreakSub) heroFloatStreakSub.textContent = '12d streak • You’re doing great';
    }
  }
  renderHeroPhone();

  /* -------------------- 5. APP PREVIEW GALLERY & LIGHTBOX MODAL -------------------- */
  const previewGrid = document.getElementById('app-preview-grid');
  const previewModal = document.getElementById('preview-modal');
  const previewModalTitle = document.getElementById('preview-modal-title');
  const previewModalBadge = document.getElementById('preview-modal-badge');
  const previewModalStage = document.getElementById('preview-modal-stage');
  const previewModalDesc = document.getElementById('preview-modal-desc');
  const previewCloseBtn = document.getElementById('preview-modal-close');
  const previewPrevBtn = document.getElementById('preview-prev-btn');
  const previewNextBtn = document.getElementById('preview-next-btn');

  let activePreviewIndex = 0;
  let lastFocusedTrigger = null;

  function renderPreviewModal(index) {
    const screen = DATA.appScreens[index];
    if (!screen) return;
    activePreviewIndex = index;
    if (previewModalBadge) previewModalBadge.textContent = screen.badge;
    if (previewModalTitle) previewModalTitle.textContent = screen.title;
    if (previewModalDesc) previewModalDesc.textContent = screen.description;
    if (previewModalStage) {
      previewModalStage.innerHTML = `<div class="preview-phone-inner">${screen.renderHtml()}</div>`;
    }
  }

  function openPreviewModal(index, triggerEl) {
    if (!previewModal) return;
    lastFocusedTrigger = triggerEl || document.activeElement;
    renderPreviewModal(index);
    previewModal.hidden = false;
    setBackgroundInert(true);
    document.body.style.overflow = 'hidden';
    if (previewCloseBtn) previewCloseBtn.focus();
  }

  function closePreviewModal() {
    if (!previewModal || previewModal.hidden) return;
    previewModal.hidden = true;
    setBackgroundInert(false);
    document.body.style.overflow = '';
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  if (previewGrid) {
    DATA.appScreens.forEach((screen, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'preview-card reveal-item';
      card.setAttribute('data-delay', String(idx * 65));
      card.setAttribute('aria-label', `Enlarge ${screen.title} screen preview`);
      card.innerHTML = `
        <div class="preview-phone-mini">
          <div class="preview-phone-inner">${screen.renderHtml()}</div>
        </div>
        <div class="preview-card-meta">
          <div>
            <h3 class="preview-card-title">${screen.title}</h3>
            <p class="preview-card-sub">${screen.subtitle}</p>
          </div>
          <span class="preview-zoom-pill">Expand</span>
        </div>
      `;
      card.addEventListener('click', () => openPreviewModal(idx, card));
      previewGrid.appendChild(card);
      observeReveal(card);
    });
  }

  if (previewCloseBtn) previewCloseBtn.addEventListener('click', closePreviewModal);
  if (previewPrevBtn) {
    previewPrevBtn.addEventListener('click', () => {
      const nextIdx = (activePreviewIndex - 1 + DATA.appScreens.length) % DATA.appScreens.length;
      renderPreviewModal(nextIdx);
    });
  }
  if (previewNextBtn) {
    previewNextBtn.addEventListener('click', () => {
      const nextIdx = (activePreviewIndex + 1) % DATA.appScreens.length;
      renderPreviewModal(nextIdx);
    });
  }
  if (previewModal) {
    previewModal.addEventListener('click', (e) => {
      if (e.target === previewModal) closePreviewModal();
    });
  }

  /* -------------------- 6. FEATURE 1: DAILY HABIT CHECK-IN DEMO -------------------- */
  const f1Container = document.getElementById('f1-habits-container');
  const f1Badge = document.getElementById('f1-summary-badge');
  const f1WeeklyVal = document.getElementById('f1-weekly-val');
  const f1WeeklyFill = document.getElementById('f1-weekly-fill');
  const f1ProofNote = document.getElementById('f1-proof-note');
  const f1State = DATA.featureHabits.map((h) => ({ ...h }));

  function renderFeature1() {
    if (!f1Container) return;
    f1Container.innerHTML = '';

    f1State.forEach((h) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `f1-habit-item${h.done ? ' done' : ''}`;
      btn.setAttribute('aria-pressed', String(h.done));
      btn.innerHTML = `
        <div class="f1-left">
          <div class="f1-icon">
            <img src="${h.icon}" alt="" width="18" height="18" aria-hidden="true" />
          </div>
          <div>
            <div class="f1-name">${h.name}</div>
            <div class="f1-tags">
              <span class="f1-tag-pill">${h.category}</span>
              <span class="f1-tag-pill">${h.frequency}</span>
              <span class="f1-tag-pill">🔔 ${h.reminder}</span>
              ${h.proof ? `<span class="f1-tag-pill f1-tag-proof">📷 ${h.done ? 'Proof attached' : 'Proof required'}</span>` : ''}
            </div>
          </div>
        </div>
        <span class="f1-check">${h.done ? '✓ Done' : 'Check in'}</span>
      `;
      btn.addEventListener('click', () => {
        h.done = !h.done;
        renderFeature1();
      });
      f1Container.appendChild(btn);
    });

    const doneCount = f1State.filter((h) => h.done).length;
    if (f1Badge) f1Badge.textContent = `${doneCount} of ${f1State.length} Done`;

    const weeklyItem = f1State.find((h) => h.id === 'f1-code');
    const wkCompleted = weeklyItem && weeklyItem.done ? 4 : 3;
    const wkPct = Math.round((wkCompleted / 5) * 100);
    if (f1WeeklyVal) f1WeeklyVal.textContent = `${wkCompleted} / 5 days`;
    if (f1WeeklyFill) f1WeeklyFill.style.width = `${wkPct}%`;

    const proofItem = f1State.find((h) => h.proof);
    if (f1ProofNote && proofItem) {
      const span = f1ProofNote.querySelector('span');
      if (span) {
        span.textContent = proofItem.done
          ? 'Proof photo saved privately on device for "Read 20 Pages".'
          : 'Proof-required habits prompt for a local camera/gallery photo before completion.';
      }
    }
  }
  renderFeature1();

  /* -------------------- 7. FEATURE 2: STREAK SAVER DEMO -------------------- */
  const thuPill = document.getElementById('saver-thu-pill');
  const thuIcon = document.getElementById('saver-thu-icon');
  const toggleSaverBtn = document.getElementById('toggle-saver-demo');
  let thuProtected = false;

  if (toggleSaverBtn && thuPill && thuIcon) {
    toggleSaverBtn.addEventListener('click', () => {
      thuProtected = !thuProtected;
      thuPill.className = `day-pill ${thuProtected ? 'protected' : 'missed'}`;
      thuIcon.textContent = thuProtected ? '🛡️' : '!';
      toggleSaverBtn.textContent = thuProtected
        ? 'Revert Thu to Missed'
        : 'Apply Streak Saver to Thu';
    });
  }

  /* -------------------- 8. FEATURE 3: MONEY SAVER DEMO -------------------- */
  const currBtns = document.querySelectorAll('.curr-btn');
  const moneySavedEl = document.getElementById('money-saved-val');
  const moneyRemEl = document.getElementById('money-remaining-val');
  const moneyTargetEl = document.getElementById('money-target-val');
  const moneyPctEl = document.getElementById('money-pct-val');
  const moneyBarFill = document.getElementById('money-bar-fill');
  const moneyHistoryEl = document.getElementById('money-history-list');
  const moneyAddBtn = document.getElementById('money-add-btn');
  const moneyResetBtn = document.getElementById('money-reset-btn');

  let activeCurrency = 'INR';
  let addedSteps = 0;

  function formatDemoCurrency(amount, code) {
    const meta = DATA.currencies[code];
    return `${meta.symbol}${amount.toLocaleString(meta.locale)}`;
  }

  function renderMoneyDemo() {
    const cfg = DATA.currencies[activeCurrency];
    const saved = Math.min(cfg.target, cfg.initialSaved + addedSteps * cfg.step);
    const remaining = Math.max(0, cfg.target - saved);
    const pct = Math.min(100, Math.round((saved / cfg.target) * 100));

    if (moneySavedEl) moneySavedEl.textContent = formatDemoCurrency(saved, activeCurrency);
    if (moneyRemEl) moneyRemEl.textContent = formatDemoCurrency(remaining, activeCurrency);
    if (moneyTargetEl) moneyTargetEl.textContent = formatDemoCurrency(cfg.target, activeCurrency);
    if (moneyPctEl) moneyPctEl.textContent = `${pct}%`;
    if (moneyBarFill) moneyBarFill.style.width = `${pct}%`;

    if (moneyHistoryEl) {
      const rows = [];
      if (addedSteps > 0) {
        rows.push(
          `<div class="mh-row"><span>Just now • Added contribution</span><strong class="text-green">+${formatDemoCurrency(addedSteps * cfg.step, activeCurrency)}</strong></div>`
        );
      }
      rows.push(
        `<div class="mh-row"><span>Today • Daily deposit</span><strong class="text-green">+${formatDemoCurrency(cfg.step, activeCurrency)}</strong></div>`
      );
      rows.push(
        `<div class="mh-row"><span>Yesterday • Coffee skipped</span><strong class="text-green">+${formatDemoCurrency(Math.round(cfg.step * 0.75), activeCurrency)}</strong></div>`
      );
      moneyHistoryEl.innerHTML = rows.slice(0, 2).join('');
    }
  }

  currBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      currBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCurrency = btn.getAttribute('data-currency') || 'INR';
      addedSteps = 0;
      renderMoneyDemo();
    });
  });

  if (moneyAddBtn) {
    moneyAddBtn.addEventListener('click', () => {
      addedSteps += 1;
      renderMoneyDemo();
    });
  }
  if (moneyResetBtn) {
    moneyResetBtn.addEventListener('click', () => {
      addedSteps = 0;
      renderMoneyDemo();
    });
  }
  renderMoneyDemo();

  /* -------------------- 9. FEATURE 4: BEDTIME STAGE SWITCHER -------------------- */
  const btStageBtns = document.querySelectorAll('.bt-pill');
  const btBadge = document.getElementById('bedtime-state-badge');
  const btTitle = document.getElementById('bedtime-state-title');
  const btCountdown = document.getElementById('bedtime-countdown-val');
  const btDesc = document.getElementById('bedtime-state-desc');

  btStageBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-bedtime-stage');
      const stage = DATA.bedtimeStages[key];
      if (!stage) return;
      btStageBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (btBadge) btBadge.textContent = stage.badge;
      if (btTitle) btTitle.textContent = stage.title;
      if (btCountdown) btCountdown.textContent = stage.countdown;
      if (btDesc) btDesc.textContent = stage.desc;
    });
  });

  /* -------------------- 10. FEATURE 5: INSIGHTS & HEATMAP -------------------- */
  const rangeBtns = document.querySelectorAll('.range-btn');
  const insightsRate = document.getElementById('insights-rate-val');
  const insightsCount = document.getElementById('insights-count-val');
  const insightsStreak = document.getElementById('insights-streak-val');
  const insightsLine = document.getElementById('insights-line-path');
  const insightsArea = document.getElementById('insights-area-path');
  const heatmapGrid = document.getElementById('insights-heatmap-grid');
  const heatmapReadout = document.getElementById('heatmap-selected-readout');

  function renderHeatmap(seedMultiplier) {
    if (!heatmapGrid) return;
    const totalCells = 64; // 16 cols x 4 rows
    heatmapGrid.innerHTML = '';
    const baseDate = new Date(2026, 11, 30);

    for (let i = 0; i < totalCells; i++) {
      const level = ((i * 7 + seedMultiplier * 3) % 11 === 0)
        ? 0
        : ((i * seedMultiplier + 2) % 4) + 1;
      const cellDate = new Date(baseDate);
      cellDate.setDate(baseDate.getDate() - (totalCells - 1 - i));
      const dateStr = cellDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      const completedNum = level === 0 ? 0 : Math.min(5, level + 1);
      const label = `${dateStr}: ${completedNum} of 5 habits completed`;

      const cell = document.createElement('button');
      cell.type = 'button';
      cell.className = `hm-cell hm-${level}${i === totalCells - 1 ? ' selected' : ''}`;
      cell.setAttribute('aria-label', label);
      cell.title = label;

      const selectCell = () => {
        heatmapGrid.querySelectorAll('.hm-cell.selected').forEach((el) => el.classList.remove('selected'));
        cell.classList.add('selected');
        if (heatmapReadout) heatmapReadout.textContent = `Selected • ${label}`;
      };

      cell.addEventListener('click', selectCell);
      cell.addEventListener('mouseenter', selectCell);
      heatmapGrid.appendChild(cell);

      if (i === totalCells - 1 && heatmapReadout) {
        heatmapReadout.textContent = `Selected • ${label}`;
      }
    }
  }

  rangeBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      const range = btn.getAttribute('data-range') || '30';
      const win = DATA.insightsWindows[range];
      if (!win) return;
      rangeBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (insightsRate) insightsRate.textContent = win.rate;
      if (insightsCount) insightsCount.textContent = win.count;
      if (insightsStreak) insightsStreak.textContent = win.streak;
      if (insightsLine) insightsLine.setAttribute('d', win.line);
      if (insightsArea) insightsArea.setAttribute('d', win.area);
      renderHeatmap(idx + 2);
    });
  });
  renderHeatmap(3);

  /* -------------------- 11. MASCOT MOOD EXPLORER -------------------- */
  const moodBtns = document.querySelectorAll('.mood-btn');
  const mascotImg = document.getElementById('mascot-mood-img');
  const mascotQuote = document.getElementById('mascot-mood-quote');

  moodBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const moodKey = btn.getAttribute('data-mood');
      const mood = DATA.mascotMoods[moodKey];
      if (!mood) return;
      moodBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (mascotImg) {
        mascotImg.src = mood.img;
        mascotImg.alt = `Thodar Buddy ${moodKey} expression`;
      }
      if (mascotQuote) mascotQuote.textContent = mood.quote;
    });
  });

  /* -------------------- 12. ACCESSIBLE FAQ ACCORDION -------------------- */
  const faqContainer = document.getElementById('faq-accordion');
  if (faqContainer) {
    DATA.faqItems.forEach((item, idx) => {
      const wrapper = document.createElement('div');
      wrapper.className = `faq-item${idx === 0 ? ' open' : ''}`;
      const panelId = `faq-panel-${idx}`;
      const btnId = `faq-btn-${idx}`;

      wrapper.innerHTML = `
        <button
          type="button"
          class="faq-trigger"
          id="${btnId}"
          aria-expanded="${idx === 0 ? 'true' : 'false'}"
          aria-controls="${panelId}"
        >
          <span>${item.q}</span>
          <span class="faq-chevron" aria-hidden="true">+</span>
        </button>
        <div class="faq-panel" id="${panelId}" role="region" aria-labelledby="${btnId}">
          <div class="faq-panel-inner">
            <p>${item.a}</p>
          </div>
        </div>
      `;

      const trigger = wrapper.querySelector('.faq-trigger');
      trigger.addEventListener('click', () => {
        const isOpen = wrapper.classList.contains('open');
        wrapper.classList.toggle('open', !isOpen);
        trigger.setAttribute('aria-expanded', String(!isOpen));
      });

      faqContainer.appendChild(wrapper);
    });
  }

  /* -------------------- 13. RELEASE CHANNELS, DOWNLOAD & CONTACT MODALS -------------------- */
  const releaseChannelsEl = document.getElementById('release-channels');
  const downloadModal = document.getElementById('download-modal');
  const downloadModalBody = document.getElementById('download-modal-body');
  const downloadCloseBtn = document.getElementById('download-modal-close');
  const contactModal = document.getElementById('contact-modal');
  const contactModalBody = document.getElementById('contact-modal-body');
  const contactCloseBtn = document.getElementById('contact-modal-close');
  const cfg = DATA.releaseConfig;

  function renderReleaseChannels() {
    if (!releaseChannelsEl) return;
    const playHtml = cfg.googlePlayUrl
      ? `<a href="${cfg.googlePlayUrl}" class="channel-status live" target="_blank" rel="noopener noreferrer">Open Google Play</a>`
      : `<span class="channel-status">Coming Soon</span>`;

    const apkHtml = cfg.directApkUrl
      ? `<a href="${cfg.directApkUrl}" class="channel-status live download-button" target="_blank" rel="noopener noreferrer" download="${cfg.apkFilename || 'Habit.Thodar.apk'}">Download APK</a>`
      : `<span class="channel-status">Pending Signed APK</span>`;

    releaseChannelsEl.innerHTML = `
      <div class="channel-card">
        <div>
          <strong>Direct APK (v${cfg.version})</strong>
          <span>${cfg.apkFilename || 'Habit.Thodar.apk'} via GitHub</span>
        </div>
        ${apkHtml}
      </div>
      <div class="channel-card">
        <div>
          <strong>Google Play Store</strong>
          <span>Official store listing</span>
        </div>
        ${playHtml}
      </div>
    `;
  }
  renderReleaseChannels();

  function openDownloadModal(triggerEl) {
    if (!downloadModal || !downloadModalBody) return;
    lastFocusedTrigger = triggerEl || document.activeElement;

    const hasLiveRelease = Boolean(cfg.googlePlayUrl || cfg.directApkUrl);
    if (hasLiveRelease) {
      downloadModalBody.innerHTML = `
        <div class="dl-info-box">
          <h4>Android Release v${cfg.version} (${cfg.apkFilename || 'Habit.Thodar.apk'})</h4>
          <p>Download the official Android package directly from GitHub Releases. Google Play Store availability is coming soon.</p>
        </div>
        ${cfg.directApkUrl ? `<a href="${cfg.directApkUrl}" class="btn btn-primary btn-block download-button" target="_blank" rel="noopener noreferrer" download="${cfg.apkFilename || 'Habit.Thodar.apk'}">Download Habit Thodar (v${cfg.version} APK)</a>` : ''}
        ${cfg.googlePlayUrl
          ? `<a href="${cfg.googlePlayUrl}" class="btn btn-ghost btn-block" target="_blank" rel="noopener noreferrer">Install from Google Play</a>`
          : `<div class="dl-info-box">
              <h4>Android Installation Instructions</h4>
              <ol class="dl-steps-list">
                <li>Download the APK (<code>${cfg.apkFilename || 'Habit.Thodar.apk'}</code>).</li>
                <li>Open the downloaded APK on your Android device.</li>
                <li>Allow installation from this source if Android requests permission.</li>
                <li>Install and launch Habit Thodar.</li>
              </ol>
              <p class="dl-warning-note"><strong>Note:</strong> Android may request permission to install apps from unknown sources because this APK is installed directly outside Google Play.</p>
            </div>`
        }
      `;
    } else {
      downloadModalBody.innerHTML = `
        <div class="dl-info-box">
          <h4>Release Preparation — Coming Soon</h4>
          <p>
            Habit Thodar for Android (v${cfg.version}) is preparing for public distribution. Neither a public Google Play listing nor a hosted signed production APK URL has been published yet.
          </p>
        </div>
        <div class="dl-info-box">
          <h4>Two Planned Distribution Channels</h4>
          <p>
            <strong>1. Google Play Store:</strong> Official store installation with automatic updates.<br />
            <strong>2. Verified Direct APK:</strong> Signed production APK hosted directly once published—distinct from Google Play installation.
          </p>
        </div>
        <div class="dl-info-box">
          <h4>Offline-First &amp; Private</h4>
          <p>
            No account sign-up is needed. Once released, install Habit Thodar on Android and start tracking daily habits, Money Saver goals, and Bedtime routines immediately on your device.
          </p>
        </div>
        <button type="button" class="btn btn-primary btn-block" id="dl-modal-ok">Got It — Explore Features</button>
      `;
      const okBtn = document.getElementById('dl-modal-ok');
      if (okBtn) okBtn.addEventListener('click', closeDownloadModal);
    }

    downloadModal.hidden = false;
    setBackgroundInert(true);
    document.body.style.overflow = 'hidden';
    if (downloadCloseBtn) downloadCloseBtn.focus();
  }

  function closeDownloadModal() {
    if (!downloadModal || downloadModal.hidden) return;
    downloadModal.hidden = true;
    setBackgroundInert(false);
    document.body.style.overflow = '';
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  function openContactModal(triggerEl) {
    if (!contactModal || !contactModalBody) return;
    lastFocusedTrigger = triggerEl || document.activeElement;

    const emailBlock = cfg.supportEmail
      ? `<a href="mailto:${cfg.supportEmail}" class="btn btn-primary btn-block">Email ${cfg.supportEmail}</a>`
      : `<div class="dl-info-box">
          <h4>Support Channel</h4>
          <p>Public support contact details will be published here alongside the official Habit Thodar Android release.</p>
        </div>`;

    contactModalBody.innerHTML = `
      ${emailBlock}
      <div class="dl-info-box">
        <h4>Privacy &amp; Data Questions</h4>
        <p>Habit Thodar stores all habit check-ins, proof photos, Money Saver goals, and Bedtime logs locally on your device. Review our <a href="privacy.html" style="color:#38BDF8;font-weight:600;">Privacy Policy</a> or <a href="terms.html" style="color:#38BDF8;font-weight:600;">Terms</a> anytime.</p>
      </div>
      <button type="button" class="btn btn-ghost btn-block" id="contact-modal-ok">Close</button>
    `;

    const okBtn = document.getElementById('contact-modal-ok');
    if (okBtn) okBtn.addEventListener('click', closeContactModal);

    contactModal.hidden = false;
    setBackgroundInert(true);
    document.body.style.overflow = 'hidden';
    if (contactCloseBtn) contactCloseBtn.focus();
  }

  function closeContactModal() {
    if (!contactModal || contactModal.hidden) return;
    contactModal.hidden = true;
    setBackgroundInert(false);
    document.body.style.overflow = '';
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll('[data-open-download]').forEach((btn) => {
    btn.addEventListener('click', () => openDownloadModal(btn));
  });

  document.querySelectorAll('[data-open-contact]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openContactModal(btn);
    });
  });

  if (downloadCloseBtn) downloadCloseBtn.addEventListener('click', closeDownloadModal);
  if (downloadModal) {
    downloadModal.addEventListener('click', (e) => {
      if (e.target === downloadModal) closeDownloadModal();
    });
  }

  if (contactCloseBtn) contactCloseBtn.addEventListener('click', closeContactModal);
  if (contactModal) {
    contactModal.addEventListener('click', (e) => {
      if (e.target === contactModal) closeContactModal();
    });
  }

  /* -------------------- 14. GLOBAL KEYBOARD HANDLER (ESCAPE & FOCUS TRAP) -------------------- */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMobileMenu();
      closePreviewModal();
      closeDownloadModal();
      closeContactModal();
      return;
    }

    if (e.key === 'Tab') {
      const activeModal = getActiveModal();
      if (!activeModal) return;
      const focusable = Array.from(
        activeModal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter((el) => el.offsetParent !== null);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
})();
