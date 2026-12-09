// =========================================================================
// 0xOGH PORTFOLIO — SHARED UI & RENDERING LOGIC
// =========================================================================

let activePlatform = 'All';

// -------------------------------------------------------------------------
// Navigation, Counters & Utilities
// -------------------------------------------------------------------------
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  if (menu) menu.classList.toggle('hidden');
}

function updateCounts() {
  const writeupBadge = document.getElementById('nav-writeup-count');
  const blogBadge = document.getElementById('nav-blog-count');
  const terminalCount = document.getElementById('terminal-total-count');

  if (writeupBadge) writeupBadge.textContent = WRITEUPS_DATA.length;
  if (blogBadge) blogBadge.textContent = BLOG_DATA.length;
  if (terminalCount) terminalCount.textContent = WRITEUPS_DATA.length + BLOG_DATA.length;
}

let toastTimeout;
function showToast(msg) {
  const toast = document.getElementById('toast');
  const msgEl = document.getElementById('toast-message');
  if (!toast || !msgEl) return;

  msgEl.textContent = msg;
  toast.classList.remove('hidden');
  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-4', 'opacity-0');
  });
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.add('translate-y-4', 'opacity-0');
    setTimeout(() => toast.classList.add('hidden'), 300);
  }, 3000);
}

function copyEmail() {
  const email = PROFILE.email;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).then(() => {
      showToast('Email copied: ' + email);
    }).catch(() => fallbackCopy(email));
  } else {
    fallbackCopy(email);
  }
}

function fallbackCopy(text) {
  const temp = document.createElement('textarea');
  temp.value = text;
  document.body.appendChild(temp);
  temp.select();
  document.execCommand('copy');
  document.body.removeChild(temp);
  showToast('Email copied: ' + text);
}

// -------------------------------------------------------------------------
// Styling Helpers
// -------------------------------------------------------------------------
function getPlatformStyle(platform) {
  switch (platform) {
    case 'Hack The Box':
      return 'bg-lime-500/10 text-lime-400 border-lime-500/30';
    case 'TryHackMe':
      return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
    default:
      return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30';
  }
}

function getDifficultyColor(diff) {
  switch (diff) {
    case 'Easy':
      return 'text-emerald-400';
    case 'Medium':
      return 'text-amber-400';
    case 'Hard':
      return 'text-rose-400';
    case 'Insane':
      return 'text-purple-400';
    default:
      return 'text-slate-400';
  }
}

function buildWriteupCard(item, prefix = '') {
  return `
    <a href="${prefix}${item.url}" class="group rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 p-6 transition flex flex-col justify-between shadow-lg hover:shadow-emerald-500/5">
      <div>
        <div class="flex items-center justify-between gap-2 mb-4">
          <span class="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold border ${getPlatformStyle(item.platform)}">
            ${item.platform}
          </span>
          <span class="text-xs font-mono font-semibold ${getDifficultyColor(item.difficulty)}">
            ● ${item.difficulty}
          </span>
        </div>

        <h3 class="text-lg font-bold text-white group-hover:text-emerald-400 transition leading-snug">
          ${item.title}
        </h3>

        <p class="text-xs sm:text-sm text-slate-400 mt-2.5 line-clamp-3 leading-relaxed">
          ${item.summary}
        </p>
      </div>

      <div class="mt-5 pt-4 border-t border-slate-800/80">
        <div class="flex flex-wrap gap-1.5 mb-3">
          ${item.tags.slice(0, 4).map(tag => `
            <span class="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-950 text-slate-300 border border-slate-800">
              #${tag}
            </span>
          `).join('')}
        </div>
        <div class="flex items-center justify-between text-[11px] font-mono text-slate-500">
          <span>${item.date} • ${item.os}</span>
          <span class="text-emerald-400 group-hover:translate-x-0.5 transition">Read Writeup &rarr;</span>
        </div>
      </div>
    </a>
  `;
}

