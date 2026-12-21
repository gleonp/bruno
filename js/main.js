(() => {
  // Abrir y cerrar menú móvil
  const header = document.querySelector('.header');
  const btnMenuToggle = header ? header.querySelector('#btn-menu-toggle') : null;
  const mainNav = header ? header.querySelector('#main-nav') : null;

  if (btnMenuToggle && mainNav) {
    const setMenuOpen = (isOpen) => {
      mainNav.classList.toggle('header__nav--open', isOpen);
      btnMenuToggle.classList.toggle('header__toggle--active', isOpen);
      document.body.classList.toggle('has-menu-open', isOpen);
      btnMenuToggle.setAttribute('aria-expanded', String(isOpen));
      btnMenuToggle.setAttribute(
        'aria-label',
        isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
      );
    };

    btnMenuToggle.addEventListener('click', () => {
      const isOpen = !mainNav.classList.contains('header__nav--open');
      setMenuOpen(isOpen);
    });

    const navLinks = mainNav.querySelectorAll('.header__link');
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        setMenuOpen(false);
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mainNav.classList.contains('header__nav--open')) {
        setMenuOpen(false);
        btnMenuToggle.focus();
      }
    });
  }

  // Mostrar notificación flotante
  const toast = document.querySelector('#toast');
  const toastMessage = toast ? toast.querySelector('#toast-message') : null;
  let toastTimer = null;

  const showToast = (message) => {
    if (!toast || !toastMessage) return;
    toastMessage.textContent = message;
    toast.classList.add('toast--visible');

    if (toastTimer) clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove('toast--visible');
    }, 2800);
  };

  // Formatear números y gestionar contadores en localStorage
  const formatNumber = (num) => num.toLocaleString('en-US');

  const getCounter = (key, fallback) => {
    const saved = localStorage.getItem(key);
    return saved !== null ? parseInt(saved, 10) : fallback;
  };

  const saveCounter = (key, val) => {
    localStorage.setItem(key, val);
  };

  // Enlazar botones de contador (velas y caricias)
  const initCounterButton = (
    containerSelector,
    btnSelector,
    countSelector,
    defaultKey,
    defaultVal,
    toastMsg,
    onClickExtra
  ) => {
    const counterContainer = document.querySelector(containerSelector);
    if (!counterContainer) return;

    const btn = counterContainer.querySelector(btnSelector);
    const counterValue = counterContainer.querySelector(countSelector);
    if (!btn || !counterValue) return;

    const key = btn.dataset.counterKey || defaultKey;
    const initial = parseInt(btn.dataset.initial || defaultVal, 10);
    let current = getCounter(key, initial);
    counterValue.textContent = formatNumber(current);

    btn.addEventListener('click', () => {
      current++;
      saveCounter(key, current);
      counterValue.textContent = formatNumber(current);
      if (onClickExtra) onClickExtra();
      showToast(toastMsg);
    });
  };

  // Inicializar contadores de inicio, galería y memoria
  initCounterButton(
    '.hero',
    '#btn-caricias',
    '#caricias-count',
    'bruno_caricias',
    116800,
    '🐾 Has enviado una caricia al cielo para Bruno'
  );

  const candleCard = document.querySelector('.candle-card');
  const homeCandleIcon = candleCard ? candleCard.querySelector('#home-candle-icon') : null;
  initCounterButton(
    '.candle-card',
    '#btn-home-candle',
    '#home-candle-count',
    'bruno_luces_inicio',
    482,
    '✨ Has encendido una luz en el parque nacional para Bruno',
    () => {
      if (homeCandleIcon) homeCandleIcon.classList.add('is-lit');
    }
  );

  initCounterButton(
    '.tribute-banner',
    '#btn-gallery-candle',
    '#gallery-candle-count',
    'bruno_velas_galeria',
    142,
    '🕯 Vela encendida en la galería de recuerdos de Bruno'
  );

  initCounterButton(
    '.rainbow-bridge',
    '#btn-memorial-candle',
    '#memorial-candle-count',
    'bruno_velas_memoria',
    1248,
    '🕯 Has encendido una vela eterna en memoria de Bruno'
  );

  // Filtrar historias por categoría
  const filterBar = document.querySelector('.filter-bar');
  const timeline = document.querySelector('.timeline');
  const filterButtons = filterBar ? filterBar.querySelectorAll('.filter-bar__btn[data-filter]') : [];
  const filterableItems = timeline ? timeline.querySelectorAll('[data-category]') : [];

  if (filterButtons.length && filterableItems.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const category = btn.dataset.filter;
        const activeClass = btn.dataset.activeClass || 'filter-bar__btn--active-brown';

        filterButtons.forEach((otherBtn) => {
          otherBtn.classList.remove('filter-bar__btn--active-brown');
        });

        btn.classList.add(activeClass);

        filterableItems.forEach((item) => {
          item.hidden = category !== 'all' && item.dataset.category !== category;
        });
      });
    });
  }

  // Sumar huellitas y guardar favoritos en historias
  const pawButtons = timeline ? timeline.querySelectorAll('.timeline__paw-btn') : [];
  pawButtons.forEach((btn) => {
    const pawCount = btn.querySelector('.js-paw-count');
    if (!pawCount) return;

    const key = btn.dataset.counterKey || 'bruno_paw';
    const initial = parseInt(btn.dataset.initial || '42', 10);
    let current = getCounter(key, initial);
    pawCount.textContent = formatNumber(current);

    btn.addEventListener('click', () => {
      current++;
      saveCounter(key, current);
      pawCount.textContent = formatNumber(current);
      showToast('🐾 Huellita añadida a esta historia de Bruno');
    });
  });

  const storyCta = document.querySelector('.story-cta');
  const btnSaveFavorites = storyCta ? storyCta.querySelector('#btn-save-favorites') : null;
  const saveFavoritesLabel = storyCta ? storyCta.querySelector('#save-favorites-label') : null;

  if (btnSaveFavorites && saveFavoritesLabel) {
    let isSaved = getCounter('bruno_fav_stories', 0) === 1;

    const renderFavState = () => {
      btnSaveFavorites.classList.toggle('is-active', isSaved);
      saveFavoritesLabel.textContent = isSaved
        ? 'Guardado en favoritos familiares ✓'
        : 'Guardar en favoritos familiares';
    };

    renderFavState();

    btnSaveFavorites.addEventListener('click', () => {
      isSaved = !isSaved;
      saveCounter('bruno_fav_stories', isSaved ? 1 : 0);
      renderFavState();
      showToast(
        isSaved
          ? '♥ Historias guardadas en tus favoritos familiares'
          : 'Eliminado de favoritos familiares'
      );
    });
  }

  // Marcar favoritos en galería y dedicatorias
  const galleryGrid = document.querySelector('.gallery-grid');
  const btnFeaturedLike = galleryGrid ? galleryGrid.querySelector('#btn-featured-like') : null;
  if (btnFeaturedLike) {
    btnFeaturedLike.addEventListener('click', () => {
      const isLiked = btnFeaturedLike.classList.toggle('is-liked');
      showToast(
        isLiked
          ? '♥ Has marcado "Paz eterna en mi mirada" como favorito'
          : 'Quitado de favoritos'
      );
    });
  }

  const dedicationsSection = document.querySelector('#dedicatorias');
  const dedicationFavButtons = dedicationsSection
    ? dedicationsSection.querySelectorAll('.js-dedication-fav')
    : [];
  dedicationFavButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const isActive = btn.classList.toggle('is-active');
      showToast(isActive ? '♥ Gracias por honrar esta dedicatoria' : 'Reacción retirada');
    });
  });

  // Abrir, cerrar y gestionar formulario de dedicatorias
  const dedicationsGrid = dedicationsSection
    ? dedicationsSection.querySelector('.dedications__grid')
    : null;
  const btnOpenDedication = dedicationsSection
    ? dedicationsSection.querySelector('#btn-open-dedication')
    : null;
  const dedicationModal = document.querySelector('#dedication-modal');
  const dedicationBackdrop = dedicationModal
    ? dedicationModal.querySelector('#dedication-backdrop')
    : null;
  const btnDedicationClose = dedicationModal
    ? dedicationModal.querySelector('#btn-dedication-close')
    : null;
  const btnCancelDedication = dedicationModal
    ? dedicationModal.querySelector('#btn-cancel-dedication')
    : null;
  const dedicationForm = dedicationModal
    ? dedicationModal.querySelector('#dedication-form')
    : null;
  const dedicationNameInput = dedicationForm
    ? dedicationForm.querySelector('#dedication-name')
    : null;
  const dedicationMessageInput = dedicationForm
    ? dedicationForm.querySelector('#dedication-message')
    : null;

  if (btnOpenDedication && dedicationModal && dedicationForm) {
    const createDedicationCard = (authorName, messageText, cardNumber) => {
      const card = document.createElement('article');
      card.className = 'dedication-card';

      const body = document.createElement('div');
      const icon = document.createElement('span');
      icon.className = 'dedication-card__icon dedication-card__icon--warm';
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = '♥';

      const kicker = document.createElement('span');
      kicker.className = 'dedication-card__kicker dedication-card__kicker--warm';
      kicker.textContent = `DEDICATORIA ${String(cardNumber).padStart(2, '0')}`;

      const title = document.createElement('h3');
      title.className = 'dedication-card__title';
      title.textContent = authorName;

      const quote = document.createElement('blockquote');
      quote.className = 'dedication-card__quote';
      const paragraph = document.createElement('p');
      paragraph.textContent = `«${messageText}»`;
      quote.appendChild(paragraph);

      body.appendChild(icon);
      body.appendChild(kicker);
      body.appendChild(title);
      body.appendChild(quote);

      const footer = document.createElement('footer');
      footer.className = 'dedication-card__footer';
      const note = document.createElement('span');
      note.textContent = 'Con cariño eterno';

      const favBtn = document.createElement('button');
      favBtn.type = 'button';
      favBtn.className = 'dedication-card__fav-btn js-dedication-fav';
      favBtn.setAttribute('aria-label', `Agradecer dedicatoria ${authorName}`);

      const favIcon = document.createElement('span');
      favIcon.setAttribute('aria-hidden', 'true');
      favIcon.textContent = '♡';
      favBtn.appendChild(favIcon);

      favBtn.addEventListener('click', () => {
        const isActive = favBtn.classList.toggle('is-active');
        showToast(isActive ? '♥ Gracias por honrar esta dedicatoria' : 'Reacción retirada');
      });

      footer.appendChild(note);
      footer.appendChild(favBtn);
      card.appendChild(body);
      card.appendChild(footer);

      return card;
    };

    const openDedicationModal = () => {
      dedicationModal.classList.add('lightbox--open');
      dedicationModal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('has-lightbox-open');
      if (dedicationNameInput) dedicationNameInput.focus();
    };

    const closeDedicationModal = () => {
      dedicationModal.classList.remove('lightbox--open');
      dedicationModal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('has-lightbox-open');
      btnOpenDedication.focus();
    };

    btnOpenDedication.addEventListener('click', openDedicationModal);
    if (btnDedicationClose) btnDedicationClose.addEventListener('click', closeDedicationModal);
    if (btnCancelDedication) btnCancelDedication.addEventListener('click', closeDedicationModal);
    if (dedicationBackdrop) dedicationBackdrop.addEventListener('click', closeDedicationModal);

    dedicationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const authorName = dedicationNameInput ? dedicationNameInput.value.trim() : '';
      const messageText = dedicationMessageInput ? dedicationMessageInput.value.trim() : '';

      if (!authorName || !messageText) {
        showToast('Completa tu nombre y tu dedicatoria');
        return;
      }

      if (dedicationsGrid) {
        const existingCards = dedicationsGrid.querySelectorAll('.dedication-card');
        const newCard = createDedicationCard(authorName, messageText, existingCards.length + 1);
        dedicationsGrid.appendChild(newCard);
      }

      dedicationForm.reset();
      closeDedicationModal();
      showToast('♥ Dedicatoria añadida al memorial de Bruno');
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && dedicationModal.classList.contains('lightbox--open')) {
        closeDedicationModal();
      }
    });
  }

  // Abrir y cerrar lightbox en la galería
  const lightbox = document.querySelector('#lightbox');
  const lightboxImg = lightbox ? lightbox.querySelector('#lightbox-img') : null;
  const lightboxTitle = lightbox ? lightbox.querySelector('#lightbox-title') : null;
  const lightboxText = lightbox ? lightbox.querySelector('#lightbox-text') : null;
  const btnLightboxClose = lightbox ? lightbox.querySelector('#btn-lightbox-close') : null;
  const btnLightboxPrev = lightbox ? lightbox.querySelector('#btn-lightbox-prev') : null;
  const btnLightboxNext = lightbox ? lightbox.querySelector('#btn-lightbox-next') : null;
  const lightboxBackdrop = lightbox ? lightbox.querySelector('#lightbox-backdrop') : null;
  const galleryCards = galleryGrid ? Array.from(galleryGrid.querySelectorAll('.gallery-card')) : [];

  if (lightbox && lightboxImg && galleryCards.length) {
    let currentIndex = 0;

    const showLightboxImage = (index) => {
      currentIndex = (index + galleryCards.length) % galleryCards.length;
      const card = galleryCards[currentIndex];
      const img = card.querySelector('.gallery-card__img');
      const title = card.querySelector('.gallery-card__title');
      const text = card.querySelector('.gallery-card__text');

      if (!img) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      if (lightboxTitle && title) lightboxTitle.textContent = title.textContent;
      if (lightboxText && text) lightboxText.textContent = text.textContent.trim();
    };

    const openLightbox = (index) => {
      showLightboxImage(index);
      lightbox.classList.add('lightbox--open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('has-lightbox-open');
    };

    const closeLightbox = () => {
      lightbox.classList.remove('lightbox--open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('has-lightbox-open');
    };

    galleryCards.forEach((card, index) => {
      const media = card.querySelector('.gallery-card__media');
      if (!media) return;

      media.addEventListener('click', () => {
        openLightbox(index);
      });
    });

    if (btnLightboxClose) {
      btnLightboxClose.addEventListener('click', closeLightbox);
    }

    if (lightboxBackdrop) {
      lightboxBackdrop.addEventListener('click', closeLightbox);
    }

    if (btnLightboxPrev) {
      btnLightboxPrev.addEventListener('click', () => {
        showLightboxImage(currentIndex - 1);
      });
    }

    if (btnLightboxNext) {
      btnLightboxNext.addEventListener('click', () => {
        showLightboxImage(currentIndex + 1);
      });
    }

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('lightbox--open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showLightboxImage(currentIndex - 1);
      if (e.key === 'ArrowRight') showLightboxImage(currentIndex + 1);
    });
  }
})();
