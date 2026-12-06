/* ==========================================================================
   DOCE ELENA CONFEITARIA — PRELOADER DA ELENA, COOKIE INTERATIVO,
   VITRINE FULLSCREEN DO VÍDEO & CHECKOUT MERCADO LIVRE/SHOPEE COM PIX
   ========================================================================== */

const WHATSAPP_NUMBER = "5524993176270";
const PIX_RANDOM_KEY = "602f1934-d35a-4e4a-97e1-3cf535231e02";
const MERCHANT_NAME = "DOCE ELENA CONFEITARIA";
const MERCHANT_CITY = "RIO DE JANEIRO";

const COOKIES_DATA = [
  {
    id: "lenita",
    name: "Clássico da vovó Lenita",
    shortDesc: "Receita tradicional com textura macia, gotas de chocolate selecionadas e sabor de casa de vó.",
    price: 9.90,
    stackedImg: "Lenita.png",
    topImg: "lenitatop.png"
  },
  {
    id: "velvet",
    name: "Elena Velvet",
    shortDesc: "Cookie red velvet com pedaços de chocolate branco e recheio super cremoso de cream cheese.",
    price: 13.90,
    stackedImg: "ElenaV.png",
    topImg: "elenatop.png"
  },
  {
    id: "chocolatudo",
    name: "Chocolatudo do Bê",
    shortDesc: "Massa com chocolate ao leite, pedaços de chocolate branco e recheio cremoso irresistível.",
    price: 17.90,
    stackedImg: "be.png",
    topImg: "betop.png"
  },
  {
    id: "papai",
    name: "Favorito do Papai",
    shortDesc: "Cookie de chocolate bem chocolatudo com bastante amendoim, crocante por fora e macio por dentro.",
    price: 16.90,
    stackedImg: "papai.png",
    topImg: "papaitop.png"
  }
];

/* ==========================================================================
   UTILITÁRIO: TOAST DE FEEDBACK
   ========================================================================== */
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast-banner");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
}

/* ==========================================================================
   1. TELA DE CARREGAMENTO PRÉ-SITE — HISTÓRIA ANIMADA DA ELENA
   ========================================================================== */
function initElenaPreloader() {
  const preloader = document.getElementById("preloader");
  const scenes = Array.from(document.querySelectorAll(".elena-scene"));
  const captionEl = document.getElementById("preloader-caption");
  const barFill = document.getElementById("preloader-bar-fill");
  const percentEl = document.getElementById("preloader-percent");

  const captions = [
    "Elena está preparando os ingredientes frescos...",
    "Elena está misturando a massa com muito carinho...",
    "Elena acabou de colocar os cookies no forno...",
    "Os cookies ficaram prontos e quentinhos!",
    "Tudo embalado no saquinho da Doce Elena!"
  ];

  // Pré-carrega todas as imagens reais do site em segundo plano
  const assetsToPreload = [
    "logo.png", "Hero1.png", "Hero2.png", "hero3.png",
    "Lenita.png", "lenitatop.png", "ElenaV.png", "elenatop.png",
    "be.png", "betop.png", "papai.png", "papaitop.png",
    "amendoim1.png", "amendoim2.png", "amendoim3.png",
    "branco1.png", "branco2.png", "chocolate1.png", "chocolate2.png", "chocolate3.png"
  ];

  let assetsDone = 0;
  assetsToPreload.forEach((src) => {
    const img = new Image();
    img.onload = img.onerror = () => {
      assetsDone++;
    };
    img.src = src;
  });

  let progress = 0;
  const interval = setInterval(() => {
    // Garante tempo suficiente para visualizar as 5 cenas da Elena + aguarda imagens
    const targetCap = assetsDone >= assetsToPreload.length ? 100 : 88;
    if (progress < targetCap) {
      progress += 2;
    }

    barFill.style.width = `${progress}%`;
    percentEl.textContent = `${progress}%`;

    const stepIdx = Math.min(Math.floor(progress / 20), scenes.length - 1);
    scenes.forEach((sc, idx) => sc.classList.toggle("active", idx === stepIdx));
    captionEl.textContent = captions[stepIdx];

    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        preloader.classList.add("is-hidden");
        document.body.classList.remove("is-loading");
      }, 450);
    }
  }, 55);
}

/* ==========================================================================
   2. NAVBAR & REVEALS
   ========================================================================== */