// -------------------------------------------------------------------------
// Home Page Renderers (Skills, Featured Writeups, Blog)
// -------------------------------------------------------------------------
function renderSkills(filterDomain = 'all') {
  const grid = document.getElementById('skills-grid');
  if (!grid) return;

  const filtered = filterDomain === 'all'
    ? SKILLS_DATA
    : SKILLS_DATA.filter(s => s.domain === filterDomain);

  grid.innerHTML = filtered.map(skill => {
    const isEmerald = skill.accent === 'emerald';
    const badgeClass = isEmerald
      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
      : 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30';

    return `
      <div class="p-6 rounded-2xl bg-slate-900/75 border border-slate-800 hover:border-slate-700 transition flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between gap-2 mb-3">
            <span class="px-2.5 py-1 rounded-md text-[11px] font-mono border ${badgeClass}">
              ${skill.badge}
            </span>
          </div>
          <h3 class="text-lg font-bold text-white">${skill.title}</h3>
          <p class="text-xs text-slate-400 mt-2 leading-relaxed">${skill.description}</p>
        </div>
        <div class="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-slate-800/80">
          ${skill.tools.map(t => `
            <span class="px-2 py-1 rounded-md text-[11px] font-mono bg-slate-950 text-slate-300 border border-slate-800">
              ${t}
            </span>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');
}

function filterSkills(domain, btnEl) {
  document.querySelectorAll('.skill-filter-btn').forEach(btn => {
    btn.classList.remove('bg-emerald-500', 'text-slate-950');
    btn.classList.add('bg-slate-900', 'text-slate-300', 'border', 'border-slate-800');
  });
  if (btnEl) {
    btnEl.classList.remove('bg-slate-900', 'text-slate-300', 'border', 'border-slate-800');
    btnEl.classList.add('bg-emerald-500', 'text-slate-950');
  }
  renderSkills(domain);
}

function renderExperienceAndEducation() {
  const expContainer = document.getElementById('experience-list');
  const eduContainer = document.getElementById('education-panel');

  if (expContainer && typeof EXPERIENCE_DATA !== 'undefined') {
    expContainer.innerHTML = EXPERIENCE_DATA.map(exp => {
      const isEmerald = exp.accent === 'emerald';
      const badgeClass = isEmerald
        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
        : 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30';
      const dotClass = isEmerald ? 'bg-emerald-400' : 'bg-cyan-400';

      return `
        <div class="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span class="px-2.5 py-1 rounded-md text-[11px] font-mono border ${badgeClass}">
              ${exp.badge}
            </span>
            <span class="text-xs font-mono text-slate-400">${exp.period}</span>
          </div>
          <h3 class="text-lg font-bold text-white">${exp.role}</h3>
          <p class="text-xs font-mono text-cyan-400 mt-1">${exp.organization}</p>
          <ul class="mt-4 space-y-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
            ${exp.points.map(pt => `
              <li class="flex items-start gap-2.5">
                <span class="mt-1.5 w-1.5 h-1.5 rounded-full ${dotClass} shrink-0"></span>
                <span>${pt}</span>
              </li>
            `).join('')}
          </ul>
        </div>
      `;
    }).join('');
  }

  if (eduContainer && typeof EDUCATION_DATA !== 'undefined') {
    eduContainer.innerHTML = `
      <div class="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-5">
        <div>
          <span class="text-[11px] font-mono uppercase tracking-wider text-emerald-400">Education</span>
          <h3 class="text-lg font-bold text-white mt-1">${EDUCATION_DATA.degree}</h3>
          <p class="text-xs font-mono text-cyan-400 mt-1">${EDUCATION_DATA.institution} &bull; ${EDUCATION_DATA.period}</p>
          <div class="mt-2 flex flex-wrap gap-2 text-xs font-mono">
            <span class="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">${EDUCATION_DATA.grade}</span>
            <span class="px-2 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-800">${EDUCATION_DATA.project}</span>
          </div>
        </div>

        <div class="pt-4 border-t border-slate-800/80">
          <span class="text-[11px] font-mono uppercase tracking-wider text-cyan-400">Courses &amp; Certifications</span>
          <ul class="mt-2.5 space-y-2 text-xs sm:text-sm text-slate-300">
            ${EDUCATION_DATA.courses.map(c => `
              <li class="flex items-center gap-2 font-mono text-xs">
                <span class="text-emerald-400">&gt;</span>
                <span>${c}</span>
              </li>
            `).join('')}
          </ul>
        </div>

        <div class="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap gap-1.5">
            ${EDUCATION_DATA.softSkills.map(s => `
              <span class="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-950 text-slate-400 border border-slate-800">${s}</span>
            `).join('')}
          </div>
          <div class="text-[11px] font-mono text-slate-400">
            ${EDUCATION_DATA.languages.join(' &bull; ')}
          </div>
        </div>
      </div>
    `;
  }
}

function renderFeaturedWriteups() {
  const grid = document.getElementById('featured-writeups-grid');
  if (!grid) return;
  const latest = WRITEUPS_DATA.slice(0, 3);
  grid.innerHTML = latest.map(item => buildWriteupCard(item)).join('');
}

function renderBlogs() {
  const grid = document.getElementById('blog-grid');
  if (!grid) return;

  grid.innerHTML = BLOG_DATA.map(post => `
    <a href="${post.url}" class="group rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 p-6 sm:p-7 transition flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between text-xs font-mono text-slate-400 mb-3">
          <span class="px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
            ${post.os || 'Security Research'}
          </span>
          <span>${post.date} • ${post.readTime}</span>
        </div>
        <h3 class="text-xl font-bold text-white group-hover:text-cyan-400 transition leading-snug">
          ${post.title}
        </h3>
        <p class="text-sm text-slate-400 mt-3 leading-relaxed">
          ${post.summary}
        </p>
      </div>

      <div class="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
        <div class="flex flex-wrap gap-1.5">
          ${post.tags.map(t => `<span class="text-xs font-mono text-slate-400">#${t}</span>`).join(' ')}
        </div>
        <span class="text-xs font-mono text-cyan-400 group-hover:translate-x-1 transition">Read Article &rarr;</span>
      </div>
    </a>
  `).join('');
}

// -------------------------------------------------------------------------
// Dedicated Writeups Page Renderers & Filters
// -------------------------------------------------------------------------
function setPlatformFilter(platform) {
  activePlatform = platform;
  document.querySelectorAll('.platform-tab').forEach(tab => {
    if (tab.dataset.platform === platform) {
      tab.className = 'platform-tab px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold bg-emerald-500 text-slate-950 transition';
    } else {
      tab.className = 'platform-tab px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium bg-slate-950 text-slate-300 border border-slate-800 hover:border-slate-600 transition';
    }
  });
  renderWriteups();
}

function resetWriteupFilters() {
  const searchEl = document.getElementById('writeup-search');
  const diffEl = document.getElementById('difficulty-filter');
  if (searchEl) searchEl.value = '';
  if (diffEl) diffEl.value = 'All';
  setPlatformFilter('All');
}

function renderWriteups() {
  const grid = document.getElementById('writeups-grid');
  if (!grid) return;

  const emptyState = document.getElementById('writeups-empty');
  const countLabel = document.getElementById('writeups-showing-count');
  const query = (document.getElementById('writeup-search')?.value || '').toLowerCase().trim();
  const diffFilter = document.getElementById('difficulty-filter')?.value || 'All';

  const filtered = WRITEUPS_DATA.filter(p => {
    if (activePlatform !== 'All' && p.platform !== activePlatform) return false;
    if (diffFilter !== 'All' && p.difficulty !== diffFilter) return false;
    if (query) {
      const haystack = `${p.title} ${p.summary} ${p.os} ${p.platform} ${p.tags.join(' ')}`.toLowerCase();
      return haystack.includes(query);
    }
    return true;
  });

  if (countLabel) {
    countLabel.textContent = `Showing ${filtered.length} of ${WRITEUPS_DATA.length} writeups`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = '';
    if (emptyState) emptyState.classList.remove('hidden');
    return;
  }

  if (emptyState) emptyState.classList.add('hidden');
  grid.innerHTML = filtered.map(item => buildWriteupCard(item)).join('');
}

// -------------------------------------------------------------------------
// Standalone Article / Writeup Page Renderer & Image Lightbox
// -------------------------------------------------------------------------
function renderArticlePage() {
  const mdScript = document.getElementById('post-markdown');
  const target = document.getElementById('article-content');
  if (!target) return;

  if (mdScript && typeof marked !== 'undefined') {
    target.innerHTML = marked.parse(mdScript.textContent.trim());
  }

  if (typeof hljs !== 'undefined') {
    target.querySelectorAll('pre code').forEach(block => {
      hljs.highlightElement(block);
    });
  }

  // Lightbox zoom on click & lazy-loading for screenshots
  const lightbox = document.getElementById('image-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  target.querySelectorAll('img').forEach((img, idx) => {
    if (idx > 0) img.loading = 'lazy';
    if (lightbox && lightboxImg) {
      img.addEventListener('click', () => {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt || 'Screenshot preview';
        lightbox.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
      });
    }
  });
}

function closeLightbox() {
  const lightbox = document.getElementById('image-lightbox');
  if (lightbox) {
    lightbox.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
});

// -------------------------------------------------------------------------
// Initialize Page
// -------------------------------------------------------------------------
window.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  updateCounts();
  renderSkills();
  renderExperienceAndEducation();
  renderFeaturedWriteups();
  renderWriteups();
  renderBlogs();
  renderArticlePage();
});
