const cardTemplate = document.querySelector("#card-template");
const footerTemplate = document.querySelector("#footer-template");
const overlayRoot = document.querySelector(".app-overlays");
const overlayScreens = [...document.querySelectorAll("[data-overlay]")];
const galleryImages = [
  "assets/images/profile-main.webp",
  "assets/images/profile-thumb-1.webp",
  "assets/images/profile-thumb-2.webp",
  "assets/images/profile-thumb-3.webp",
];
let galleryIndex = 0;
let lastMainHash = "#home";
let lockedScrollY = 0;
const phoneNumber = "+7 999 999-99-99";

const categoryConfig = {
  "#home": {
    key: "home",
    title: "Проститутки в Донецке",
    badge: "Индивидуалка",
  },
  "#individuals": {
    key: "individuals",
    title: "Индивидуалки в Донецке",
    badge: "Индивидуалка",
  },
  "#agencies": {
    key: "agencies",
    title: "Салоны в Донецке",
    badge: "Агенство",
  },
  "#massage": {
    key: "massage",
    title: "Массаж в Донецке",
    badge: "Массаж",
  },
};
const catalogHashes = Object.keys(categoryConfig);
const accountHashes = ["#account", "#account-profile", "#account-add"];
const accountOverlays = ["balance", "photo-check"];
const overlayHashes = ["#gallery", "#params", "#complaint", "#login", "#register", "#balance", "#photo-check"];
const accountSelectOptions = {
  profileType: ["Индивидуалка", "Агентство", "Массаж"],
  bodyType: ["Выберите", "Стройное", "Спортивное", "Полное"],
  hairColor: ["Выберите", "Брюнетка", "Шатенка", "Рыжая", "Русая", "Блондинка"],
  appearance: ["Выберите", "Европейская", "Азиатская", "Африканская", "Кавказская", "Латиноамериканская"],
  grooming: ["Выберите", "Полная депиляция", "Аккуратная стрижка", "Без стрижки"],
  district: [
    "Выберите",
    "Будённовский район",
    "Ворошиловский район",
    "Калининский район",
    "Киевский район",
    "Кировский район",
    "Куйбышевский район",
    "Ленинский район",
    "Петровский район",
    "Пролетарский район",
  ],
};

const params = [
  ["Город", "Донецк"],
  ["Возраст", "21"],
  ["Грудь", "3"],
  ["Рост", "165"],
  ["Вес", "58"],
  ["Интимная стрижка", "Полная депиляция"],
  ["Телосложение", "Спортивное"],
  ["Внешность", "Европейская"],
  ["Цвет волос", "Брюнетка"],
];

const services = [
  {
    title: "Секс",
    items: [
      ["Секс классический"],
      ["Секс анальный", "+3000 ₽"],
      ["Секс групповой", "+3000 ₽"],
      ["Услуги семейной паре"],
      ["Минет в презервативе"],
      ["Минет без резинки"],
      ["Минет в машине"],
      ["Кунилингус", "+3000 ₽"],
      ["Игрушки"],
      ["Окончание в рот"],
      ["Окончание на лицо"],
      ["Окончание на грудь"],
    ],
  },
  {
    title: "Стриптиз",
    items: [
      ["Стриптиз профи", "+3000 ₽"],
      ["Стриптиз не профи"],
      ["Массаж классический", "+3000 ₽"],
      ["Массаж профессиональный"],
      ["Массаж раслабляющий"],
      ["Массаж тайский"],
      ["Массаж урологический", "+3000 ₽"],
      ["Массаж точечный"],
      ["Массаж эротический"],
      ["Массажный стол"],
    ],
  },
  {
    title: "Экстрим",
    items: [
      ["Страпон", "", true],
      ["Анилингус делаю", "", true],
      ["Золотой дождь выдача", "", true],
      ["Золотой дождь прием", "", true],
      ["Копро выдача", "", true],
      ["Фистинг анальный", "", true],
      ["Фистинг классический", "", true],
      ["Ролевые игры", "", true],
      ["Фото/видео съемка", "", true],
      ["Эскорт", "", true],
    ],
  },
  {
    title: "Садо-мазо",
    items: [
      ["Бондаж", "", true],
      ["Госпожа", "", true],
      ["Рабыня", "", true],
      ["Игры", "", true],
      ["Легкая доминация", "", true],
      ["Порка", "", true],
      ["Фетиш", "", true],
      ["Трамплинг", "", true],
    ],
  },
];