function initNavbarAndReveals() {
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 30);
  }, { passive: true });

  const menuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");
  menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      });
    },
    { threshold: 0.14 }
  );
  document.querySelectorAll(".reveal-on-scroll").forEach((el) => observer.observe(el));
}

/* ==========================================================================
   3. MORDIDINHAS NO COOKIE DO HERO + GRÃOS/MIGALHAS ROLANDO PROS LADOS
   ========================================================================== */
function initCookieBiteInteraction() {
  const cookieBtn = document.getElementById("hero-cookie-btn");
  const crumbLayer = document.getElementById("crumb-burst-layer");

  const crumbColors = ["#6E3B23", "#4E2615", "#B56E32", "#3B1C10", "#D99452"];

  cookieBtn.addEventListener("click", () => {
    // Dispara o recuo elástico de mordida
    cookieBtn.classList.remove("is-bitten");
    void cookieBtn.offsetWidth;
    cookieBtn.classList.add("is-bitten");

    // Cria 16 grãos/migalhas que voam e rolam para a esquerda e direita
    for (let i = 0; i < 16; i++) {
      const grain = document.createElement("span");
      grain.className = "cookie-crumb-grain";

      const size = 6 + Math.random() * 10;
      const side = i % 2 === 0 ? 1 : -1;
      const tx = side * (90 + Math.random() * 170);
      const ty = -40 + Math.random() * 140;
      const rot = side * (160 + Math.random() * 240);
      const color = crumbColors[Math.floor(Math.random() * crumbColors.length)];

      grain.style.width = `${size}px`;
      grain.style.height = `${size * 0.85}px`;
      grain.style.backgroundColor = color;
      grain.style.setProperty("--tx", `${tx.toFixed(0)}px`);
      grain.style.setProperty("--ty", `${ty.toFixed(0)}px`);
      grain.style.setProperty("--rot", `${rot.toFixed(0)}deg`);

      crumbLayer.appendChild(grain);
      setTimeout(() => grain.remove(), 980);
    }
  });
}

/* ==========================================================================
   4. MOTOR DE ANIMAÇÃO 60FPS:
      - HERO: Cookie gigante abrindo + Ingredientes subindo com a rolagem
      - VITRINE DO VÍDEO: 1 cor fullscreen por vez + círculo expansivo + flutuação
   ========================================================================== */
