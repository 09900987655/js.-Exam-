// Wrap init in DOMContentLoaded so script runs after DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // Use provided `mealsData` when available
  const meals = (typeof mealsData !== 'undefined' && Array.isArray(mealsData)) ? mealsData : [];

  const mealsContainer = document.getElementById('search-results') || document.getElementById('meals-grid');
  const loadingScreen = document.getElementById('loading-screen');
  const sideNav = document.getElementById('side-nav');
  const toggleBtn = document.getElementById('hamburger-btn');
  const navOverlay = document.getElementById('nav-overlay');

  const isSearchPage = !!document.getElementById('search-results');
  // Hide global loading screen when all resources loaded
  if (loadingScreen) window.addEventListener('load', () => loadingScreen.classList.add('hidden'));
  // Simple escape helper
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Render meal cards into `#meals-grid` using existing CSS classes
  function renderMeals(list) {
    if (!mealsContainer) return;
    // If no results, clear and hide container
    if (!list || list.length === 0) {
      mealsContainer.innerHTML = '';
      mealsContainer.classList.add('hidden');
      return;
    }
    // Show container and render results
    mealsContainer.classList.remove('hidden');
    mealsContainer.innerHTML = '';
    list.forEach(m => {
      const title = m.name || m.title || '';
      const img = m.image || '';
      const card = document.createElement('div');
      card.className = 'meal-card';
      if (m.id !== undefined) card.setAttribute('data-id', m.id);
      card.setAttribute('data-title', title);
      card.innerHTML = `
          <img src="${escapeHtml(img)}" alt="${escapeHtml(title)}">
          <div class="meal-overlay"><h3>${escapeHtml(title)}</h3></div>
        `;
      mealsContainer.appendChild(card);
    });
  }

  // Initial render: on the search page we do not show all meals by default
  if (!isSearchPage) renderMeals(meals);

  // Navigation uses normal anchor behavior so pages navigate normally.

  // Hamburger toggle
  if (toggleBtn && sideNav) {
    toggleBtn.addEventListener('click', () => {
      const opening = !sideNav.classList.contains('open');
      sideNav.classList.toggle('open');
      if (navOverlay) navOverlay.classList.toggle('show', opening);
    });
  }
  if (navOverlay) navOverlay.addEventListener('click', () => { sideNav.classList.remove('open'); navOverlay.classList.remove('show'); });

  // --- Search behavior (works on index and Search.html) ---
  function setupSearch(input) {
    if (!input) return;
    // create suggestions dropdown
    const container = input.parentElement || document.body;
    container.style.position = container.style.position || 'relative';
    const ul = document.createElement('ul');
    ul.className = 'search-suggestions';
    Object.assign(ul.style, { position: 'absolute', top: (input.offsetTop + input.offsetHeight) + 'px', left: input.offsetLeft + 'px', width: (input.offsetWidth || 300) + 'px', listStyle: 'none', margin: 0, padding: '6px 0', background: 'var(--nav-bg)', border: '1px solid var(--border)', borderRadius: '6px', maxHeight: '240px', overflowY: 'auto', zIndex: 10002, display: 'none' });
    input.insertAdjacentElement('afterend', ul);

    // unify suggestion source: meal names + categories
    const names = meals.map(m => (m.name || m.title || '').trim()).filter(Boolean);
    const cat = (typeof categories !== 'undefined' && Array.isArray(categories)) ? categories.slice() : [];
    const source = Array.from(new Set(names.concat(cat)));

    let focused = -1;

    function hide() { ul.style.display = 'none'; focused = -1; Array.from(ul.children).forEach(li => li.classList.remove('focused')); }
    function show(items) {
      ul.innerHTML = '';
      if (!items || items.length === 0) { hide(); return; }
      items.slice(0, 8).forEach(it => {
        const li = document.createElement('li');
        li.textContent = it;
        li.tabIndex = 0;
        li.style.padding = '0.5rem 1rem';
        li.style.cursor = 'pointer';
        li.style.color = 'var(--text-primary)';
        li.addEventListener('click', () => { input.value = it; hide(); filterMeals(it); });
        li.addEventListener('keydown', (e) => { if (e.key === 'Enter') li.click(); });
        ul.appendChild(li);
      });
      ul.style.display = 'block';
    }

    function filterMeals(q) {
      const t = String(q || input.value || '').toLowerCase();
      const filtered = meals.filter(m => (m.name || m.title || '').toLowerCase().includes(t));
      renderMeals(filtered);
    }

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        hide();
        // On non-search pages show all meals again; on Search page keep results hidden
        if (!isSearchPage) renderMeals(meals);
        else { if (mealsContainer) { mealsContainer.innerHTML = ''; mealsContainer.classList.add('hidden'); } }
        return;
      }
      const matches = source.filter(s => s.toLowerCase().includes(q));
      show(matches);
      filterMeals(q);
    });

    input.addEventListener('keydown', (e) => {
      const items = Array.from(ul.children);
      if (ul.style.display === 'none' || items.length === 0) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); focused = (focused + 1) % items.length; items.forEach((it, i) => it.classList.toggle('focused', i === focused)); items[focused].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); focused = (focused - 1 + items.length) % items.length; items.forEach((it, i) => it.classList.toggle('focused', i === focused)); items[focused].focus(); }
      else if (e.key === 'Enter') { if (focused >= 0 && items[focused]) { e.preventDefault(); items[focused].click(); } }
      else if (e.key === 'Escape') { hide(); }
    });

    document.addEventListener('click', (ev) => { if (!ul.contains(ev.target) && ev.target !== input) hide(); });
  }

  // Attach to all `#search-input` elements found on page
  document.querySelectorAll('#search-input').forEach(inp => setupSearch(inp));

  // clicking a meal navigates to a detail page `meal.html?id=<id>` (fallback passes name)
  if (mealsContainer) {
    mealsContainer.addEventListener('click', (e) => {
      const card = e.target.closest('.meal-card');
      if (!card) return;
      const id = card.getAttribute('data-id') || card.dataset.id;
      if (id) {
        window.location.href = `meal.html?id=${encodeURIComponent(id)}`;
      } else {
        // fallback: pass name in query
        const name = card.getAttribute('data-title') || '';
        window.location.href = `meal.html?name=${encodeURIComponent(name)}`;
      }
    });
  }
});