function hydrateCards() {
  document.querySelectorAll(".escort-card").forEach((card) => {
    card.append(cardTemplate.content.cloneNode(true));
    card.addEventListener("click", (event) => {
      if (event.target.closest("button, .telegram")) return;
      location.hash = "profile";
    });
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") location.hash = "profile";
    });
  });
}

function hydrateFooters() {
  document.querySelectorAll(".footer").forEach((footer) => {
    footer.append(footerTemplate.content.cloneNode(true));
  });
}

function hydrateParams() {
  document.querySelectorAll(".params-grid").forEach((grid) => {
    params.forEach(([name, value]) => {
      const row = document.createElement("div");
      row.className = "param-row";
      row.innerHTML = `<span>${name}</span><span>${value}</span>`;
      grid.append(row);
    });
  });
}

function hydrateServices() {
  document.querySelectorAll(".services-grid").forEach((grid) => {
    services.forEach((group) => {
      const section = document.createElement("section");
      section.className = "service-group";
      section.innerHTML = `<h3>${group.title}</h3>`;
      const list = document.createElement("ul");
      group.items.forEach(([name, price, disabled]) => {
        const item = document.createElement("li");
        item.className = disabled ? "disabled" : "";
        const iconSrc = disabled ? "assets/icons/no.svg" : "assets/icons/check.svg";
        item.innerHTML = `<img class="icon service-icon" src="${iconSrc}" alt="" /><span>${name}${price ? ` <small>${price}</small>` : ""}</span>`;
        list.append(item);
      });
      section.append(list);
      grid.append(section);
    });
  });
}

function hydrateAccountSelects() {
  document.querySelectorAll("select[data-select]").forEach((select) => {
    const options = accountSelectOptions[select.dataset.select] || ["Выберите"];
    select.innerHTML = options.map((option) => `<option value="${option}">${option}</option>`).join("");
  });
}

function syncRoute() {
  const hash = location.hash || "#home";
  const overlayName = overlayHashes.includes(hash) ? hash.slice(1) : "";
  const isFavorites = hash === "#favorites";
  const isAccountOverlay = accountOverlays.includes(overlayName);
  const activeAccountHash = accountHashes.includes(hash)
    ? hash
    : isAccountOverlay && accountHashes.includes(lastMainHash)
      ? lastMainHash
      : isAccountOverlay
        ? "#account"
        : "";
  const isAccount = Boolean(activeAccountHash);
  const activeAccountPage = activeAccountHash === "#account-profile" ? "profile" : activeAccountHash === "#account-add" ? "add" : "home";
  const isCatalog = catalogHashes.includes(hash);

  if (isCatalog || hash === "#profile" || hash === "#favorites" || accountHashes.includes(hash)) {
    lastMainHash = hash;
  }

  const isProfile = hash === "#profile" || (overlayName && lastMainHash === "#profile");
  const isHome = !isProfile && !isFavorites && !isAccount;
  document.querySelectorAll(".page-home").forEach((page) => page.classList.toggle("is-active", isHome));
  document.querySelectorAll(".page-profile").forEach((page) => page.classList.toggle("is-active", isProfile));
  document.querySelectorAll(".page-favorites").forEach((page) => page.classList.toggle("is-active", isFavorites));
  document.querySelectorAll(".page-account").forEach((page) => {
    page.classList.toggle("is-active", isAccount && page.dataset.accountPage === activeAccountPage);
  });
  syncCategory(hash);
  syncOverlay(overlayName);
  syncBottomMenu(hash, isAccount);
  updateMobileScale();

  if (!overlayName) {
    window.scrollTo(0, 0);
  }
}

