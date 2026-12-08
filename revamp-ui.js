/* SM64 Plus WebGL — Revamped UI & Respectful OG Credits Layer */
(function () {
  function detectPlatformLabel() {
    var ua = navigator.userAgent || '';
    if (ua.indexOf('Electron') !== -1) {
      if (ua.indexOf('Windows') !== -1) return 'Desktop App (Windows)';
      if (ua.indexOf('Linux') !== -1) return 'Desktop App (Linux)';
      return 'Desktop App';
    }
    if (window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform()) {
      return 'Android App (Capacitor)';
    }
    if (/Android/i.test(ua)) return 'Android Mobile Web / PWA';
    return 'WebGL Browser';
  }

  function injectStyles() {
    if (!document.querySelector('link[href*="revamp.css"]')) {
      var link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'revamp.css?v=2';
      document.head.appendChild(link);
    }
  }

  function enhanceRomScreen() {
    var romUi = document.getElementById('rom-ui');
    if (romUi && !romUi.querySelector('.og-tribute-pill')) {
      var pill = document.createElement('div');
      pill.className = 'og-tribute-pill';
      pill.textContent = '★ Respect to NotAn127 & the SM64 Community ★';
      romUi.insertBefore(pill, romUi.firstChild);
    }

    var romCredits = document.getElementById('rom-credits');
    if (romCredits && !romCredits.dataset.revamped) {
      romCredits.dataset.revamped = '1';
      romCredits.innerHTML =
        'Original WebGL Port &amp; Site by <a href="https://github.com/NotAn127/SM64-PC-Port-WebGL" target="_blank" rel="noopener">NotAn127</a> &amp; <a href="https://claude.ai" target="_blank" rel="noopener">Claude</a><br>' +
        '<a href="https://github.com/MorsGames/sm64plus" target="_blank" rel="noopener">SM64 Plus</a> by MorsGames &middot; ' +
        '<a href="https://github.com/n64decomp/sm64" target="_blank" rel="noopener">n64decomp/sm64</a> &middot; ' +
        '<a href="#" id="rom-open-credits">Full Credits</a>';
      var openLink = document.getElementById('rom-open-credits');
      if (openLink) {
        openLink.addEventListener('click', function (e) {
          e.preventDefault();
          window.toggleCredits(true);
        });
      }
    }
  }

  function injectCreditsModal() {
    if (document.getElementById('credits-modal')) return;

    var container = document.getElementById('game-container') || document.body;
    var modal = document.createElement('div');
    modal.id = 'credits-modal';
    modal.className = 'modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Credits and Respect');
    modal.innerHTML =
      '<div class="modal-content credits-content">' +
        '<span class="close-btn" id="credits-close-btn" title="Close">&times;</span>' +
        '<div class="credits-header">' +
          '<span class="og-tribute-pill">Built with deep respect for the original creators</span>' +
          '<h2 class="credits-title">Credits &amp; Acknowledgements</h2>' +
          '<p class="credits-subtitle">This revamped multi-platform edition stands on the shoulders of the talented developers and reverse-engineers who brought Super Mario 64 to PC and the open web.</p>' +
        '</div>' +
        '<div class="credits-grid">' +
          '<div class="credit-card highlight">' +
            '<span class="credit-role">Original WebGL Port &amp; Site</span>' +
            '<span class="credit-name">NotAn127</span>' +
            '<p class="credit-desc">Created the SM64-PC-Port-WebGL site, ROM-unlocking browser flow, mobile touch controls, layout editor, and PWA experience. Massive respect!</p>' +
            '<a class="credit-link" href="https://github.com/NotAn127/SM64-PC-Port-WebGL" target="_blank" rel="noopener">github.com/NotAn127/SM64-PC-Port-WebGL &rarr;</a>' +
          '</div>' +
          '<div class="credit-card">' +
            '<span class="credit-role">Super Mario 64 Plus</span>' +
            '<span class="credit-name">MorsGames</span>' +
            '<p class="credit-desc">Developed SM64 Plus with 60 FPS, improved camera, extra moves, and launcher customization.</p>' +
            '<a class="credit-link" href="https://github.com/MorsGames/sm64plus" target="_blank" rel="noopener">github.com/MorsGames/sm64plus &rarr;</a>' +
          '</div>' +
          '<div class="credit-card">' +
            '<span class="credit-role">Decompilation &amp; PC Port</span>' +
            '<span class="credit-name">n64decomp &amp; sm64-port</span>' +
            '<p class="credit-desc">The historic Super Mario 64 decompilation and cross-platform PC port teams.</p>' +
            '<a class="credit-link" href="https://github.com/n64decomp/sm64" target="_blank" rel="noopener">github.com/n64decomp/sm64 &rarr;</a>' +
          '</div>' +
          '<div class="credit-card">' +
            '<span class="credit-role">ROM-Locking &amp; Libraries</span>' +
            '<span class="credit-name">Gumbo64 &amp; Kazuhiko Arase</span>' +
            '<p class="credit-desc">ROM-locked asset concept from sm64-binds (Gumbo64) and QR save transfer via qrcode-generator (MIT).</p>' +
            '<a class="credit-link" href="https://github.com/Gumbo64/sm64-binds" target="_blank" rel="noopener">github.com/Gumbo64/sm64-binds &rarr;</a>' +
          '</div>' +
        '</div>' +
        '<div class="credits-footer">' +
          '<span>Super Mario 64 is &copy; Nintendo. Fan project, not affiliated with or endorsed by Nintendo.</span>' +
          '<span class="platform-badge" id="revamp-platform-badge"></span>' +
        '</div>' +
      '</div>';

    container.appendChild(modal);

    var badge = document.getElementById('revamp-platform-badge');
    if (badge) badge.textContent = detectPlatformLabel();

    modal.addEventListener('click', function (e) {
      if (e.target === modal) window.toggleCredits(false);
    });
    var closeBtn = document.getElementById('credits-close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        window.toggleCredits(false);
      });
    }
  }

  function injectToolbarButton() {
    var toolbar = document.getElementById('toolbar');
    if (!toolbar || document.getElementById('btn-credits')) return;
    var btn = document.createElement('button');
    btn.id = 'btn-credits';
    btn.type = 'button';
    btn.textContent = 'credits';
    btn.addEventListener('click', function () {
      window.toggleCredits();
    });
    var toggle = document.getElementById('toolbar-toggle');
    if (toggle) {
      toolbar.insertBefore(btn, toggle);
    } else {
      toolbar.appendChild(btn);
    }
  }

  window.toggleCredits = function (force) {
    var modal = document.getElementById('credits-modal');
    if (!modal) return;
    var isOpen = modal.classList.contains('open') || modal.style.display === 'flex';
    var next = typeof force === 'boolean' ? force : !isOpen;
    modal.classList.toggle('open', next);
    modal.style.display = next ? 'flex' : 'none';
  };

  function init() {
    injectStyles();
    enhanceRomScreen();
    injectCreditsModal();
    injectToolbarButton();
  }

  injectStyles();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      var modal = document.getElementById('credits-modal');
      if (modal && (modal.classList.contains('open') || modal.style.display === 'flex')) {
        window.toggleCredits(false);
      }
    }
  });
})();
