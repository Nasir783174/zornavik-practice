/**
 * ZORNAVIK.ME — Global JavaScript
 */

/* ---- Mobile Nav ---- */
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  const nav = document.querySelector('.site-nav');
  if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !nav.contains(e.target)) {
        nav.classList.remove('open');
      }
    });
  }

  /* ---- Active Nav Link ---- */
  const path = window.location.pathname;
  document.querySelectorAll('.site-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href && path.endsWith(href.replace(/^\//, ''))) a.classList.add('active');
    if (path === '/' && href === '/index.html') a.classList.add('active');
  });

  /* ---- FAQ Accordion ---- */
  document.querySelectorAll('.faq-q').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ---- Load Latest Posts dynamically (for homepage/blog sidebar) ---- */
  loadLatestPosts();
  loadCategoryPosts();
});

/* ---- Fetch posts.json and populate dynamic sections ---- */
async function loadLatestPosts() {
  const container = document.getElementById('latest-posts-dynamic');
  if (!container) return;

  try {
    const res = await fetch('/data/posts.json');
    const posts = await res.json();
    const recent = posts.slice(0, 3);
    container.innerHTML = recent.map(p => postCardHTML(p)).join('');
  } catch (e) {
    console.warn('Could not load posts.json', e);
  }
}

async function loadCategoryPosts() {
  const container = document.getElementById('category-posts-dynamic');
  if (!container) return;
  const cat = container.dataset.category;

  try {
    const res = await fetch('/data/posts.json');
    const posts = await res.json();
    const filtered = cat ? posts.filter(p => p.category === cat) : posts;
    container.innerHTML = filtered.length
      ? filtered.map(p => postCardHTML(p)).join('')
      : '<p style="color:var(--text-muted);text-align:center;padding:40px 0">No posts in this category yet.</p>';
  } catch (e) {
    console.warn('Could not load posts.json', e);
  }
}

function postCardHTML(p) {
  const imgContent = `<div class="post-card-img-placeholder">
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>
    Add image
  </div>`;

  return `
  <article class="post-card">
    <a href="${p.url}" class="post-card-img">
      ${imgContent}
      <span class="post-card-cat">${p.categoryLabel}</span>
    </a>
    <div class="post-card-body">
      <div class="post-card-meta">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
        ${p.dateFormatted}
      </div>
      <h3 class="post-card-title">${p.title}</h3>
      <p class="post-card-excerpt">${p.excerpt}</p>
      <a href="${p.url}" class="post-card-link">Read Article <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></a>
    </div>
  </article>`;
}

/* ---- Sidebar Recent Posts ---- */
async function loadSidebarPosts() {
  const container = document.getElementById('sidebar-recent');
  if (!container) return;
  try {
    const res = await fetch('/data/posts.json');
    const posts = await res.json();
    container.innerHTML = posts.slice(0, 4).map(p => `
      <div class="sidebar-post-item">
        <div class="sidebar-post-thumb" style="background:linear-gradient(135deg,#e8f0ec,#c8ddd2)"></div>
        <div>
          <a href="${p.url}" class="sidebar-post-title">${p.title}</a>
          <p class="sidebar-post-date">${p.dateFormatted}</p>
        </div>
      </div>`).join('');
  } catch (e) {}
}
document.addEventListener('DOMContentLoaded', loadSidebarPosts);