function syncBottomMenu(hash, isAccount = false) {
  const activeHash = hash === "#favorites" || hash === "#login" || hash === "#register" || isAccount || hash === "#params" ? hash : "#home";
  document.querySelectorAll(".bottom-menu a").forEach((link) => {
    const href = link.getAttribute("href");
    const isActive = href === activeHash || ((activeHash === "#register" || isAccount) && href === "#login");
    link.classList.toggle("is-active", isActive);
  });
}

function syncCategory(hash) {
  const effectiveHash = catalogHashes.includes(hash) ? hash : catalogHashes.includes(lastMainHash) ? lastMainHash : "#home";
  const category = categoryConfig[effectiveHash] || categoryConfig["#home"];
  const isCategoryRoute = category.key !== "home";
  const showActiveCategory = catalogHashes.includes(hash);

  document.body.dataset.category = category.key;
  document.body.classList.toggle("catalog-category", isCategoryRoute);

  document.querySelectorAll("[data-category-heading]").forEach((heading) => {
    heading.textContent = category.title;
  });
  document.querySelectorAll("[data-category-link]").forEach((link) => {
    link.classList.toggle("is-active", showActiveCategory && link.dataset.categoryLink === category.key);
  });
  document.querySelectorAll(".page-home .badge-red").forEach((badge) => {
    badge.textContent = category.badge;
  });
}

function syncOverlay(name) {
  const hasOverlay = Boolean(name);
  const isDesktop = window.matchMedia("(min-width: 768px)").matches;
  const isAuth = name === "login" || name === "register";
  const isComplaint = name === "complaint";
  const isAccountDialog = accountOverlays.includes(name);
  const shouldLockPage = name === "gallery" || name === "params" || isComplaint || isAccountDialog || (isDesktop && isAuth);
  overlayRoot?.classList.toggle("is-open", hasOverlay);
  overlayRoot?.setAttribute("aria-hidden", hasOverlay ? "false" : "true");
  setPageLock(shouldLockPage);
  document.body.classList.toggle("overlay-gallery", name === "gallery");
  document.body.classList.toggle("overlay-params", name === "params");
  document.body.classList.toggle("overlay-complaint", isComplaint);
  document.body.classList.toggle("overlay-auth", isAuth);
  document.body.classList.toggle("overlay-account-dialog", isAccountDialog);
  document.body.classList.toggle("account-route", accountHashes.includes(location.hash) || isAccountDialog);
  document.body.classList.toggle("profile-route", location.hash === "#profile" || (name === "gallery" && lastMainHash === "#profile"));
  document.body.classList.remove("overlay-favorites");

  overlayScreens.forEach((screen) => {
    screen.classList.toggle("is-active", screen.dataset.overlay === name);
  });

  if (name === "gallery") {
    renderGallery();
  }
}

function setPageLock(locked) {
  const isLocked = document.body.classList.contains("modal-open");
  if (locked && !isLocked) {
    lockedScrollY = window.scrollY || 0;
    document.body.style.top = `-${lockedScrollY}px`;
    document.body.classList.add("modal-open");
    return;
  }

  if (!locked && isLocked) {
    document.body.classList.remove("modal-open");
    document.body.style.top = "";
    window.scrollTo(0, lockedScrollY);
  }
}

function closeOverlay() {
  if (document.body.classList.contains("overlay-gallery")) {
    location.hash = "#profile";
    return;
  }
  if (document.body.classList.contains("overlay-account-dialog") && !accountHashes.includes(lastMainHash)) {
    location.hash = "#account";
    return;
  }
  location.hash = lastMainHash;
}

