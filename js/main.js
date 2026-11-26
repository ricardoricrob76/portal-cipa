// ===== THEME TOGGLE =====
const btnTheme = document.getElementById('btnTheme');
const html = document.documentElement;

const savedTheme = localStorage.getItem('cipa-theme') || 'light';
html.setAttribute('data-theme', savedTheme);
btnTheme.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

btnTheme.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('cipa-theme', next);
  btnTheme.textContent = next === 'dark' ? '☀️' : '🌙';
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');

hamburger.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', isOpen);
});

mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// ===== STICKY HEADER SHADOW =====
window.addEventListener('scroll', () => {
  const header = document.getElementById('header');
  header.style.boxShadow = window.scrollY > 10
    ? '0 4px 24px rgba(0,63,127,0.12)'
    : 'var(--shadow)';
}, { passive: true });

// ===== ACTIVE NAV LINK =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a[href^="#"]');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => observer.observe(s));

// ===== SEARCH OVERLAY =====
const btnSearch = document.getElementById('btnSearch');
const searchOverlay = document.getElementById('searchOverlay');

btnSearch.addEventListener('click', () => {
  searchOverlay.classList.add('open');
  document.getElementById('searchInput').focus();
});

searchOverlay.addEventListener('click', e => {
  if (e.target === searchOverlay) searchOverlay.classList.remove('open');
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') searchOverlay.classList.remove('open');
});

// ===== BACK TO TOP =====
const backTop = document.getElementById('backTop');

window.addEventListener('scroll', () => {
  backTop.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });

backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== FADE IN ANIMATION =====
const fadeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

// ===== MEMBER FILTER =====
document.querySelectorAll('.filter-btn[data-filter]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn[data-filter]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('#membersGrid .member-card').forEach(card => {
      card.style.display = (filter === 'all' || card.dataset.unit === filter) ? '' : 'none';
    });
  });
});

// ===== DOCUMENT FILTER =====
document.querySelectorAll('.filter-btn[data-docfilter]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn[data-docfilter]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.docfilter;
    document.querySelectorAll('#docGrid .doc-card').forEach(card => {
      card.style.display = (filter === 'all' || card.dataset.doctype === filter) ? '' : 'none';
    });
  });
});

// ===== DOCUMENT SEARCH =====
document.getElementById('docSearch').addEventListener('input', function () {
  const q = this.value.toLowerCase();
  document.querySelectorAll('#docGrid .doc-card').forEach(card => {
    card.style.display = card.querySelector('h4').textContent.toLowerCase().includes(q) ? '' : 'none';
  });
});

// ===== TABS =====
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    const tab = document.getElementById('tab-' + btn.dataset.tab);
    if (tab) tab.classList.add('active');
  });
});

// ===== KPI COUNTER ANIMATION =====
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1500;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current);
    if (current >= target) clearInterval(timer);
  }, 16);
}

const kpiObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.kpi-value[data-target]').forEach(animateCounter);
      kpiObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const kpiSection = document.getElementById('indicadores');
if (kpiSection) kpiObserver.observe(kpiSection);

// ===== CHART =====
window.addEventListener('load', () => {
  const ctx = document.getElementById('chartIndicadores');
  if (!ctx || typeof Chart === 'undefined') return;

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
      datasets: [
        {
          label: 'Treinamentos',
          data: [3, 4, 3, 5, 4, 6, 5, 4, 5, 3, 4, 4],
          borderColor: '#00A859',
          backgroundColor: 'rgba(0,168,89,0.1)',
          tension: 0.4, fill: true, pointRadius: 4
        },
        {
          label: 'Inspeções',
          data: [2, 3, 4, 3, 4, 3, 4, 3, 3, 4, 3, 4],
          borderColor: '#7DD3FC',
          backgroundColor: 'rgba(125,211,252,0.1)',
          tension: 0.4, fill: true, pointRadius: 4
        },
        {
          label: 'Ações Preventivas',
          data: [8, 10, 12, 9, 11, 13, 10, 12, 11, 10, 9, 9],
          borderColor: '#F5A623',
          backgroundColor: 'rgba(245,166,35,0.1)',
          tension: 0.4, fill: true, pointRadius: 4
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { labels: { color: 'rgba(255,255,255,0.8)', font: { size: 12 } } }
      },
      scales: {
        x: { ticks: { color: 'rgba(255,255,255,0.7)' }, grid: { color: 'rgba(255,255,255,0.1)' } },
        y: { ticks: { color: 'rgba(255,255,255,0.7)' }, grid: { color: 'rgba(255,255,255,0.1)' } }
      }
    }
  });
});

// ===== FORM SUBMIT =====
function handleFormSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('.btn-submit');
  btn.textContent = '✅ Mensagem enviada com sucesso!';
  btn.style.background = 'var(--accent)';
  btn.disabled = true;
  setTimeout(() => {
    form.reset();
    btn.textContent = '📨 Enviar Mensagem';
    btn.style.background = '';
    btn.disabled = false;
  }, 4000);
}

// ===== SMOOTH SCROLL FOR ALL ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