function initCinemaScrollEngine() {
  const heroSection = document.getElementById("hero");
  const frame1 = document.getElementById("hero-frame-1");
  const frame2 = document.getElementById("hero-frame-2");
  const frame3 = document.getElementById("hero-frame-3");
  const revealText = document.getElementById("hero-reveal-text");
  const topLine = document.getElementById("hero-line-top");
  const bottomLine = document.getElementById("hero-line-bottom");
  const progressFill = document.getElementById("hero-progress-fill");
  const scrollHint = document.getElementById("hero-scroll-hint");
  const heroFloatImgs = document.querySelectorAll(".float-img");

  // Elementos da vitrine fullscreen (exatamente como no vídeo)
  const videoWrapper = document.getElementById("video-showcase-wrapper");
  const videoLayers = Array.from(document.querySelectorAll(".video-flavor-layer"));
  const videoDots = Array.from(document.querySelectorAll(".v-dot"));
  const allVideoIngredients = Array.from(document.querySelectorAll(".v-ing"));

  let currentHeroP = 0;
  let currentVideoP = 0;

  function clamp(v, min, max) {
    return Math.min(Math.max(v, min), max);
  }

  function smoothStep(e0, e1, x) {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function tick(now) {
    const timeSec = now * 0.001;

    // ----------------------------------------------------------------------
    // A. HERO STICKY: COOKIE GIGANTE ABRINDO + INGREDIENTES SUBINDO NO SCROLL
    // ----------------------------------------------------------------------
    const heroRect = heroSection.getBoundingClientRect();
    const heroScrollable = Math.max(heroSection.offsetHeight - window.innerHeight, 1);
    const targetHeroP = clamp(-heroRect.top / heroScrollable, 0, 1);
    currentHeroP += (targetHeroP - currentHeroP) * 0.095;

    const p = currentHeroP;
    const fade1to2 = smoothStep(0.18, 0.48, p);
    const fade2to3 = smoothStep(0.52, 0.82, p);

    frame1.style.opacity = (1 - fade1to2).toFixed(3);
    frame1.style.transform = `scale(${(0.98 + fade1to2 * 0.07).toFixed(4)})`;

    frame2.style.opacity = (fade1to2 * (1 - fade2to3)).toFixed(3);
    frame2.style.transform = `scale(${(0.97 + fade1to2 * 0.06 + fade2to3 * 0.05).toFixed(4)})`;

    frame3.style.opacity = fade2to3.toFixed(3);
    frame3.style.transform = `scale(${(0.96 + fade2to3 * 0.12).toFixed(4)})`;

    topLine.style.transform = `translateY(${(-p * 62).toFixed(1)}px)`;
    bottomLine.style.transform = `translateY(${(p * 62).toFixed(1)}px)`;

    const centerReveal = smoothStep(0.24, 0.65, p);
    revealText.style.opacity = centerReveal.toFixed(3);
    revealText.style.transform = `scale(${(0.86 + centerReveal * 0.14).toFixed(3)})`;

    // Ingredientes subindo junto com a rolagem + balanço leve
    heroFloatImgs.forEach((el, idx) => {
      const rise = parseFloat(el.dataset.rise || "200");
      const sway = parseFloat(el.dataset.sway || "25");
      const baseRot = parseFloat(el.dataset.rot || "0");

      const yUp = -p * rise + Math.sin(timeSec * 1.4 + idx) * 10;
      const xSway = Math.sin(p * Math.PI + idx) * sway + Math.cos(timeSec * 1.1 + idx) * 8;
      const rot = baseRot + p * (sway > 0 ? 32 : -32);

      el.style.transform = `translate3d(${xSway.toFixed(1)}px, ${yUp.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg)`;
    });

    progressFill.style.width = `${Math.round(p * 100)}%`;
    if (p < 0.35) {
      scrollHint.textContent = "Role para abrir • Clique no cookie para morder";
    } else if (p < 0.85) {
      scrollHint.textContent = "Olha esse chocolate esticando...";
    } else {
      scrollHint.textContent = "Cookie aberto! Continue descendo";
    }

    // ----------------------------------------------------------------------
    // B. VITRINE FULLSCREEN DO VÍDEO: 1 COR POR VEZ + CÍRCULO EXPANSIVO
    // ----------------------------------------------------------------------
    const vRect = videoWrapper.getBoundingClientRect();
    const vScrollable = Math.max(videoWrapper.offsetHeight - window.innerHeight, 1);
    const targetVideoP = clamp(-vRect.top / vScrollable, 0, 1);
    currentVideoP += (targetVideoP - currentVideoP) * 0.11;

    // 3 transições entre os 4 sabores:
    // t1: Lenita -> Elena Velvet (0.14 a 0.36)
    // t2: Elena Velvet -> Chocolatudo do Bê (0.44 a 0.66)
    // t3: Chocolatudo do Bê -> Favorito do Papai (0.74 a 0.96)
    const t1 = smoothStep(0.14, 0.36, currentVideoP);
    const t2 = smoothStep(0.44, 0.66, currentVideoP);
    const t3 = smoothStep(0.74, 0.96, currentVideoP);

    const transitions = [1, t1, t2, t3];

    videoLayers.forEach((layer, idx) => {
      const prog = transitions[idx];
      if (idx > 0) {
        // Círculo expande de 0% até 150% cobrindo 100% da tela com a cor do próximo cookie
        const radius = (prog * 150).toFixed(2);
        layer.style.clipPath = `circle(${radius}% at 50% 50%)`;
      }

      const bgTitle = layer.querySelector(".video-bg-title");
      const cookieCenter = layer.querySelector(".video-cookie-center");

      if (bgTitle) {
        const dir = parseFloat(bgTitle.dataset.dir || "1");
        const xShift = (1 - prog) * 90 * dir;
        bgTitle.style.transform = `translate3d(calc(-50% + ${xShift.toFixed(1)}px), -50%, 0)`;
      }

      if (cookieCenter) {
        const scale = 0.84 + prog * 0.16;
        const yRise = (1 - prog) * 70;
        cookieCenter.style.transform = `translate3d(0, ${yRise.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      }
    });

    // Atualiza bolinha ativa do sabor atual
    let activeSlide = 0;
    if (t3 > 0.5) activeSlide = 3;
    else if (t2 > 0.5) activeSlide = 2;
    else if (t1 > 0.5) activeSlide = 1;
    videoDots.forEach((dot, i) => dot.classList.toggle("active", i === activeSlide));

    // Ingredientes voando lentamente para o alto/baixo e balançando para os lados
    allVideoIngredients.forEach((ing) => {
      const phase = parseFloat(ing.dataset.phase || "0");
      const ampX = parseFloat(ing.dataset.ampX || "22");
      const ampY = parseFloat(ing.dataset.ampY || "24");

      const floatX = Math.sin(timeSec * 0.95 + phase) * ampX;
      const floatY = Math.cos(timeSec * 0.85 + phase) * ampY;
      const floatRot = Math.sin(timeSec * 0.7 + phase) * 14;

      ing.style.transform = `translate3d(${floatX.toFixed(1)}px, ${floatY.toFixed(1)}px, 0) rotate(${floatRot.toFixed(1)}deg)`;
    });

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

/* ==========================================================================
   5. JOGO INTERATIVO "DEU MATCH?"
   ========================================================================== */
function initMatchGame() {
  const deckFlavors = [...COOKIES_DATA];
  const deckEl = document.getElementById("swipe-deck");
  const currentNumEl = document.getElementById("match-current-num");
  const totalNumEl = document.getElementById("match-total-num");
  const likedTrayEl = document.getElementById("liked-tray");
  const buttonsWrap = document.getElementById("swipe-buttons");

  let currentIndex = 0;
  let likedCookies = [];
  totalNumEl.textContent = deckFlavors.length;

  function updateLikedTray() {
    if (likedCookies.length === 0) {
      likedTrayEl.innerHTML = `<span class="liked-empty">Seus favoritos aparecerão aqui ♥</span>`;
      return;
    }
    likedTrayEl.innerHTML = likedCookies
      .map((c) => `
        <span class="liked-chip">
          <img src="${c.topImg}" alt="" />
          <span>${c.name}</span>
        </span>
      `)
      .join("");
  }

  function renderDeck() {
    deckEl.innerHTML = "";
    currentNumEl.textContent = Math.min(currentIndex + 1, deckFlavors.length);

    if (currentIndex >= deckFlavors.length) {
      buttonsWrap.style.visibility = "hidden";
      const winner = likedCookies[0] || deckFlavors[0];
      deckEl.innerHTML = `
        <div class="match-result-card">
          <span class="pill-tag" style="background:#FFD166;color:#3B1C10;padding:4px 12px;border-radius:999px;font-weight:800;font-size:0.72rem;">♥ COMBINOU 100%</span>
          <div class="match-result-art">
            <img src="${winner.topImg}" alt="${winner.name}" />
          </div>
          <div>
            <h3>DEU MATCH COM<br>${winner.name.toUpperCase()}!</h3>
            <p style="font-size:0.85rem;margin-top:0.5rem;opacity:0.92;">${winner.shortDesc}</p>
          </div>
          <button class="btn-pill btn-checkout" id="match-add-box-btn">
            COLOCAR NA MINHA CAIXA →
          </button>
        </div>
      `;
      document.getElementById("match-add-box-btn").addEventListener("click", () => {
        if (likedCookies.length > 0) likedCookies.forEach((c) => addCookieToBox(c.id));
        else addCookieToBox(winner.id);
        document.getElementById("caixa").scrollIntoView({ behavior: "smooth" });
      });
      return;
    }

    buttonsWrap.style.visibility = "visible";

    for (let i = Math.min(currentIndex + 1, deckFlavors.length - 1); i >= currentIndex; i--) {
      const cookie = deckFlavors[i];
      const isTop = i === currentIndex;
      const card = document.createElement("div");
      card.className = "swipe-card";
      if (!isTop) {
        card.style.transform = "scale(0.94) translateY(14px)";
        card.style.opacity = "0.75";
      }

      card.innerHTML = `
        <span class="swipe-stamp stamp-like">QUERO!</span>
        <span class="swipe-stamp stamp-nope">PASSO</span>
        <span class="flavor-tag">SABOR ${i + 1} DE ${deckFlavors.length}</span>
        <div class="swipe-card-art">
          <img src="${cookie.stackedImg}" alt="${cookie.name}" />
        </div>
        <div>
          <h3>${cookie.name}</h3>
          <p>${cookie.shortDesc}</p>
        </div>
      `;

      if (isTop) attachDragHandlers(card, cookie);
      deckEl.appendChild(card);
    }
  }

  function completeSwipe(direction, cookie, cardEl) {
    if (direction === "right") {
      likedCookies.push(cookie);
      updateLikedTray();
    }
    if (cardEl) {
      const xOut = direction === "right" ? 420 : -420;
      cardEl.style.transform = `translateX(${xOut}px) rotate(${direction === "right" ? 22 : -22}deg)`;
      cardEl.style.opacity = "0";
    }
    setTimeout(() => {
      currentIndex++;
      renderDeck();
    }, 240);
  }

  function attachDragHandlers(card, cookie) {
    let startX = 0;
    let deltaX = 0;
    let dragging = false;

    const likeStamp = card.querySelector(".stamp-like");
    const nopeStamp = card.querySelector(".stamp-nope");

    const onDown = (e) => {
      dragging = true;
      startX = e.type.includes("mouse") ? e.clientX : e.touches[0].clientX;
      card.style.transition = "none";
    };

    const onMove = (e) => {
      if (!dragging) return;
      const clientX = e.type.includes("mouse") ? e.clientX : e.touches[0].clientX;
      deltaX = clientX - startX;
      card.style.transform = `translateX(${deltaX}px) rotate(${deltaX * 0.06}deg)`;

      const ratio = Math.min(Math.abs(deltaX) / 100, 1);
      if (deltaX > 0) {
        likeStamp.style.opacity = ratio;
        nopeStamp.style.opacity = 0;
      } else {
        nopeStamp.style.opacity = ratio;
        likeStamp.style.opacity = 0;
      }
    };

    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      card.style.transition = "transform 0.3s ease, opacity 0.3s ease";
      if (deltaX > 95) completeSwipe("right", cookie, card);
      else if (deltaX < -95) completeSwipe("left", cookie, card);
      else {
        card.style.transform = "translateX(0) rotate(0deg)";
        likeStamp.style.opacity = 0;
        nopeStamp.style.opacity = 0;
      }
      deltaX = 0;
    };

    card.addEventListener("mousedown", onDown);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    card.addEventListener("touchstart", onDown, { passive: true });
    card.addEventListener("touchmove", onMove, { passive: true });
    card.addEventListener("touchend", onUp);
  }

  document.getElementById("btn-swipe-left").addEventListener("click", () => {
    const topCard = deckEl.querySelector(".swipe-card:last-child");
    if (currentIndex < deckFlavors.length) completeSwipe("left", deckFlavors[currentIndex], topCard);
  });

  document.getElementById("btn-swipe-right").addEventListener("click", () => {
    const topCard = deckEl.querySelector(".swipe-card:last-child");
    if (currentIndex < deckFlavors.length) completeSwipe("right", deckFlavors[currentIndex], topCard);
  });

  document.getElementById("reset-match-btn").addEventListener("click", () => {
    currentIndex = 0;
    likedCookies = [];
    updateLikedTray();
    renderDeck();
  });

  renderDeck();
}

/* ==========================================================================
   6. MONTE SUA CAIXA
   ========================================================================== */
let boxCapacity = 4;
let selectedBoxItems = [];

function calculateBoxTotal() {
  return selectedBoxItems.reduce((sum, id) => {
    const item = COOKIES_DATA.find((c) => c.id === id);
    return sum + (item ? item.price : 0);
  }, 0);
}

function addCookieToBox(cookieId) {
  const cookie = COOKIES_DATA.find((c) => c.id === cookieId);
  if (!cookie) return;

  if (selectedBoxItems.length >= boxCapacity) {
    if (boxCapacity === 2) setBoxSize(4);
    else if (boxCapacity === 4) setBoxSize(6);
    else {
      showToast("Sua caixa de 6 cookies já está completa!");
      return;
    }
  }
  selectedBoxItems.push(cookieId);
  renderBoxUI();
  showToast(`+1 ${cookie.name} adicionado à caixa!`);
}

function removeOneCookieFromBox(cookieId) {
  const idx = selectedBoxItems.lastIndexOf(cookieId);
  if (idx !== -1) {
    selectedBoxItems.splice(idx, 1);
    renderBoxUI();
  }
}

function setBoxSize(size) {
  boxCapacity = size;
  if (selectedBoxItems.length > boxCapacity) {
    selectedBoxItems = selectedBoxItems.slice(0, boxCapacity);
  }
  document.querySelectorAll(".size-tab").forEach((tab) => {
    tab.classList.toggle("active", Number(tab.dataset.size) === size);
  });
  renderBoxUI();
}

function renderBoxUI() {
  const frame = document.getElementById("cookie-box-frame");
  const listEl = document.getElementById("box-flavors-list");
  const statusBar = document.getElementById("box-status-bar");
  const statusLabel = document.getElementById("box-status-label");
  const statusSub = document.getElementById("box-status-sub");
  const checkoutBtn = document.getElementById("btn-open-checkout");
  const navCount = document.getElementById("nav-box-count");

  navCount.textContent = selectedBoxItems.length;
  frame.dataset.cols = boxCapacity === 6 ? "3" : "2";

  let slotsHTML = "";
  for (let i = 0; i < boxCapacity; i++) {
    const cookieId = selectedBoxItems[i];
    if (cookieId) {
      const cookie = COOKIES_DATA.find((c) => c.id === cookieId);
      const rot = ((i * 37) % 30) - 15;
      slotsHTML += `
        <div class="box-slot filled" data-slot-index="${i}" title="Clique para remover ${cookie.name}">
          <img src="${cookie.topImg}" alt="${cookie.name}" style="transform: rotate(${rot}deg);" />
        </div>
      `;
    } else {
      slotsHTML += `<div class="box-slot">${i + 1}</div>`;
    }
  }
  frame.innerHTML = slotsHTML;

  listEl.innerHTML = COOKIES_DATA.map((cookie) => {
    const qty = selectedBoxItems.filter((id) => id === cookie.id).length;
    return `
      <div class="box-flavor-row">
        <div class="row-left">
          <div class="row-thumb">
            <img src="${cookie.topImg}" alt="${cookie.name}" />
          </div>
          <div class="row-info">
            <strong>${cookie.name}</strong>
            <span class="row-price">R$ ${cookie.price.toFixed(2).replace(".", ",")} / un</span>
            <span>${cookie.shortDesc}</span>
          </div>
        </div>
        <div class="stepper">
          <button class="step-btn" data-action="dec" data-id="${cookie.id}" aria-label="Remover">−</button>
          <span class="step-val">${qty}</span>
          <button class="step-btn" data-action="inc" data-id="${cookie.id}" aria-label="Adicionar">+</button>
        </div>
      </div>
    `;
  }).join("");

  const total = calculateBoxTotal();
  const missing = boxCapacity - selectedBoxItems.length;

  if (missing === 0) {
    statusBar.classList.add("ready");
    statusLabel.textContent = `CAIXA COMPLETA! • R$ ${total.toFixed(2).replace(".", ",")}`;
    statusSub.textContent = `Pronta para finalizar o pedido`;
    checkoutBtn.disabled = false;
  } else {
    statusBar.classList.remove("ready");
    statusLabel.textContent = `FALTAM ${missing} ${missing === 1 ? "COOKIE" : "COOKIES"}`;
    statusSub.textContent = selectedBoxItems.length > 0
      ? `Subtotal atual: R$ ${total.toFixed(2).replace(".", ",")}`
      : `Escolha ${boxCapacity} sabores ao lado`;
    checkoutBtn.disabled = true;
  }
}

function initBoxBuilder() {
  document.querySelectorAll(".size-tab").forEach((tab) => {
    tab.addEventListener("click", () => setBoxSize(Number(tab.dataset.size)));
  });

  document.getElementById("cookie-box-frame").addEventListener("click", (e) => {
    const slot = e.target.closest(".box-slot.filled");
    if (!slot) return;
    selectedBoxItems.splice(Number(slot.dataset.slotIndex), 1);
    renderBoxUI();
  });

  document.getElementById("box-flavors-list").addEventListener("click", (e) => {
    const btn = e.target.closest(".step-btn");
    if (!btn) return;
    const { action, id } = btn.dataset;
    if (action === "inc") addCookieToBox(id);
    if (action === "dec") removeOneCookieFromBox(id);
  });

  document.getElementById("clear-box-btn").addEventListener("click", () => {
    selectedBoxItems = [];
    renderBoxUI();
  });

  renderBoxUI();
}

/* ==========================================================================
   7. GERADOR DE PAYLOAD PIX EMV (PADRÃO BANCO CENTRAL + CRC16)
      Chave Aleatória: 602f1934-d35a-4e4a-97e1-3cf535231e02
   ========================================================================== */
function formatEMVField(id, value) {
  const len = String(value.length).padStart(2, "0");
  return `${id}${len}${value}`;
}

function computeCRC16(payload) {
  let crc = 0xFFFF;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xFFFF;
      } else {
        crc = (crc << 1) & 0xFFFF;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

function generatePixPayload(amount, txid) {
  const gui = formatEMVField("00", "br.gov.bcb.pix");
  const key = formatEMVField("01", PIX_RANDOM_KEY);
  const merchantAccountInfo = formatEMVField("26", gui + key);

  const amountStr = amount.toFixed(2);
  const additionalData = formatEMVField("62", formatEMVField("05", txid));

  const rawPayload =
    formatEMVField("00", "01") +
    merchantAccountInfo +
    formatEMVField("52", "0000") +
    formatEMVField("53", "986") +
    formatEMVField("54", amountStr) +
    formatEMVField("58", "BR") +
    formatEMVField("59", MERCHANT_NAME.slice(0, 25)) +
    formatEMVField("60", MERCHANT_CITY.slice(0, 15)) +
    additionalData +
    "6304";

  return rawPayload + computeCRC16(rawPayload);
}

/* ==========================================================================
   8. CHECKOUT ESTILO MERCADO LIVRE / SHOPEE + QR CODE PIX
   ========================================================================== */
function initCheckoutSystem() {
  const modal = document.getElementById("checkout-modal");
  const closeBtn = document.getElementById("close-checkout-btn");
  const openBtnBox = document.getElementById("btn-open-checkout");
  const openBtnNav = document.getElementById("nav-open-checkout");

  const formEl = document.getElementById("checkout-form");
  const pixViewEl = document.getElementById("checkout-pix-view");
  const stepInd1 = document.getElementById("step-ind-1");
  const stepInd2 = document.getElementById("step-ind-2");

  const cpfInput = document.getElementById("cust-cpf");
  const waInput = document.getElementById("cust-whatsapp");
  const cepInput = document.getElementById("cust-cep");

  let lastOrderSummaryText = "";

  // Máscara de CPF
  cpfInput.addEventListener("input", (e) => {
    let v = e.target.value.replace(/\D/g, "").slice(0, 11);
    v = v.replace(/(\d{3})(\d)/, "$1.$2");
    v = v.replace(/(\d{3})(\d)/, "$1.$2");
    v = v.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    e.target.value = v;
  });

  // Máscara de WhatsApp
  waInput.addEventListener("input", (e) => {
    let v = e.target.value.replace(/\D/g, "").slice(0, 11);
    if (v.length > 2) v = `(${v.slice(0, 2)}) ${v.slice(2)}`;
    if (v.length > 10) v = `${v.slice(0, 10)}-${v.slice(10)}`;
    e.target.value = v;
  });

  // Busca automática de endereço pelo CEP (ViaCEP)
  cepInput.addEventListener("input", async (e) => {
    let v = e.target.value.replace(/\D/g, "").slice(0, 8);
    if (v.length > 5) e.target.value = `${v.slice(0, 5)}-${v.slice(5)}`;
    else e.target.value = v;

    if (v.length === 8) {
      try {
        const res = await fetch(`https://viacep.com.br/ws/${v}/json/`);
        const data = await res.json();
        if (!data.erro) {
          if (data.localidade) document.getElementById("cust-city").value = data.localidade;
          if (data.logradouro) document.getElementById("cust-street").value = data.logradouro;
          showToast("Endereço preenchido pelo CEP!");
        }
      } catch (_) {
        // Ignora caso offline
      }
    }
  });

  function openCheckoutModal() {
    if (selectedBoxItems.length === 0) {
      document.getElementById("caixa").scrollIntoView({ behavior: "smooth" });
      showToast("Escolha os sabores da sua caixa primeiro!");
      return;
    }

    // Popula o resumo do pedido
    const counts = {};
    selectedBoxItems.forEach((id) => {
      const c = COOKIES_DATA.find((item) => item.id === id);
      if (!counts[c.id]) counts[c.id] = { cookie: c, qty: 0 };
      counts[c.id].qty++;
    });

    const summaryItemsEl = document.getElementById("checkout-summary-items");
    summaryItemsEl.innerHTML = Object.values(counts)
      .map(({ cookie, qty }) => `
        <div class="sum-item-line">
          <span>${qty}x ${cookie.name}</span>
          <strong>R$ ${(cookie.price * qty).toFixed(2).replace(".", ",")}</strong>
        </div>
      `)
      .join("");

    const total = calculateBoxTotal();
    document.getElementById("sum-qty").textContent = `${selectedBoxItems.length} cookies`;
    document.getElementById("sum-total-price").textContent = `R$ ${total.toFixed(2).replace(".", ",")}`;

    // Reseta para etapa 1
    formEl.hidden = false;
    pixViewEl.hidden = true;
    stepInd1.classList.add("active");
    stepInd2.classList.remove("active");

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeCheckoutModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  openBtnBox.addEventListener("click", openCheckoutModal);
  openBtnNav.addEventListener("click", openCheckoutModal);
  closeBtn.addEventListener("click", closeCheckoutModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeCheckoutModal();
  });

  // Submissão do formulário -> Gera QR Code PIX com valor exato
  formEl.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("cust-name").value.trim();
    const cpf = document.getElementById("cust-cpf").value.trim();
    const email = document.getElementById("cust-email").value.trim();
    const wa = document.getElementById("cust-whatsapp").value.trim();
    const city = document.getElementById("cust-city").value.trim();
    const street = document.getElementById("cust-street").value.trim();
    const number = document.getElementById("cust-number").value.trim();
    const complement = document.getElementById("cust-complement").value.trim();

    const total = calculateBoxTotal();
    const orderId = `DE${Math.floor(1000 + Math.random() * 9000)}`;
    const pixCode = generatePixPayload(total, orderId);

    // Gera imagem do QR Code PIX
    const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=260x260&margin=6&data=${encodeURIComponent(pixCode)}`;
    document.getElementById("pix-qr-image").src = qrApiUrl;
    document.getElementById("order-code-display").textContent = orderId;
    document.getElementById("pix-exact-amount").textContent = `R$ ${total.toFixed(2).replace(".", ",")}`;
    document.getElementById("pix-copy-paste-input").value = pixCode;

    // Monta resumo completo para envio ao WhatsApp após pagamento
    const counts = {};
    selectedBoxItems.forEach((id) => {
      const c = COOKIES_DATA.find((item) => item.id === id);
      counts[c.name] = (counts[c.name] || 0) + 1;
    });
    const itemsText = Object.entries(counts)
      .map(([n, q]) => `• ${q}x ${n}`)
      .join("\n");

    lastOrderSummaryText =
      `🍪 *NOVO PEDIDO DOCE ELENA (#${orderId})*\n\n` +
      `*Itens (${selectedBoxItems.length} cookies):*\n${itemsText}\n` +
      `*Valor Total PIX:* R$ ${total.toFixed(2).replace(".", ",")}\n` +
      `*Chave PIX:* ${PIX_RANDOM_KEY}\n\n` +
      `*Dados do Cliente:*\n` +
      `• Nome: ${name}\n` +
      `• CPF: ${cpf}\n` +
      `• E-mail: ${email}\n` +
      `• WhatsApp: ${wa}\n\n` +
      `*Endereço de Entrega:*\n` +
      `• ${street}, nº ${number}${complement ? ` (${complement})` : ""} — ${city}\n\n` +
      `Segue o comprovante do PIX!`;

    formEl.hidden = true;
    pixViewEl.hidden = false;
    stepInd1.classList.remove("active");
    stepInd2.classList.add("active");
  });

  document.getElementById("btn-back-to-form").addEventListener("click", () => {
    formEl.hidden = false;
    pixViewEl.hidden = true;
    stepInd1.classList.add("active");
    stepInd2.classList.remove("active");
  });

  document.getElementById("btn-copy-pix").addEventListener("click", async () => {
    const input = document.getElementById("pix-copy-paste-input");
    input.select();
    try {
      await navigator.clipboard.writeText(input.value);
      showToast("Código PIX Copia e Cola copiado!");
    } catch (_) {
      document.execCommand("copy");
      showToast("Código PIX copiado!");
    }
  });

  document.getElementById("btn-confirm-pix-wa").addEventListener("click", () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lastOrderSummaryText)}`;
    window.open(url, "_blank", "noopener");
  });
}

/* ==========================================================================
   INICIALIZAÇÃO GERAL
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initElenaPreloader();
  initNavbarAndReveals();
  initCookieBiteInteraction();
  initCinemaScrollEngine();
  initMatchGame();
  initBoxBuilder();
  initCheckoutSystem();
});