function renderGallery() {
  const image = document.querySelector("[data-gallery-image]");
  const counter = document.querySelector("[data-gallery-counter]");
  if (!image) return;

  galleryIndex = (galleryIndex + galleryImages.length) % galleryImages.length;
  image.src = galleryImages[galleryIndex];
  if (counter) {
    counter.textContent = `${galleryIndex + 1} / ${galleryImages.length}`;
  }
  document.querySelectorAll("[data-gallery-index]").forEach((button) => {
    button.classList.toggle("is-active", Number(button.dataset.galleryIndex) === galleryIndex);
  });
}

function initOverlays() {
  document.querySelectorAll("[data-gallery-open]").forEach((trigger) => {
    trigger.setAttribute("tabindex", trigger.getAttribute("tabindex") || "0");
    trigger.addEventListener("click", (event) => {
      if (event.target.closest("[data-overlay-close]")) return;
      if (trigger.dataset.swiping === "true") return;
      location.hash = "gallery";
    });
    trigger.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        location.hash = "gallery";
      }
    });
  });

  document.querySelectorAll("[data-overlay-close]").forEach((button) => {
    button.addEventListener("click", closeOverlay);
  });

  overlayScreens.forEach((screen) => {
    screen.addEventListener("click", (event) => {
      if (event.target === screen && screen.dataset.overlay !== "gallery") {
        closeOverlay();
      }
    });
  });

  document.querySelector("[data-gallery-prev]")?.addEventListener("click", () => {
    galleryIndex -= 1;
    renderGallery();
  });

  document.querySelector("[data-gallery-next]")?.addEventListener("click", () => {
    galleryIndex += 1;
    renderGallery();
  });

  document.querySelectorAll("[data-gallery-index]").forEach((button) => {
    button.addEventListener("click", () => {
      galleryIndex = Number(button.dataset.galleryIndex);
      renderGallery();
    });
  });

  window.addEventListener("keydown", (event) => {
    if (!overlayRoot?.classList.contains("is-open")) return;
    if (event.key === "Escape") closeOverlay();
    if (!document.body.classList.contains("overlay-gallery")) return;
    if (event.key === "ArrowLeft") {
      galleryIndex -= 1;
      renderGallery();
    }
    if (event.key === "ArrowRight") {
      galleryIndex += 1;
      renderGallery();
    }
  });

  const gallerySurface = document.querySelector(".gallery-modal");
  let gallerySwipe = null;
  gallerySurface?.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button, a")) return;
    gallerySwipe = {
      startX: event.clientX,
      startY: event.clientY,
    };
    gallerySurface.setPointerCapture?.(event.pointerId);
  });
  gallerySurface?.addEventListener("pointermove", (event) => {
    if (!gallerySwipe) return;
    const dx = event.clientX - gallerySwipe.startX;
    const dy = event.clientY - gallerySwipe.startY;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 8) {
      event.preventDefault();
    }
  });
  const finishGallerySwipe = (event) => {
    if (!gallerySwipe) return;
    const dx = event.clientX - gallerySwipe.startX;
    const dy = event.clientY - gallerySwipe.startY;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
      galleryIndex += dx < 0 ? 1 : -1;
      renderGallery();
    }
    gallerySwipe = null;
    try {
      gallerySurface.releasePointerCapture?.(event.pointerId);
    } catch (_) {}
  };
  gallerySurface?.addEventListener("pointerup", finishGallerySwipe);
  gallerySurface?.addEventListener("pointercancel", () => {
    gallerySwipe = null;
  });

  window.addEventListener("resize", () => {
    const activeOverlay = overlayScreens.find((screen) => screen.classList.contains("is-active"))?.dataset.overlay;
    if (activeOverlay) syncOverlay(activeOverlay);
  });
}

function initPhoneReveal() {
  document.querySelectorAll("[data-phone-reveal]").forEach((button) => {
    button.addEventListener("click", () => {
      const text = button.querySelector("[data-phone-text]");
      button.classList.add("is-revealed");
      if (text) text.textContent = phoneNumber;
    });
  });
}

