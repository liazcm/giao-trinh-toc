/* ==========================================================================
   Giáo trình Nghề Tóc Cơ Bản — Local Web Application Logic
   Vanilla JS • Chạy mượt trên cả file:// và Local HTTP Server
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEYS = {
    completed: 'salon_curriculum_completed_v1',
    notes: 'salon_curriculum_notes_v1',
    theme: 'salon_curriculum_theme_v1',
    lastLesson: 'salon_curriculum_last_lesson_v1',
    expandedParts: 'salon_curriculum_expanded_parts_v1'
  };

  const curriculum = window.SALON_CURRICULUM;
  const lessonsRegistry = window.SALON_LESSONS || {};

  if (!curriculum || !Array.isArray(curriculum.parts)) {
    return;
  }

  // Làm phẳng danh sách 27 bài kèm ngữ cảnh Phần / Chương để điều hướng và tìm kiếm nhanh
  const flatLessons = [];
  const lessonIndexById = {};

  curriculum.parts.forEach((part) => {
    part.chapters.forEach((chapter) => {
      chapter.lessons.forEach((lessonMeta) => {
        const entry = {
          ...lessonMeta,
          partId: part.id,
          partLabel: part.label,
          partTitle: part.title,
          chapterId: chapter.id,
          chapterLabel: chapter.label,
          chapterTitle: chapter.title,
          content: lessonsRegistry[lessonMeta.id] || null
        };
        entry.searchBlob = buildSearchBlob(entry);
        lessonIndexById[entry.id] = flatLessons.length;
        flatLessons.push(entry);
      });
    });
  });

  // Trạng thái ứng dụng
  const state = {
    currentLessonId: resolveInitialLessonId(),
    searchQuery: '',
    completedMap: loadJson(STORAGE_KEYS.completed, {}),
    notesMap: loadJson(STORAGE_KEYS.notes, {}),
    expandedParts: loadExpandedParts(),
    theme: loadString(STORAGE_KEYS.theme, 'light'),
    printPreviewOpen: false,
    printScope: 'current' // 'current' | 'authored' | 'all'
  };

  let noteSaveTimer = null;

  // DOM Elements
  const els = {
    appShell: document.getElementById('app-shell'),
    sidebar: document.getElementById('sidebar'),
    sidebarBackdrop: document.getElementById('sidebar-backdrop'),
    sidebarToggleBtn: document.getElementById('sidebar-toggle-btn'),
    mobileCloseSidebar: document.getElementById('mobile-close-sidebar'),
    navTree: document.getElementById('nav-tree'),
    searchInput: document.getElementById('search-input'),
    searchClearBtn: document.getElementById('search-clear-btn'),
    searchStatus: document.getElementById('search-status'),
    progressText: document.getElementById('progress-text'),
    progressPercent: document.getElementById('progress-percent'),
    progressFill: document.getElementById('progress-fill'),
    progressBarRole: document.getElementById('progress-bar-role'),
    authoredCount: document.getElementById('authored-count'),
    notesCount: document.getElementById('notes-count'),
    topbarBreadcrumb: document.getElementById('topbar-breadcrumb'),
    lessonSheet: document.getElementById('lesson-sheet'),
    readerScroll: document.getElementById('reader-scroll'),
    prevBtn: document.getElementById('prev-lesson-btn'),
    nextBtn: document.getElementById('next-lesson-btn'),
    prevTitle: document.getElementById('prev-lesson-title'),
    nextTitle: document.getElementById('next-lesson-title'),
    themeToggleBtn: document.getElementById('theme-toggle-btn'),
    themeIcon: document.getElementById('theme-icon'),
    themeLabel: document.getElementById('theme-label'),
    diagramModal: document.getElementById('diagram-modal'),
    modalTitle: document.getElementById('modal-diagram-title'),
    modalImg: document.getElementById('modal-diagram-img'),
    modalCaption: document.getElementById('modal-diagram-caption'),
    modalCloseBtn: document.getElementById('modal-close-btn'),
    openPrintPreviewBtn: document.getElementById('open-print-preview-btn'),
    closePrintPreviewBtn: document.getElementById('close-print-preview-btn'),
    triggerPrintBtn: document.getElementById('trigger-print-btn'),
    printDocContainer: document.getElementById('print-doc-container'),
    printScopeCurrent: document.getElementById('print-scope-current'),
    printScopeAuthored: document.getElementById('print-scope-authored'),
    printScopeAll: document.getElementById('print-scope-all'),
    metaThemeColor: document.getElementById('meta-theme-color'),
    installAppBtn: document.getElementById('install-app-btn'),
    offlineStatusBadge: document.getElementById('offline-status-badge'),
    offlineStatusText: document.getElementById('offline-status-text'),
    topbarOfflineChip: document.getElementById('topbar-offline-chip'),
    topbarOfflineText: document.getElementById('topbar-offline-text'),
    iosInstallModal: document.getElementById('ios-install-modal'),
    iosInstallCloseBtn: document.getElementById('ios-install-close-btn'),
    iosInstallOkBtn: document.getElementById('ios-install-ok-btn')
  };

  // =========================================================================
  // Helpers: Storage, Normalization & Safe Escaping
  // =========================================================================

  function loadJson(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      // Bỏ qua nếu trình duyệt chặn localStorage ở chế độ riêng tư nghiêm ngặt
    }
  }

  function loadString(key, fallback) {
    try {
      return window.localStorage.getItem(key) || fallback;
    } catch (err) {
      return fallback;
    }
  }

  function saveString(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (err) {
      // Bỏ qua lỗi quota/privacy
    }
  }

  function loadExpandedParts() {
    const saved = loadJson(STORAGE_KEYS.expandedParts, null);
    if (saved && typeof saved === 'object') {
      return saved;
    }
    // Mặc định mở Phần 1 và Phần 2 cho gọn mắt
    return { 'phan-1': true, 'phan-2': true };
  }

  function resolveInitialLessonId() {
    const hashId = (window.location.hash || '').replace(/^#/, '').trim();
    if (hashId && lessonIndexById[hashId] !== undefined) {
      return hashId;
    }
    const lastId = loadString(STORAGE_KEYS.lastLesson, '');
    if (lastId && lessonIndexById[lastId] !== undefined) {
      return lastId;
    }
    return flatLessons[0] ? flatLessons[0].id : 'bai-01';
  }

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatTime(date) {
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
  }

  function buildSearchBlob(entry) {
    const parts = [
      entry.partLabel,
      entry.partTitle,
      entry.chapterLabel,
      entry.chapterTitle,
      entry.label,
      entry.title,
      entry.plannedFocus,
      ...(entry.keywords || [])
    ];

    const c = entry.content;
    if (c) {
      parts.push(c.summary, c.level, ...(c.keywords || []), ...(c.objectives || []));
      if (Array.isArray(c.terms)) {
        c.terms.forEach((t) => parts.push(t.term, t.meaning));
      }
      if (Array.isArray(c.coreConcepts)) {
        c.coreConcepts.forEach((sec) => {
          parts.push(sec.heading, sec.note, ...(sec.paragraphs || []), ...(sec.bullets || []));
          if (sec.table) {
            parts.push(...(sec.table.headers || []));
            (sec.table.rows || []).forEach((r) => parts.push(...r));
          }
        });
      }
      if (c.preparation) {
        parts.push(c.preparation.intro);
        (c.preparation.items || []).forEach((it) => parts.push(it.name, it.detail));
      }
      if (Array.isArray(c.steps)) {
        c.steps.forEach((s) => parts.push(s.title, s.detail, s.checkpoint));
      }
      if (Array.isArray(c.diagrams)) {
        c.diagrams.forEach((d) => parts.push(d.title, d.caption));
      }
      if (Array.isArray(c.commonMistakes)) {
        c.commonMistakes.forEach((m) => parts.push(m.mistake, m.cause, m.fix));
      }
    }

    return normalizeText(parts.filter(Boolean).join(' '));
  }

  function findMatchHint(entry, rawQuery) {
    const q = normalizeText(rawQuery);
    if (!q) return '';

    // Ưu tiên báo khớp thuật ngữ quốc tế / từ khóa
    const terms = (entry.content && entry.content.terms) || [];
    for (let i = 0; i < terms.length; i++) {
      if (normalizeText(terms[i].term + ' ' + terms[i].meaning).includes(q)) {
        return `Thuật ngữ: ${terms[i].term}`;
      }
    }
    const keywords = [...(entry.keywords || []), ...((entry.content && entry.content.keywords) || [])];
    for (let i = 0; i < keywords.length; i++) {
      if (normalizeText(keywords[i]).includes(q)) {
        return `Từ khóa: ${keywords[i]}`;
      }
    }
    if (normalizeText(entry.title).includes(q)) {
      return '';
    }
    return 'Khớp trong nội dung bài học';
  }

  // =========================================================================
  // Theme Management
  // =========================================================================

  function applyTheme(theme) {
    const resolved = theme === 'dark' ? 'dark' : 'light';
    state.theme = resolved;
    document.documentElement.setAttribute('data-theme', resolved);
    saveString(STORAGE_KEYS.theme, resolved);
    if (els.themeIcon && els.themeLabel) {
      els.themeIcon.textContent = resolved === 'dark' ? '☀' : '☾';
      els.themeLabel.textContent = resolved === 'dark' ? 'Chế độ sáng' : 'Chế độ tối';
    }
    if (els.metaThemeColor) {
      els.metaThemeColor.setAttribute('content', resolved === 'dark' ? '#161c1a' : '#1f5e55');
    }
  }

  // =========================================================================
  // Progress & Stats
  // =========================================================================

  function renderProgress() {
    const total = flatLessons.length;
    let completed = 0;
    let authored = 0;
    let noted = 0;

    flatLessons.forEach((lesson) => {
      if (state.completedMap[lesson.id]) completed += 1;
      if (lesson.content) authored += 1;
      const noteObj = state.notesMap[lesson.id];
      if (noteObj && noteObj.text && noteObj.text.trim().length > 0) noted += 1;
    });

    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
    els.progressText.textContent = `${completed} / ${total} bài đã hoàn thành`;
    els.progressPercent.textContent = `${pct}%`;
    els.progressFill.style.width = `${pct}%`;
    els.progressBarRole.setAttribute('aria-valuenow', String(pct));
    els.authoredCount.textContent = `${authored}/${total} bài đã biên soạn`;
    els.notesCount.textContent = `${noted} bài có ghi chú`;
  }

  // =========================================================================
  // Sidebar Tree Rendering & Search
  // =========================================================================

  function renderSidebar() {
    const q = normalizeText(state.searchQuery);
    const isSearching = q.length > 0;
    let totalMatches = 0;

    const htmlParts = [];

    curriculum.parts.forEach((part) => {
      let partMatchCount = 0;
      let partCompletedCount = 0;
      let partLessonTotal = 0;
      const chaptersHtml = [];

      part.chapters.forEach((chapter) => {
        const itemsHtml = [];

        chapter.lessons.forEach((lessonMeta) => {
          partLessonTotal += 1;
          const entry = flatLessons[lessonIndexById[lessonMeta.id]];
          const isCompleted = Boolean(state.completedMap[entry.id]);
          if (isCompleted) partCompletedCount += 1;

          const matched = !isSearching || entry.searchBlob.includes(q);
          if (!matched) return;

          partMatchCount += 1;
          totalMatches += 1;

          const isActive = entry.id === state.currentLessonId;
          const hasContent = Boolean(entry.content);
          const matchHint = isSearching ? findMatchHint(entry, state.searchQuery) : '';

          const classes = [
            'nav-lesson-btn',
            isActive ? 'active' : '',
            isCompleted ? 'completed' : '',
            hasContent ? '' : 'upcoming-item'
          ]
            .filter(Boolean)
            .join(' ');

          itemsHtml.push(`
            <li>
              <button type="button" class="${classes}" data-lesson-id="${escapeHtml(entry.id)}" aria-current="${isActive ? 'page' : 'false'}">
                <span class="nav-lesson-status" aria-hidden="true">${isCompleted ? '✓' : ''}</span>
                <span class="nav-lesson-text">
                  <span class="nav-lesson-head">
                    <span class="nav-lesson-num">${escapeHtml(entry.label)}</span>
                    ${
                      hasContent
                        ? '<span class="nav-lesson-badge">Đã biên soạn</span>'
                        : '<span class="nav-lesson-badge upcoming">Sắp biên soạn</span>'
                    }
                  </span>
                  <span class="nav-lesson-name">${escapeHtml(entry.title)}</span>
                  ${matchHint ? `<span class="nav-lesson-snippet">${escapeHtml(matchHint)}</span>` : ''}
                </span>
              </button>
            </li>
          `);
        });

        if (itemsHtml.length > 0) {
          chaptersHtml.push(`
            <div class="nav-chapter">
              <div class="nav-chapter-title">${escapeHtml(chapter.label)}: ${escapeHtml(chapter.title)}</div>
              <ul class="nav-lesson-list">${itemsHtml.join('')}</ul>
            </div>
          `);
        }
      });

      if (isSearching && partMatchCount === 0) {
        return;
      }

      const isExpanded = isSearching ? true : Boolean(state.expandedParts[part.id]);

      htmlParts.push(`
        <section class="nav-part ${isExpanded ? 'expanded' : ''}" data-part-id="${escapeHtml(part.id)}">
          <button type="button" class="nav-part-toggle" data-toggle-part="${escapeHtml(part.id)}" aria-expanded="${isExpanded}">
            <svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
            <span class="nav-part-info">
              <span class="nav-part-label">
                <span>${escapeHtml(part.label)}</span>
                <span class="nav-part-count">${partCompletedCount}/${partLessonTotal}</span>
              </span>
              <span class="nav-part-title">${escapeHtml(part.title)}</span>
            </span>
          </button>
          <div class="nav-chapters">
            ${chaptersHtml.join('')}
          </div>
        </section>
      `);
    });

    if (htmlParts.length === 0) {
      els.navTree.innerHTML = `
        <div class="nav-empty">
          Không tìm thấy bài học nào khớp với "<strong>${escapeHtml(state.searchQuery)}</strong>".<br>
          Thử tìm theo từ khóa khác như <em>thợ phụ</em>, <em>elevation</em>, <em>disulfide</em>, <em>level</em>...
        </div>
      `;
    } else {
      els.navTree.innerHTML = htmlParts.join('');
    }

    if (isSearching) {
      els.searchStatus.textContent = `Tìm thấy ${totalMatches} / ${flatLessons.length} bài phù hợp`;
      els.searchClearBtn.classList.add('visible');
    } else {
      els.searchStatus.textContent = '';
      els.searchClearBtn.classList.remove('visible');
    }
  }

  // =========================================================================
  // Lesson Content Rendering (Shared for Main Reader & Clean PDF Export)
  // =========================================================================

  function buildLessonBodyHtml(entry, options) {
    const isPrintMode = Boolean(options && options.isPrintMode);
    const c = entry.content;

    if (!c) {
      const keywordsHtml = (entry.keywords || [])
        .map((kw) => `<span class="meta-pill">${escapeHtml(kw)}</span>`)
        .join('');

      if (isPrintMode) {
        return `
          <div class="print-upcoming-note">
            <strong>Trạng thái:</strong> Sắp biên soạn.<br>
            <strong>Trọng tâm dự kiến:</strong> ${escapeHtml(entry.plannedFocus || '')}
          </div>
        `;
      }

      return `
        <div class="upcoming-box">
          <h2 class="upcoming-title">Bài học đang ở trạng thái: Sắp biên soạn</h2>
          <p class="upcoming-desc"><strong>Trọng tâm kiến thức dự kiến:</strong> ${escapeHtml(entry.plannedFocus || '')}</p>
          <p class="upcoming-desc">Khi biên soạn hoàn chỉnh, bài học sẽ tuân thủ đầy đủ cấu trúc 7 phần chuẩn của giáo trình:</p>
          <ol class="upcoming-outline">
            <li>Mục tiêu bài học</li>
            <li>Kiến thức &amp; nguyên lý cốt lõi (giải thích bản chất trước thao tác)</li>
            <li>Dụng cụ &amp; chuẩn bị</li>
            <li>Các bước thực hiện / triển khai chi tiết kèm điểm kiểm soát (Check-point)</li>
            <li>Sơ đồ kỹ thuật minh họa (<code>.svg</code>) chú thích trực tiếp trên hình</li>
            <li>Lỗi thường gặp &amp; cách xử lý thực tế tại salon</li>
            <li>Ghi chú cá nhân lưu trên máy</li>
          </ol>
          ${keywordsHtml ? `<div class="lesson-tags" style="margin-bottom: 14px;">${keywordsHtml}</div>` : ''}
          <div class="upcoming-dev-hint">
            <strong>Hướng dẫn mở rộng nội dung:</strong> Tạo file <code>data/lessons/${escapeHtml(entry.id)}.js</code> và sơ đồ tại <code>assets/diagrams/${escapeHtml(entry.id)}-*.svg</code> theo đúng chuẩn trong <code>AGENTS.md</code>, sau đó khai báo 1 thẻ <code>&lt;script&gt;</code> trong <code>index.html</code>.
          </div>
        </div>
      `;
    }

    // 1. Mục tiêu bài học
    const objectivesHtml = `
      <section class="lesson-section">
        <h2 class="section-heading"><span class="section-index">1</span>Mục tiêu bài học</h2>
        <ul class="objectives-list">
          ${(c.objectives || []).map((obj) => `<li>${escapeHtml(obj)}</li>`).join('')}
        </ul>
      </section>
    `;

    // 2. Kiến thức & nguyên lý cốt lõi
    const conceptsHtml = (c.coreConcepts || [])
      .map((block) => {
        const paragraphs = (block.paragraphs || []).map((p) => `<p>${escapeHtml(p)}</p>`).join('');
        const bullets =
          block.bullets && block.bullets.length
            ? `<ul class="concept-bullets">${block.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`
            : '';
        const table = block.table
          ? `
            <div class="table-wrap">
              <table class="curriculum-table">
                <thead>
                  <tr>${(block.table.headers || []).map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr>
                </thead>
                <tbody>
                  ${(block.table.rows || [])
                    .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`)
                    .join('')}
                </tbody>
              </table>
            </div>
          `
          : '';
        const note = block.note ? `<div class="callout-note">${escapeHtml(block.note)}</div>` : '';

        return `
          <div class="concept-block">
            <h3 class="concept-heading">${escapeHtml(block.heading)}</h3>
            ${paragraphs}
            ${bullets}
            ${table}
            ${note}
          </div>
        `;
      })
      .join('');

    const termsHtml =
      c.terms && c.terms.length
        ? `
          <div class="terms-box">
            <h3 class="terms-title">Giải thích thuật ngữ chuyên ngành dùng trong bài</h3>
            <div class="terms-list">
              ${c.terms
                .map(
                  (t) => `
                <div class="term-row">
                  <div class="term-name">${escapeHtml(t.term)}</div>
                  <div class="term-meaning">${escapeHtml(t.meaning)}</div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        `
        : '';

    const coreSectionHtml = `
      <section class="lesson-section">
        <h2 class="section-heading"><span class="section-index">2</span>Kiến thức &amp; nguyên lý cốt lõi</h2>
        ${conceptsHtml}
        ${termsHtml}
      </section>
    `;

    // 3. Dụng cụ & chuẩn bị
    const prepSectionHtml = c.preparation
      ? `
        <section class="lesson-section">
          <h2 class="section-heading"><span class="section-index">3</span>Dụng cụ &amp; chuẩn bị</h2>
          ${c.preparation.intro ? `<p class="prep-intro">${escapeHtml(c.preparation.intro)}</p>` : ''}
          <div class="prep-grid">
            ${(c.preparation.items || [])
              .map(
                (item) => `
              <div class="prep-item">
                <div class="prep-item-name">${escapeHtml(item.name)}</div>
                <p class="prep-item-detail">${escapeHtml(item.detail)}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </section>
      `
      : '';

    // 4. Các bước thực hiện / triển khai chi tiết
    const stepsSectionHtml = `
      <section class="lesson-section">
        <h2 class="section-heading"><span class="section-index">4</span>Các bước thực hiện / triển khai chi tiết</h2>
        <div class="steps-list">
          ${(c.steps || [])
            .map(
              (step) => `
            <div class="step-card">
              <h3 class="step-title">${escapeHtml(step.title)}</h3>
              <p class="step-detail">${escapeHtml(step.detail)}</p>
              ${
                step.checkpoint
                  ? `<div class="step-checkpoint"><strong>Điểm kiểm soát (Check-point):</strong> ${escapeHtml(step.checkpoint)}</div>`
                  : ''
              }
            </div>
          `
            )
            .join('')}
        </div>
      </section>
    `;

    // 5. Sơ đồ kỹ thuật minh họa (.svg)
    const diagramsSectionHtml = `
      <section class="lesson-section">
        <h2 class="section-heading"><span class="section-index">5</span>Sơ đồ kỹ thuật minh họa</h2>
        <div class="diagram-list">
          ${(c.diagrams || [])
            .map(
              (d, idx) => `
            <figure class="diagram-figure">
              <div class="diagram-header">
                <span class="diagram-title">${escapeHtml(d.title)}</span>
                ${
                  isPrintMode
                    ? ''
                    : `<button type="button" class="diagram-zoom-btn" data-zoom-diagram="${idx}">Phóng to sơ đồ</button>`
                }
              </div>
              <div class="diagram-stage">
                <img
                  class="diagram-img"
                  src="${escapeHtml(d.src)}"
                  alt="${escapeHtml(d.alt || d.title)}"
                  data-zoom-diagram="${idx}"
                >
              </div>
              <figcaption class="diagram-caption">${escapeHtml(d.caption)}</figcaption>
            </figure>
          `
            )
            .join('')}
        </div>
      </section>
    `;

    // 6. Lỗi thường gặp & cách xử lý thực tế
    const mistakesSectionHtml = `
      <section class="lesson-section">
        <h2 class="section-heading"><span class="section-index">6</span>Lỗi thường gặp &amp; cách xử lý thực tế</h2>
        <div class="mistakes-list">
          ${(c.commonMistakes || [])
            .map(
              (m) => `
            <div class="mistake-item">
              <h3 class="mistake-title">Lỗi: ${escapeHtml(m.mistake)}</h3>
              <p class="mistake-row"><strong>Nguyên nhân:</strong> ${escapeHtml(m.cause)}</p>
              <p class="mistake-row"><strong>Cách xử lý thực tế:</strong> ${escapeHtml(m.fix)}</p>
            </div>
          `
            )
            .join('')}
        </div>
      </section>
    `;

    return objectivesHtml + coreSectionHtml + prepSectionHtml + stepsSectionHtml + diagramsSectionHtml + mistakesSectionHtml;
  }

  function renderCurrentLesson() {
    const idx = lessonIndexById[state.currentLessonId];
    const entry = flatLessons[idx !== undefined ? idx : 0];
    if (!entry) return;

    state.currentLessonId = entry.id;
    saveString(STORAGE_KEYS.lastLesson, entry.id);

    // Đảm bảo Phần chứa bài hiện tại được mở trên sidebar
    if (!state.expandedParts[entry.partId]) {
      state.expandedParts[entry.partId] = true;
      saveJson(STORAGE_KEYS.expandedParts, state.expandedParts);
    }

    // Cập nhật Breadcrumb
    els.topbarBreadcrumb.innerHTML = `${escapeHtml(entry.partLabel)} <span class="hierarchy-sep">/</span> ${escapeHtml(entry.chapterLabel)} <span class="hierarchy-sep">/</span> <strong>${escapeHtml(entry.label)}</strong>`;

    const isCompleted = Boolean(state.completedMap[entry.id]);
    const hasContent = Boolean(entry.content);
    const savedNote = state.notesMap[entry.id] || { text: '', updatedAt: '' };

    const metaPills = hasContent
      ? `
        <span class="meta-pill accent">${escapeHtml(entry.content.level || 'Nền tảng')}</span>
        <span class="meta-pill">${escapeHtml(entry.content.readTime || '10 phút đọc')}</span>
        <span class="meta-pill">${(entry.content.diagrams || []).length} sơ đồ kỹ thuật SVG</span>
      `
      : `<span class="meta-pill upcoming">Sắp biên soạn</span>`;

    const summaryText = hasContent ? entry.content.summary : entry.plannedFocus;

    const headerHtml = `
      <header class="lesson-header">
        <div class="lesson-hierarchy">
          <span>${escapeHtml(entry.partLabel)}: ${escapeHtml(entry.partTitle)}</span>
          <span class="hierarchy-sep">•</span>
          <span>${escapeHtml(entry.chapterLabel)}: ${escapeHtml(entry.chapterTitle)}</span>
        </div>
        <h1 class="lesson-title">${escapeHtml(entry.label)}: ${escapeHtml(entry.title)}</h1>
        ${summaryText ? `<p class="lesson-summary">${escapeHtml(summaryText)}</p>` : ''}
        <div class="lesson-meta-bar">
          <div class="lesson-tags">${metaPills}</div>
          <button
            type="button"
            id="toggle-complete-btn"
            class="complete-toggle-btn ${isCompleted ? 'is-completed' : ''}"
            aria-pressed="${isCompleted}"
          >
            <span class="complete-checkbox" aria-hidden="true">${isCompleted ? '✓' : ''}</span>
            <span>${isCompleted ? 'Đã hoàn thành bài học' : 'Đánh dấu đã hoàn thành'}</span>
          </button>
        </div>
      </header>
    `;

    const bodyHtml = buildLessonBodyHtml(entry, { isPrintMode: false });

    const noteStatusText =
      savedNote.text && savedNote.text.trim().length > 0
        ? `Đã lưu lúc ${savedNote.updatedAt || 'trước đó'}`
        : 'Chưa có ghi chú cho bài này';

    const notesSectionHtml = `
      <section id="personal-notes-section" class="lesson-section no-print" aria-label="Ghi chú cá nhân">
        <h2 class="section-heading"><span class="section-index">7</span>Ghi chú cá nhân</h2>
        <div class="notes-panel">
          <p class="notes-help">
            Ghi lại kinh nghiệm thực hành, câu hỏi cần hỏi thợ chính hoặc lưu ý riêng cho <strong>${escapeHtml(entry.label)}</strong>. Ghi chú tự động lưu trên trình duyệt này và sẽ <strong>không</strong> xuất hiện khi in / xuất PDF.
          </p>
          <textarea
            id="lesson-note-textarea"
            class="notes-textarea"
            placeholder="Ví dụ: Cần luyện thêm thao tác choàng khăn gọn không cộm cổ khách và nhớ kiểm tra nhiệt độ nước trước khi gội..."
            aria-label="Nội dung ghi chú cá nhân cho bài học"
          >${escapeHtml(savedNote.text || '')}</textarea>
          <div class="notes-footer">
            <span id="note-status-label" class="notes-status ${savedNote.text && savedNote.text.trim() ? 'saved' : ''}">${escapeHtml(noteStatusText)}</span>
            <div class="notes-actions">
              <button type="button" id="clear-note-btn" class="btn-danger-ghost">Xóa ghi chú</button>
              <button type="button" id="save-note-btn" class="btn-secondary">Lưu ghi chú</button>
            </div>
          </div>
        </div>
      </section>
    `;

    els.lessonSheet.innerHTML = headerHtml + bodyHtml + notesSectionHtml;

    // Cập nhật nút Bài trước / Bài tiếp theo
    const prevEntry = idx > 0 ? flatLessons[idx - 1] : null;
    const nextEntry = idx < flatLessons.length - 1 ? flatLessons[idx + 1] : null;

    els.prevBtn.disabled = !prevEntry;
    els.prevTitle.textContent = prevEntry ? `${prevEntry.label}: ${prevEntry.title}` : 'Đây là bài đầu tiên';

    els.nextBtn.disabled = !nextEntry;
    els.nextTitle.textContent = nextEntry ? `${nextEntry.label}: ${nextEntry.title}` : 'Đây là bài cuối cùng';

    // Gắn sự kiện tương tác trong bài
    bindLessonInteractions(entry);
    renderSidebar();
    renderProgress();
  }

  function bindLessonInteractions(entry) {
    const completeBtn = document.getElementById('toggle-complete-btn');
    if (completeBtn) {
      completeBtn.addEventListener('click', () => {
        if (state.completedMap[entry.id]) {
          delete state.completedMap[entry.id];
        } else {
          state.completedMap[entry.id] = true;
        }
        saveJson(STORAGE_KEYS.completed, state.completedMap);
        renderCurrentLesson();
      });
    }

    // Ghi chú cá nhân: auto-save + nút Lưu / Xóa
    const textarea = document.getElementById('lesson-note-textarea');
    const statusLabel = document.getElementById('note-status-label');
    const saveBtn = document.getElementById('save-note-btn');
    const clearBtn = document.getElementById('clear-note-btn');

    function persistNote(isManual) {
      if (!textarea) return;
      const text = textarea.value;
      const timeStr = formatTime(new Date());
      if (text.trim().length === 0) {
        delete state.notesMap[entry.id];
        saveJson(STORAGE_KEYS.notes, state.notesMap);
        if (statusLabel) {
          statusLabel.textContent = isManual ? 'Đã xóa nội dung trống' : 'Chưa có ghi chú cho bài này';
          statusLabel.classList.remove('saved');
        }
      } else {
        state.notesMap[entry.id] = { text, updatedAt: timeStr };
        saveJson(STORAGE_KEYS.notes, state.notesMap);
        if (statusLabel) {
          statusLabel.textContent = isManual ? `Đã lưu lúc ${timeStr}` : `Tự động lưu lúc ${timeStr}`;
          statusLabel.classList.add('saved');
        }
      }
      renderProgress();
    }

    if (textarea) {
      textarea.addEventListener('input', () => {
        if (statusLabel) {
          statusLabel.textContent = 'Đang nhập...';
          statusLabel.classList.remove('saved');
        }
        clearTimeout(noteSaveTimer);
        noteSaveTimer = setTimeout(() => persistNote(false), 500);
      });
    }

    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        clearTimeout(noteSaveTimer);
        persistNote(true);
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (!textarea || (!textarea.value && !state.notesMap[entry.id])) return;
        clearTimeout(noteSaveTimer);
        textarea.value = '';
        delete state.notesMap[entry.id];
        saveJson(STORAGE_KEYS.notes, state.notesMap);
        if (statusLabel) {
          statusLabel.textContent = 'Đã xóa ghi chú';
          statusLabel.classList.remove('saved');
        }
        renderProgress();
        textarea.focus();
      });
    }

    // Phóng to sơ đồ SVG
    if (entry.content && Array.isArray(entry.content.diagrams)) {
      const zoomTriggers = els.lessonSheet.querySelectorAll('[data-zoom-diagram]');
      zoomTriggers.forEach((node) => {
        node.addEventListener('click', () => {
          const diagramIdx = Number(node.getAttribute('data-zoom-diagram'));
          const diagram = entry.content.diagrams[diagramIdx];
          if (diagram) {
            openDiagramModal(diagram);
          }
        });
      });
    }
  }

  // =========================================================================
  // Diagram Lightbox Modal
  // =========================================================================

  function openDiagramModal(diagram) {
    els.modalTitle.textContent = diagram.title || 'Sơ đồ kỹ thuật';
    els.modalImg.src = diagram.src;
    els.modalImg.alt = diagram.alt || diagram.title || '';
    els.modalCaption.textContent = diagram.caption || '';
    els.diagramModal.classList.add('open');
    els.modalCloseBtn.focus();
  }

  function closeDiagramModal() {
    els.diagramModal.classList.remove('open');
  }

  // =========================================================================
  // Clean Print / PDF Export Mode (Chỉ nội dung học chính theo Phần–Chương–Bài)
  // =========================================================================

  function renderPrintDocument() {
    const scope = state.printScope;
    const chunks = [];

    if (scope === 'current') {
      const entry = flatLessons[lessonIndexById[state.currentLessonId]];
      if (entry) {
        chunks.push(`
          <div class="print-book-cover">
            <p class="print-book-kicker">${escapeHtml(curriculum.meta.title)} • ${escapeHtml(entry.partLabel)} / ${escapeHtml(entry.chapterLabel)}</p>
            <h1 class="print-book-title">${escapeHtml(entry.label)}: ${escapeHtml(entry.title)}</h1>
            <p class="print-book-subtitle">${escapeHtml(entry.partTitle)} — ${escapeHtml(entry.chapterTitle)}</p>
          </div>
          <article class="print-lesson-article">
            ${
              entry.content && entry.content.summary
                ? `<p class="print-lesson-summary">${escapeHtml(entry.content.summary)}</p>`
                : ''
            }
            ${buildLessonBodyHtml(entry, { isPrintMode: true })}
          </article>
        `);
      }
    } else {
      const includeUpcoming = scope === 'all';
      chunks.push(`
        <div class="print-book-cover">
          <p class="print-book-kicker">${escapeHtml(curriculum.meta.edition)} • Tài liệu học chính thức</p>
          <h1 class="print-book-title">${escapeHtml(curriculum.meta.title)}</h1>
          <p class="print-book-subtitle">${escapeHtml(curriculum.meta.subtitle)}</p>
        </div>
      `);

      // Mục lục bản in
      const tocPartsHtml = [];
      const bodyPartsHtml = [];
      let renderedLessonCount = 0;

      curriculum.parts.forEach((part) => {
        const partLessonsForPrint = [];
        const tocChapterItems = [];

        part.chapters.forEach((chapter) => {
          const matchedLessons = chapter.lessons
            .map((l) => flatLessons[lessonIndexById[l.id]])
            .filter((entry) => includeUpcoming || Boolean(entry.content));

          if (matchedLessons.length === 0) return;

          matchedLessons.forEach((entry) => {
            tocChapterItems.push(
              `<li>${escapeHtml(entry.label)}: ${escapeHtml(entry.title)}${entry.content ? '' : ' <em>(Sắp biên soạn)</em>'}</li>`
            );
          });

          const lessonsHtml = matchedLessons
            .map((entry) => {
              const needsBreak = renderedLessonCount > 0 && Boolean(entry.content);
              renderedLessonCount += 1;
              return `
                <article class="print-lesson-article ${needsBreak ? 'page-break-before' : ''}">
                  <h3 class="print-lesson-title">${escapeHtml(entry.label)}: ${escapeHtml(entry.title)}</h3>
                  ${
                    entry.content && entry.content.summary
                      ? `<p class="print-lesson-summary">${escapeHtml(entry.content.summary)}</p>`
                      : ''
                  }
                  ${buildLessonBodyHtml(entry, { isPrintMode: true })}
                </article>
              `;
            })
            .join('');

          partLessonsForPrint.push(`
            <div class="print-chapter-header">${escapeHtml(chapter.label)}: ${escapeHtml(chapter.title)}</div>
            ${lessonsHtml}
          `);
        });

        if (partLessonsForPrint.length === 0) return;

        tocPartsHtml.push(`
          <div class="print-toc-part">${escapeHtml(part.label)}: ${escapeHtml(part.title)}</div>
          <ul class="print-toc-list">${tocChapterItems.join('')}</ul>
        `);

        bodyPartsHtml.push(`
          <section class="print-part-section">
            <div class="print-part-header">
              <h2>${escapeHtml(part.label)}: ${escapeHtml(part.title)}</h2>
              <p>${escapeHtml(part.description || '')}</p>
            </div>
            ${partLessonsForPrint.join('')}
          </section>
        `);
      });

      chunks.push(`
        <section class="print-toc">
          <h2>Mục lục giáo trình</h2>
          ${tocPartsHtml.join('')}
        </section>
        ${bodyPartsHtml.join('')}
      `);
    }

    els.printDocContainer.innerHTML = chunks.join('');
    updatePrintScopeButtons();
  }

  function updatePrintScopeButtons() {
    els.printScopeCurrent.classList.toggle('active', state.printScope === 'current');
    els.printScopeAuthored.classList.toggle('active', state.printScope === 'authored');
    els.printScopeAll.classList.toggle('active', state.printScope === 'all');
  }

  function openPrintPreview(scope) {
    state.printPreviewOpen = true;
    state.printScope = scope || 'current';
    document.body.classList.add('print-preview-active');
    renderPrintDocument();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function closePrintPreview() {
    state.printPreviewOpen = false;
    document.body.classList.remove('print-preview-active');
  }

  // =========================================================================
  // Navigation & Global Event Wiring
  // =========================================================================

  function selectLesson(lessonId) {
    if (lessonIndexById[lessonId] === undefined) return;
    state.currentLessonId = lessonId;
    if (window.location.hash !== `#${lessonId}`) {
      window.history.replaceState(null, '', `#${lessonId}`);
    }
    renderCurrentLesson();
    closeMobileSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function isMobileViewport() {
    return window.matchMedia('(max-width: 960px)').matches;
  }

  function closeMobileSidebar() {
    els.appShell.classList.remove('sidebar-open-mobile');
  }

  function toggleSidebar() {
    if (isMobileViewport()) {
      els.appShell.classList.toggle('sidebar-open-mobile');
    } else {
      const collapsed = els.appShell.classList.toggle('sidebar-collapsed');
      els.sidebarToggleBtn.setAttribute('aria-expanded', String(!collapsed));
    }
  }

  function initEvents() {
    // Event delegation trên cây mục lục
    els.navTree.addEventListener('click', (event) => {
      const partBtn = event.target.closest('[data-toggle-part]');
      if (partBtn) {
        const partId = partBtn.getAttribute('data-toggle-part');
        state.expandedParts[partId] = !state.expandedParts[partId];
        saveJson(STORAGE_KEYS.expandedParts, state.expandedParts);
        renderSidebar();
        return;
      }

      const lessonBtn = event.target.closest('[data-lesson-id]');
      if (lessonBtn) {
        selectLesson(lessonBtn.getAttribute('data-lesson-id'));
      }
    });

    // Tìm kiếm tức thì
    els.searchInput.addEventListener('input', (event) => {
      state.searchQuery = event.target.value;
      renderSidebar();
    });

    els.searchClearBtn.addEventListener('click', () => {
      state.searchQuery = '';
      els.searchInput.value = '';
      renderSidebar();
      els.searchInput.focus();
    });

    // Bài trước / Bài tiếp theo
    els.prevBtn.addEventListener('click', () => {
      const idx = lessonIndexById[state.currentLessonId];
      if (idx > 0) selectLesson(flatLessons[idx - 1].id);
    });

    els.nextBtn.addEventListener('click', () => {
      const idx = lessonIndexById[state.currentLessonId];
      if (idx < flatLessons.length - 1) selectLesson(flatLessons[idx + 1].id);
    });

    // Sidebar toggle & mobile drawer
    els.sidebarToggleBtn.addEventListener('click', toggleSidebar);
    els.mobileCloseSidebar.addEventListener('click', closeMobileSidebar);
    els.sidebarBackdrop.addEventListener('click', closeMobileSidebar);

    // Theme Sáng / Tối
    els.themeToggleBtn.addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    // Modal phóng to sơ đồ SVG
    els.modalCloseBtn.addEventListener('click', closeDiagramModal);
    els.diagramModal.addEventListener('click', (event) => {
      if (event.target === els.diagramModal) closeDiagramModal();
    });

    // Chế độ bản xuất PDF
    els.openPrintPreviewBtn.addEventListener('click', () => openPrintPreview('current'));
    els.closePrintPreviewBtn.addEventListener('click', closePrintPreview);
    els.triggerPrintBtn.addEventListener('click', () => window.print());

    els.printScopeCurrent.addEventListener('click', () => {
      state.printScope = 'current';
      renderPrintDocument();
    });
    els.printScopeAuthored.addEventListener('click', () => {
      state.printScope = 'authored';
      renderPrintDocument();
    });
    els.printScopeAll.addEventListener('click', () => {
      state.printScope = 'all';
      renderPrintDocument();
    });

    // Phím tắt tiện dụng (Escape đóng modal/drawer)
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        if (els.iosInstallModal && els.iosInstallModal.classList.contains('open')) {
          els.iosInstallModal.classList.remove('open');
        } else if (els.diagramModal.classList.contains('open')) {
          closeDiagramModal();
        } else if (els.appShell.classList.contains('sidebar-open-mobile')) {
          closeMobileSidebar();
        } else if (state.printPreviewOpen) {
          closePrintPreview();
        }
      }
    });

    // Đồng bộ khi thay đổi URL hash
    window.addEventListener('hashchange', () => {
      const hashId = (window.location.hash || '').replace(/^#/, '').trim();
      if (hashId && lessonIndexById[hashId] !== undefined && hashId !== state.currentLessonId) {
        state.currentLessonId = hashId;
        renderCurrentLesson();
      }
    });
  }

  // =========================================================================
  // PWA: Đăng ký Service Worker, Nút Cài đặt App & Trạng thái Học Offline
  // =========================================================================

  function initPWA() {
    let deferredInstallPrompt = null;
    let offlineCacheReady = false;

    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;

    const ua = window.navigator.userAgent || '';
    const isIosDevice =
      /iphone|ipad|ipod/i.test(ua) ||
      (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1);
    const isIosSafari = isIosDevice && !/crios|fxios|edgios|opios/i.test(ua);

    const isSecureContextForSW =
      window.location.protocol === 'https:' ||
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1';

    function updateOfflineIndicators(mode) {
      // mode: 'caching' | 'ready' | 'offline' | 'local'
      if (!els.offlineStatusBadge || !els.offlineStatusText) return;

      els.offlineStatusBadge.hidden = false;
      els.offlineStatusBadge.classList.remove('is-ready', 'is-offline');

      if (els.topbarOfflineChip) {
        els.topbarOfflineChip.classList.remove('is-ready', 'is-offline');
      }

      if (mode === 'offline') {
        els.offlineStatusBadge.classList.add('is-offline');
        els.offlineStatusText.textContent = 'Đang học Offline (đã lưu sẵn)';
        if (els.topbarOfflineChip && els.topbarOfflineText) {
          els.topbarOfflineChip.hidden = false;
          els.topbarOfflineChip.classList.add('is-offline');
          els.topbarOfflineText.textContent = 'Đang học Offline';
        }
      } else if (mode === 'ready') {
        els.offlineStatusBadge.classList.add('is-ready');
        els.offlineStatusText.textContent = 'Sẵn sàng học Offline';
        if (els.topbarOfflineChip && els.topbarOfflineText) {
          els.topbarOfflineChip.hidden = false;
          els.topbarOfflineChip.classList.add('is-ready');
          els.topbarOfflineText.textContent = 'Sẵn sàng học Offline';
        }
      } else if (mode === 'caching') {
        els.offlineStatusText.textContent = 'Đang lưu dữ liệu học Offline...';
        if (els.topbarOfflineChip) {
          els.topbarOfflineChip.hidden = true;
        }
      } else if (mode === 'local') {
        els.offlineStatusBadge.classList.add('is-ready');
        els.offlineStatusText.textContent = 'Chế độ đọc cục bộ (Local)';
        if (els.topbarOfflineChip) {
          els.topbarOfflineChip.hidden = true;
        }
      }
    }

    function syncConnectivityState() {
      if (!offlineCacheReady) return;
      updateOfflineIndicators(window.navigator.onLine ? 'ready' : 'offline');
    }

    function openIosInstallModal() {
      if (!els.iosInstallModal) return;
      els.iosInstallModal.classList.add('open');
      if (els.iosInstallCloseBtn) els.iosInstallCloseBtn.focus();
    }

    function closeIosInstallModal() {
      if (!els.iosInstallModal) return;
      els.iosInstallModal.classList.remove('open');
    }

    if (els.iosInstallCloseBtn) {
      els.iosInstallCloseBtn.addEventListener('click', closeIosInstallModal);
    }
    if (els.iosInstallOkBtn) {
      els.iosInstallOkBtn.addEventListener('click', closeIosInstallModal);
    }
    if (els.iosInstallModal) {
      els.iosInstallModal.addEventListener('click', (event) => {
        if (event.target === els.iosInstallModal) closeIosInstallModal();
      });
    }

    // Nút Cài đặt App cho Android / Chrome / Edge (beforeinstallprompt) & Safari iOS
    if (els.installAppBtn && !isStandalone) {
      if (isIosSafari) {
        els.installAppBtn.hidden = false;
      }

      window.addEventListener('beforeinstallprompt', (event) => {
        event.preventDefault();
        deferredInstallPrompt = event;
        els.installAppBtn.hidden = false;
      });

      els.installAppBtn.addEventListener('click', async () => {
        if (deferredInstallPrompt) {
          deferredInstallPrompt.prompt();
          try {
            const choice = await deferredInstallPrompt.userChoice;
            if (choice && choice.outcome === 'accepted') {
              els.installAppBtn.hidden = true;
            }
          } catch (err) {
            // Bỏ qua nếu người dùng đóng hộp thoại cài đặt
          }
          deferredInstallPrompt = null;
        } else if (isIosSafari) {
          openIosInstallModal();
        }
      });

      window.addEventListener('appinstalled', () => {
        deferredInstallPrompt = null;
        els.installAppBtn.hidden = true;
      });
    }

    // Đăng ký Service Worker (chỉ chạy trên HTTPS hoặc localhost; an toàn khi mở file://)
    if (isSecureContextForSW && 'serviceWorker' in navigator) {
      updateOfflineIndicators('caching');

      navigator.serviceWorker.addEventListener('message', (event) => {
        const data = event.data || {};
        if (
          data.type === 'SW_OFFLINE_READY' ||
          (data.type === 'SW_OFFLINE_STATUS' && data.ready)
        ) {
          offlineCacheReady = true;
          syncConnectivityState();
        }
      });

      window.addEventListener('online', syncConnectivityState);
      window.addEventListener('offline', syncConnectivityState);

      window.addEventListener('load', () => {
        navigator.serviceWorker
          .register('./sw.js', { scope: './' })
          .then((registration) => {
            if (registration.active) {
              registration.active.postMessage({ type: 'GET_OFFLINE_STATUS' });
            }
            return navigator.serviceWorker.ready;
          })
          .then((readyReg) => {
            if (readyReg && readyReg.active) {
              readyReg.active.postMessage({ type: 'GET_OFFLINE_STATUS' });
            }
            if ('caches' in window) {
              return caches.keys().then((keys) => {
                if (keys.some((k) => k.startsWith('giao-trinh-toc-'))) {
                  offlineCacheReady = true;
                  syncConnectivityState();
                }
              });
            }
          })
          .catch(() => {
            // Nếu đăng ký SW không khả dụng, vẫn giữ ứng dụng đọc web bình thường
            if (els.offlineStatusBadge) els.offlineStatusBadge.hidden = true;
          });
      });
    } else if (window.location.protocol === 'file:') {
      updateOfflineIndicators('local');
    }
  }

  // Khởi chạy ứng dụng
  applyTheme(state.theme);
  initEvents();
  initPWA();
  renderCurrentLesson();
})();
