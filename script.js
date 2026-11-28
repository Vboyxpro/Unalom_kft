document.addEventListener('DOMContentLoaded', () => {
  const navTriggers = document.querySelectorAll('[data-nav]');
  const navItems = document.querySelectorAll('.nav-item');
  const sections = document.querySelectorAll('.page-section');
  const navLinksContainer = document.getElementById('navLinks');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');

  function switchSection(targetId) {
    sections.forEach(sec => {
      sec.classList.toggle('active', sec.id === `section-${targetId}`);
    });

    navItems.forEach(item => {
      item.classList.toggle('active', item.getAttribute('data-nav') === targetId);
    });

    navLinksContainer.classList.remove('open');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const target = trigger.getAttribute('data-nav');
      if (target) switchSection(target);
    });
  });

  mobileMenuBtn.addEventListener('click', () => {
    navLinksContainer.classList.toggle('open');
  });

  const scrollDownBtn = document.getElementById('scrollDownBtn');
  const featuresSection = document.getElementById('featuresSection');
  scrollDownBtn.addEventListener('click', () => {
    featuresSection.scrollIntoView({ behavior: 'smooth' });
  });

  const searchModal = document.getElementById('searchModal');
  const openSearch = document.getElementById('openSearch');
  const closeSearch = document.getElementById('closeSearch');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');

  const searchableData = [
    { title: 'Rólunk – Unott Aladár & Csapat', desc: 'Alapítva 2020. január 1. Ügyvezető: Unott Aladár.', target: 'rolunk' },
    { title: 'Szolgáltatások – Időhúzás és várakoztatás', desc: 'Unalomgenerálás, motivációcsökkentés, értelmetlen értekezletek.', target: 'szolgaltatasok' },
    { title: 'Termékek – Száradó festék figyelő szett', desc: 'Üres A4-es lap, végtelenített homokóra.', target: 'termekek' },
    { title: 'Kapcsolat – 1051 Budapest, Semmittevés tér 0.', desc: 'Ügyfélszolgálat naponta 9:00–9:05 között.', target: 'kapcsolat' }
  ];

  openSearch.addEventListener('click', () => {
    searchModal.classList.add('open');
    searchInput.focus();
  });

  closeSearch.addEventListener('click', () => searchModal.classList.remove('open'));

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    searchResults.innerHTML = '';
    if (!query) return;

    const matches = searchableData.filter(item =>
      item.title.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query)
    );

    if (matches.length === 0) {
      searchResults.innerHTML = '<p style="margin-top:10px; opacity:0.8;">Nincs találat. Ez is elég unalmas.</p>';
      return;
    }

    matches.forEach(hit => {
      const div = document.createElement('div');
      div.className = 'search-hit';
      div.innerHTML = `<strong>${hit.title}</strong><br><small>${hit.desc}</small>`;
      div.addEventListener('click', () => {
        searchModal.classList.remove('open');
        switchSection(hit.target);
      });
      searchResults.appendChild(div);
    });
  });

  const quoteModal = document.getElementById('quoteModal');
  const openQuoteModal = document.getElementById('openQuoteModal');
  const closeQuote = document.getElementById('closeQuote');
  const quoteForm = document.getElementById('quoteForm');
  const quoteSubmitBtn = document.getElementById('quoteSubmitBtn');

  const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwwdt9zXYZ37lZErY5vh_TfGEgRo2egORj8ay0eXjMiS47aErqEEFNkSQTb7ftkoBKWlQ/exec';

  openQuoteModal.addEventListener('click', () => quoteModal.classList.add('open'));
  closeQuote.addEventListener('click', () => quoteModal.classList.remove('open'));

  quoteForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const originalText = quoteSubmitBtn.textContent;
    quoteSubmitBtn.textContent = 'Ásítás közben küldés...';
    quoteSubmitBtn.disabled = true;

    const payload = {
      name: quoteForm.elements['name'].value,
      email: quoteForm.elements['email'].value,
      service: quoteForm.elements['service'].value
    };

    try {
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });

      quoteModal.classList.remove('open');
      quoteForm.reset();
      showToast('Ajánlatkérését unottan rögzítettük a táblázatban!');
    } catch (error) {
      showToast('Hiba történt. Még a szerver is elaludt.');
    } finally {
      quoteSubmitBtn.textContent = originalText;
      quoteSubmitBtn.disabled = false;
    }
  });

  [searchModal, quoteModal].forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
  });
});

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}