function initFavoriteToggles() {
  document.querySelectorAll("[data-favorite-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      button.classList.toggle("is-added");
      const text = button.querySelector("[data-favorite-text]");
      if (text) {
        text.textContent = button.classList.contains("is-added") ? "Добавлено в избранное" : "Добавить в избранное";
      }
    });
  });
}

function initAuthFlow() {
  const loginButton = document.querySelector("[data-login-submit]");
  const enterAccount = () => {
    location.hash = "account";
  };
  loginButton?.addEventListener("click", enterAccount);
  loginButton?.closest("form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    enterAccount();
  });
}

function initAccountFlow() {
  document.querySelectorAll("[data-account-home]").forEach((button) => {
    button.addEventListener("click", () => {
      location.hash = "account";
    });
  });

  document.querySelectorAll("[data-account-profile]").forEach((button) => {
    button.addEventListener("click", () => {
      location.hash = "account-profile";
    });
  });

  document.querySelectorAll("[data-account-add]").forEach((button) => {
    button.addEventListener("click", () => {
      location.hash = "account-add";
    });
  });

  document.querySelectorAll("[data-balance-open]").forEach((button) => {
    button.addEventListener("click", () => {
      location.hash = "balance";
    });
  });

  document.querySelectorAll("[data-photo-check-open]").forEach((button) => {
    button.addEventListener("click", () => {
      location.hash = "photo-check";
    });
  });

  document.querySelectorAll("[data-logout]").forEach((button) => {
    button.addEventListener("click", () => {
      location.hash = "home";
    });
  });
}

function initOwnerProfileLocks() {
  document.querySelectorAll(".profile-edit-form input[type='tel']").forEach((input) => {
    input.readOnly = true;
    input.setAttribute("aria-readonly", "true");
    input.closest("label")?.classList.add("is-readonly-field");
  });
}

function initAccountStatusConfirm() {
  document.querySelectorAll(".account-status-row input").forEach((input) => {
    if (input.dataset.confirmReady === "true") return;
    input.dataset.confirmReady = "true";
    input.addEventListener("change", () => {
      const nextChecked = input.checked;
      const action = nextChecked ? "включить" : "выключить";
      if (!window.confirm(`Подтвердите действие: ${action} анкету?`)) {
        input.checked = !nextChecked;
      }
    });
  });
}

function initMapPickers() {
  document.querySelectorAll(".account-form-map.interactive-map").forEach((iframe, index) => {
    if (iframe.closest(".map-picker")) return;

    const picker = document.createElement("div");
    picker.className = "map-picker";
    picker.dataset.mapPicker = String(index);
    iframe.before(picker);
    picker.append(iframe);

    const marker = document.createElement("button");
    marker.className = "map-picker-marker";
    marker.type = "button";
    marker.setAttribute("aria-label", "Примерная точка встречи");

    const hint = document.createElement("div");
    hint.className = "map-picker-hint";
    hint.textContent = "Кликните по карте, чтобы поставить примерную точку";

    const coords = document.createElement("input");
    coords.type = "hidden";
    coords.name = "approxLocation";
    coords.value = "50,50";

    picker.append(marker, hint, coords);

    const setPoint = (x, y) => {
      const left = Math.max(5, Math.min(95, x));
      const top = Math.max(5, Math.min(95, y));
      marker.style.left = `${left}%`;
      marker.style.top = `${top}%`;
      coords.value = `${left.toFixed(1)},${top.toFixed(1)}`;
      hint.textContent = "Примерная точка установлена";
      picker.classList.add("has-point");
    };

    setPoint(49, 43);

    picker.addEventListener("click", (event) => {
      if (event.target === marker) return;
      const rect = picker.getBoundingClientRect();
      setPoint(((event.clientX - rect.left) / rect.width) * 100, ((event.clientY - rect.top) / rect.height) * 100);
    });
  });
}

function initAdPhotoGalleries() {
  document.querySelectorAll(".account-add-panel, .mobile-account-add").forEach((scope, scopeIndex) => {
    const grid = scope.querySelector(".account-photo-grid");
    const addButton = scope.querySelector(".add-photo-drop, .add-photo-link");
    if (!grid || grid.dataset.galleryReady === "true") return;
    grid.dataset.galleryReady = "true";

    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.multiple = true;
    input.hidden = true;
    scope.append(input);

    const photos = [...grid.querySelectorAll("img")].map((img, index) => ({
      id: `initial-${scopeIndex}-${index}`,
      src: img.getAttribute("src"),
    }));
    let photoDrag = null;

    const movePhoto = (from, to) => {
      if (Number.isNaN(from) || Number.isNaN(to) || from === to || !photos[from] || !photos[to]) return;
      const [moved] = photos.splice(from, 1);
      photos.splice(to, 0, moved);
      render();
    };

    const startPhotoDrag = (figure, index, clientX, clientY) => {
      if (photoDrag) return;
      photoDrag = {
        figure,
        from: index,
        startX: clientX,
        startY: clientY,
        moved: false,
      };
      figure.classList.add("is-dragging");
    };

    const updatePhotoDrag = (figure, clientX, clientY) => {
      if (!photoDrag || photoDrag.figure !== figure) return;
      const dx = clientX - photoDrag.startX;
      const dy = clientY - photoDrag.startY;
      if (Math.abs(dx) + Math.abs(dy) > 8) photoDrag.moved = true;
      if (photoDrag.moved) {
        figure.style.transform = `translate(${dx}px, ${dy}px) scale(0.98)`;
      }
    };

    const finishPhotoDrag = (figure, clientX, clientY) => {
      if (!photoDrag || photoDrag.figure !== figure) return;
      const previousPointerEvents = figure.style.pointerEvents;
      figure.style.pointerEvents = "none";
      const dropFigure = document.elementFromPoint(clientX, clientY)?.closest(".account-photo-grid figure");
      figure.style.pointerEvents = previousPointerEvents;
      let to = Number(dropFigure?.dataset.index);
      if (Number.isNaN(to)) {
        const figures = [...grid.querySelectorAll("figure")].filter((item) => item !== figure);
        const closest = figures.reduce((best, item) => {
          const rect = item.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          const distance = Math.hypot(centerX - clientX, centerY - clientY);
          return !best || distance < best.distance ? { item, distance } : best;
        }, null);
        to = Number(closest?.item.dataset.index);
      }
      const from = photoDrag.from;
      const moved = photoDrag.moved;
      figure.classList.remove("is-dragging");
      figure.style.transform = "";
      photoDrag = null;
      if (moved) movePhoto(from, to);
    };

    const cancelPhotoDrag = (figure) => {
      if (!photoDrag || photoDrag.figure !== figure) return;
      figure.classList.remove("is-dragging");
      figure.style.transform = "";
      photoDrag = null;
    };

    const render = () => {
      grid.innerHTML = "";
      photos.forEach((photo, index) => {
        const figure = document.createElement("figure");
        figure.draggable = false;
        figure.dataset.index = String(index);
        figure.dataset.photoId = photo.id;
        figure.innerHTML = `<img src="${photo.src}" alt="" />${index === 0 ? "<span>Основное фото</span>" : ""}<button type="button" aria-label="Удалить">×</button>`;
        figure.querySelector("button").addEventListener("click", () => {
          photos.splice(index, 1);
          render();
        });
        figure.addEventListener("pointerdown", (event) => {
          if (event.target.closest("button")) return;
          event.preventDefault();
          startPhotoDrag(figure, index, event.clientX, event.clientY);
          figure.setPointerCapture?.(event.pointerId);
          const onPointerMove = (moveEvent) => {
            if (!photoDrag || photoDrag.figure !== figure) return;
            moveEvent.preventDefault();
            updatePhotoDrag(figure, moveEvent.clientX, moveEvent.clientY);
          };
          const onPointerUp = (upEvent) => {
            finishPhotoDrag(figure, upEvent.clientX, upEvent.clientY);
            figure.releasePointerCapture?.(upEvent.pointerId);
            document.removeEventListener("pointermove", onPointerMove);
            document.removeEventListener("pointerup", onPointerUp);
            document.removeEventListener("pointercancel", onPointerCancel);
          };
          const onPointerCancel = () => {
            cancelPhotoDrag(figure);
            document.removeEventListener("pointermove", onPointerMove);
            document.removeEventListener("pointerup", onPointerUp);
            document.removeEventListener("pointercancel", onPointerCancel);
          };
          document.addEventListener("pointermove", onPointerMove, { passive: false });
          document.addEventListener("pointerup", onPointerUp);
          document.addEventListener("pointercancel", onPointerCancel);
        });
        figure.addEventListener("pointermove", (event) => {
          if (!photoDrag || photoDrag.figure !== figure) return;
          event.preventDefault();
          updatePhotoDrag(figure, event.clientX, event.clientY);
        });
        figure.addEventListener("pointerup", (event) => {
          finishPhotoDrag(figure, event.clientX, event.clientY);
          figure.releasePointerCapture?.(event.pointerId);
        });
        figure.addEventListener("pointercancel", () => {
          cancelPhotoDrag(figure);
        });
        figure.addEventListener("mousedown", (event) => {
          if (event.target.closest("button") || photoDrag) return;
          event.preventDefault();
          startPhotoDrag(figure, index, event.clientX, event.clientY);
          const onMove = (moveEvent) => {
            moveEvent.preventDefault();
            updatePhotoDrag(figure, moveEvent.clientX, moveEvent.clientY);
          };
          const onUp = (upEvent) => {
            finishPhotoDrag(figure, upEvent.clientX, upEvent.clientY);
            document.removeEventListener("mousemove", onMove);
            document.removeEventListener("mouseup", onUp);
          };
          document.addEventListener("mousemove", onMove);
          document.addEventListener("mouseup", onUp);
        });
        figure.addEventListener("touchstart", (event) => {
          if (event.target.closest("button") || photoDrag) return;
          const touch = event.touches[0];
          if (!touch) return;
          startPhotoDrag(figure, index, touch.clientX, touch.clientY);
        }, { passive: true });
        figure.addEventListener("touchmove", (event) => {
          if (!photoDrag || photoDrag.figure !== figure) return;
          const touch = event.touches[0];
          if (!touch) return;
          event.preventDefault();
          updatePhotoDrag(figure, touch.clientX, touch.clientY);
        }, { passive: false });
        figure.addEventListener("touchend", (event) => {
          if (!photoDrag || photoDrag.figure !== figure) return;
          const touch = event.changedTouches[0];
          if (!touch) {
            cancelPhotoDrag(figure);
            return;
          }
          finishPhotoDrag(figure, touch.clientX, touch.clientY);
        });
        grid.append(figure);
      });
    };

    const addFiles = (files) => {
      [...files].filter((file) => file.type.startsWith("image/")).forEach((file) => {
        photos.push({
          id: `${file.name}-${file.lastModified}-${Math.random().toString(36).slice(2)}`,
          src: URL.createObjectURL(file),
        });
      });
      render();
    };

    addButton?.addEventListener("click", () => input.click());
    addButton?.addEventListener("dragover", (event) => {
      event.preventDefault();
    });
    addButton?.addEventListener("drop", (event) => {
      event.preventDefault();
      addFiles(event.dataTransfer?.files || []);
    });
    input.addEventListener("change", () => {
      addFiles(input.files || []);
      input.value = "";
    });

    render();
  });
}

function initAdServiceExtras() {
  const updateToggle = (toggle) => {
    if (toggle.classList.contains("ad-exit-toggle")) return;
    const input = toggle.querySelector("input");
    let extra = toggle.nextElementSibling?.classList.contains("dynamic-extra") ? toggle.nextElementSibling : null;
    if (input?.checked) {
      if (!extra) {
        extra = document.createElement("label");
        extra.className = "service-extra dynamic-extra";
        extra.innerHTML = `<span>Доплата (если есть)</span><input inputmode="numeric" placeholder="0000 ₽" />`;
        toggle.after(extra);
      }
      extra.hidden = false;
    } else if (extra) {
      extra.hidden = true;
    }
  };

  document.querySelectorAll(".account-ad-form .ad-toggle").forEach((toggle) => {
    updateToggle(toggle);
    toggle.querySelector("input")?.addEventListener("change", () => updateToggle(toggle));
  });
}

function initExitPriceToggle() {
  document.querySelectorAll(".account-ad-form .ad-exit-toggle").forEach((toggle) => {
    const input = toggle.querySelector("input");
    const block = toggle.nextElementSibling?.classList.contains("ad-exit-price-block")
      ? toggle.nextElementSibling
      : toggle.parentElement?.querySelector(".ad-exit-price-block");
    if (!input || !block) return;

    const update = () => {
      block.hidden = !input.checked;
    };

    update();
    input.addEventListener("change", update);
  });
}

function initMobileSliders() {
  document.querySelectorAll("[data-slider]").forEach((slider) => {
    const track = slider.querySelector(".mobile-slider-track");
    const dots = [...slider.querySelectorAll(".dots span")];
    const slides = slider.querySelectorAll(".mobile-slide");
    if (!track || slides.length < 2) return;

    let current = 0;
    let startX = 0;
    let deltaX = 0;
    const step = 335;

    const render = () => {
      track.style.transform = `translateX(${-current * step}px)`;
      dots.forEach((dot, index) => dot.classList.toggle("is-active", index === current));
    };

    slider.addEventListener("pointerdown", (event) => {
      startX = event.clientX;
      deltaX = 0;
      track.style.transition = "none";
      slider.setPointerCapture(event.pointerId);
    });

    slider.addEventListener("pointermove", (event) => {
      if (!startX) return;
      deltaX = event.clientX - startX;
      slider.dataset.swiping = Math.abs(deltaX) > 12 ? "true" : "false";
      track.style.transform = `translateX(${-(current * step) + deltaX}px)`;
    });

    const finishSwipe = (event) => {
      if (!startX) return;
      track.style.transition = "";
      if (deltaX < -42) current = Math.min(current + 1, slides.length - 1);
      if (deltaX > 42) current = Math.max(current - 1, 0);
      startX = 0;
      deltaX = 0;
      setTimeout(() => {
        slider.dataset.swiping = "false";
      }, 80);
      try {
        slider.releasePointerCapture(event.pointerId);
      } catch (_) {}
      render();
    };

    slider.addEventListener("pointerup", finishSwipe);
    slider.addEventListener("pointercancel", finishSwipe);
    render();
  });
}

function updateMobileScale() {
  const mobileShell = document.querySelector(".mobile-shell");
  const mobileScale = document.querySelector(".mobile-scale");
  if (!mobileShell || !mobileScale) return;

  if (window.innerWidth > 767) {
    document.documentElement.style.setProperty("--scale", "1");
    mobileShell.style.height = "";
    return;
  }

  const scale = window.innerWidth / 360;
  document.documentElement.style.setProperty("--scale", String(scale));
  const fitHeight = () => {
    mobileShell.style.height = `${Math.ceil(mobileScale.getBoundingClientRect().height)}px`;
  };
  fitHeight();
  requestAnimationFrame(fitHeight);
  window.setTimeout(fitHeight, 80);
}

hydrateCards();
hydrateFooters();
hydrateParams();
hydrateServices();
hydrateAccountSelects();
initMobileSliders();
initOverlays();
initPhoneReveal();
initFavoriteToggles();
initAuthFlow();
initAccountFlow();
initOwnerProfileLocks();
initAccountStatusConfirm();
initMapPickers();
initAdPhotoGalleries();
initAdServiceExtras();
initExitPriceToggle();
updateMobileScale();
syncRoute();
window.addEventListener("hashchange", syncRoute);
window.addEventListener("resize", updateMobileScale);
