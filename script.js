/* ==========================================================================
   DOCE ELENA CONFEITARIA — MOTOR DE SCROLL SUAVE (LERP), FOTOS REAIS & WHATSAPP
   ========================================================================== */

const WHATSAPP_NUMBER = "5524993176270";

// Cardápio oficial da Doce Elena com os nomes exatos dos seus arquivos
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

// Depoimentos & Destaques para o Carrossel 3D em Leque
const VIRAL_CARDS = [
  {
    badge: "REELS • @DOCEELENA_",
    quote: "“Às vezes é difícil, mas cada cookie que sai do forno é uma vitória nossa.”",
    author: "Elena • Mãe & Confeiteira",
    bg: "linear-gradient(155deg, #7A182D 0%, #3E0B16 100%)"
  },
  {
    badge: "CLIENTE APAIXONADA",
    quote: "“O Elena Velvet chegou quentinho aqui na Taquara! Derrete na boca, surreal!”",
    author: "@isa_girassol • Jacarepaguá",
    bg: "linear-gradient(155deg, #A3223D 0%, #581020 100%)"
  },
  {
    badge: "CHOCÓLATRA ASSUMIDO",
    quote: "“O Chocolatudo do Bê é absurdo de recheado! Melhor cookie que já comi no Rio.”",
    author: "@lu.sbx • Cliente VIP",
    bg: "linear-gradient(155deg, #5C2E1A 0%, #2B1209 100%)"
  },
  {
    badge: "CAIXA PRESENTE",
    quote: "“Pedi a caixa com 4 sabores para experimentar todos e já quero pedir de novo!”",
    author: "Mariana R. • Freguesia",
    bg: "linear-gradient(155deg, #8B263E 0%, #440E1C 100%)"
  },
  {
    badge: "CLÁSSICO DA VOVÓ",
    quote: "“O Clássico da vovó Lenita junto com um café passado na hora é perfeição pura.”",
    author: "Camila S. • Taquara",
    bg: "linear-gradient(155deg, #6E3B23 0%, #381B0E 100%)"
  }
];

/* ==========================================================================
   UTILITÁRIO: TOAST DE FEEDBACK
   ========================================================================== */
let toastTimeout = null;
function showToast(message) {
  const toast = document.getElementById("toast-banner");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

/* ==========================================================================
   1. NAVBAR, MENU MOBILE & REVEAL SUAVE NO SCROLL
   ========================================================================== */
function initNavbarAndReveals() {
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 30);
  }, { passive: true });

  const menuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  // Fecha menu mobile ao clicar em qualquer link
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  // Observador para revelação suave dos blocos
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".reveal-on-scroll").forEach((el) => observer.observe(el));
}

/* ==========================================================================
   2. MOTOR DE ANIMAÇÃO CONTÍNUA (60FPS LERP):
      - HERO STICKY: Hero1.png -> Hero2.png -> hero3.png
      - SABORES FULLSCREEN: Parallax e escala suave entre transições
   ========================================================================== */
function initSmoothScrollCinema() {
  const heroSection = document.getElementById("hero");
  const frame1 = document.getElementById("hero-frame-1");
  const frame2 = document.getElementById("hero-frame-2");
  const frame3 = document.getElementById("hero-frame-3");
  const sequenceStack = document.getElementById("hero-sequence-stack");
  const heroGlow = document.getElementById("hero-glow");
  const revealText = document.getElementById("hero-reveal-text");
  const topLine = document.getElementById("hero-line-top");
  const bottomLine = document.getElementById("hero-line-bottom");
  const badgeLeft = document.getElementById("badge-left");
  const badgeRight = document.getElementById("badge-right");
  const progressFill = document.getElementById("hero-progress-fill");
  const scrollHint = document.getElementById("hero-scroll-hint");
  const heroBottomBar = document.getElementById("hero-bottom-bar");
  const heroParticles = document.querySelectorAll(".float-img");

  const flavorSlides = Array.from(document.querySelectorAll(".flavor-slide"));

  let targetHeroProgress = 0;
  let currentHeroProgress = 0;

  let mouseX = 0;
  let mouseY = 0;
  let currentMouseX = 0;
  let currentMouseY = 0;

  window.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  function clamp(val, min, max) {
    return Math.min(Math.max(val, min), max);
  }

  function smoothStep(edge0, edge1, x) {
    const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function animateLoop() {
    // Calcula progresso alvo do Hero Sticky
    const heroRect = heroSection.getBoundingClientRect();
    const scrollable = Math.max(heroSection.offsetHeight - window.innerHeight, 1);
    targetHeroProgress = clamp(-heroRect.top / scrollable, 0, 1);

    // Interpolação suave (inércia)
    currentHeroProgress += (targetHeroProgress - currentHeroProgress) * 0.095;
    currentMouseX += (mouseX - currentMouseX) * 0.08;
    currentMouseY += (mouseY - currentMouseY) * 0.08;

    const p = currentHeroProgress;

    // Crossfade cinematográfico entre Hero1 -> Hero2 -> hero3
    // 0.00 a 0.42: Hero1 predomina e começa a dissolver suavemente para Hero2
    const fade1to2 = smoothStep(0.18, 0.48, p);
    // 0.52 a 0.82: Hero2 dissolve suavemente para hero3 (cookie totalmente aberto)
    const fade2to3 = smoothStep(0.52, 0.82, p);

    const op1 = 1 - fade1to2;
    const op2 = fade1to2 * (1 - fade2to3);
    const op3 = fade2to3;

    // Micro-escala e abertura elástica para dar sensação física do chocolate esticando
    const scale1 = 0.96 + fade1to2 * 0.08;
    const scale2 = 0.95 + fade1to2 * 0.07 + fade2to3 * 0.06;
    const scale3 = 0.94 + fade2to3 * 0.14;

    frame1.style.opacity = op1.toFixed(3);
    frame1.style.transform = `scale(${scale1.toFixed(4)}) rotate(${(-fade1to2 * 2).toFixed(2)}deg)`;

    frame2.style.opacity = op2.toFixed(3);
    frame2.style.transform = `scale(${scale2.toFixed(4)}) scaleX(${(0.96 + fade1to2 * 0.06).toFixed(4)})`;

    frame3.style.opacity = op3.toFixed(3);
    frame3.style.transform = `scale(${scale3.toFixed(4)}) scaleX(${(0.95 + fade2to3 * 0.07).toFixed(4)})`;

    // Leve flutuação 3D no conjunto do cookie
    const tiltX = -currentMouseY * 5;
    const tiltY = currentMouseX * 5;
    sequenceStack.style.transform = `perspective(900px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;

    // Halo dourado cresce conforme o cookie abre
    heroGlow.style.transform = `scale(${(0.85 + p * 0.45).toFixed(3)})`;
    heroGlow.style.opacity = (0.45 + p * 0.55).toFixed(3);

    // Tipografia gigante abre caminho no scroll
    topLine.style.transform = `translateY(${(-p * 54).toFixed(1)}px)`;
    bottomLine.style.transform = `translateY(${(p * 54).toFixed(1)}px)`;

    // Texto central surge suavemente
    const centerReveal = smoothStep(0.25, 0.65, p);
    revealText.style.opacity = centerReveal.toFixed(3);
    revealText.style.transform = `scale(${(0.86 + centerReveal * 0.14).toFixed(3)})`;

    // Selos laterais acompanham com parallax
    badgeLeft.style.transform = `translate(${(-p * 26).toFixed(1)}px, ${(-p * 14).toFixed(1)}px) rotate(${(-8 - p * 4).toFixed(1)}deg)`;
    badgeRight.style.transform = `translate(${(p * 26).toFixed(1)}px, ${(p * 14).toFixed(1)}px) rotate(${(7 + p * 4).toFixed(1)}deg)`;

    // Ingredientes flutuantes respondem ao scroll + mouse
    heroParticles.forEach((el) => {
      const speed = parseFloat(el.dataset.speed || "0.05");
      const baseRot = parseFloat(el.dataset.rot || "0");
      const moveX = currentMouseX * speed * 420 + (speed > 0 ? p * 35 : -p * 35);
      const moveY = currentMouseY * speed * 420 - p * 65;
      const rot = baseRot + p * (speed > 0 ? 28 : -28);
      el.style.transform = `translate3d(${moveX.toFixed(1)}px, ${moveY.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg)`;
    });

    // Barra de progresso inferior do Hero
    progressFill.style.width = `${Math.round(p * 100)}%`;
    if (p < 0.35) {
      scrollHint.textContent = "Role devagar para abrir o cookie";
    } else if (p < 0.85) {
      scrollHint.textContent = "Olha esse chocolate esticando...";
    } else {
      scrollHint.textContent = "Cookie aberto! Continue descendo";
    }
    heroBottomBar.style.opacity = p > 0.96 ? "0" : "1";

    // Animação suave dentro de cada seção de sabor (Lenita, Velvet, Chocolatudo, Papai)
    const vh = window.innerHeight;
    flavorSlides.forEach((slide) => {
      const rect = slide.getBoundingClientRect();
      // -1 abaixo da tela, 0 bem centralizado, +1 acima da tela
      const progress = clamp((vh * 0.5 - (rect.top + rect.height * 0.5)) / vh, -1, 1);
      const absDist = Math.abs(progress);

      const bgWord = slide.querySelector(".flavor-bg-word");
      const tower = slide.querySelector(".cookie-tower-wrap");
      const caption = slide.querySelector(".flavor-caption");
      const garnishes = slide.querySelectorAll(".flavor-garnish");

      if (bgWord) {
        const dir = parseFloat(bgWord.dataset.parallaxX || "80");
        bgWord.style.transform = `translate3d(calc(-50% + ${(progress * dir).toFixed(1)}px), -50%, 0)`;
      }

      if (tower) {
        const scale = 1.05 - absDist * 0.16;
        const yShift = progress * -32;
        const tilt = progress * 4;
        tower.style.transform = `translate3d(0, ${yShift.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotate(${tilt.toFixed(2)}deg)`;
      }

      if (caption) {
        const capOpacity = clamp(1.15 - absDist * 0.85, 0.25, 1);
        const capY = progress * -18;
        caption.style.opacity = capOpacity.toFixed(3);
        caption.style.transform = `translate3d(0, ${capY.toFixed(1)}px, 0)`;
      }

      garnishes.forEach((g) => {
        const fSpeed = parseFloat(g.dataset.floatSpeed || "30");
        const gy = progress * fSpeed * -1.8;
        const gRot = progress * fSpeed * 0.7;
        g.style.transform = `translate3d(0, ${gy.toFixed(1)}px, 0) rotate(${gRot.toFixed(1)}deg)`;
      });
    });

    requestAnimationFrame(animateLoop);
  }

  requestAnimationFrame(animateLoop);
}

/* ==========================================================================
   3. FORNADA DA SEMANA (CARDS COM FOTOS REAIS + CRONÔMETRO AO VIVO)
   ========================================================================== */
function initWeeklyDrop() {
  const track = document.getElementById("drop-cards-track");

  const cardsHTML = COOKIES_DATA.map((cookie) => `
    <div class="drop-card">
      <div class="drop-card-img">
        <img src="${cookie.stackedImg}" alt="${cookie.name}" />
      </div>
      <div>
        <h3>${cookie.name}</h3>
        <p>${cookie.shortDesc}</p>
      </div>
      <div class="drop-card-footer">
        <span class="drop-price">R$ ${cookie.price.toFixed(2).replace(".", ",")}</span>
        <button class="btn-add-drop" data-id="${cookie.id}">
          + Na Caixa
        </button>
      </div>
    </div>
  `).join("");

  const promoCardHTML = `
    <div class="drop-promo-card">
      <div>
        <span class="eyebrow-gold">ENCOMENDA ESPECIAL</span>
        <h3>MONTE SUA CAIXA PRESENTE</h3>
        <p style="margin-top:0.8rem;font-size:0.9rem;opacity:0.92;">
          Combine os 4 sabores do cardápio em caixas de 2, 4 ou 6 cookies fresquinhos!
        </p>
      </div>
      <a href="#caixa" class="btn-pill btn-checkout">
        MONTAR AGORA →
      </a>
    </div>
  `;

  track.innerHTML = cardsHTML + promoCardHTML;

  document.getElementById("drop-prev").addEventListener("click", () => {
    track.scrollBy({ left: -310, behavior: "smooth" });
  });
  document.getElementById("drop-next").addEventListener("click", () => {
    track.scrollBy({ left: 310, behavior: "smooth" });
  });

  track.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-add-drop");
    if (!btn) return;
    addCookieToBox(btn.dataset.id);
    document.getElementById("caixa").scrollIntoView({ behavior: "smooth" });
  });

  // Cronômetro regressivo ao vivo
  let remainingSeconds = 3 * 86400 + 14 * 3600 + 42 * 60 + 19;
  setInterval(() => {
    if (remainingSeconds > 0) remainingSeconds--;
    const d = Math.floor(remainingSeconds / 86400);
    const h = Math.floor((remainingSeconds % 86400) / 3600);
    const m = Math.floor((remainingSeconds % 3600) / 60);
    const s = remainingSeconds % 60;

    document.getElementById("cd-days").textContent = String(d).padStart(2, "0");
    document.getElementById("cd-hours").textContent = String(h).padStart(2, "0");
    document.getElementById("cd-mins").textContent = String(m).padStart(2, "0");
    document.getElementById("cd-secs").textContent = String(s).padStart(2, "0");
  }, 1000);
}

/* ==========================================================================
   4. JOGO INTERATIVO "DEU MATCH?" (ARRASTAR CARDS COM FOTOS REAIS)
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
          <span class="pill-tag" style="background:#FFD166;color:#3B1C10;">♥ COMBINOU 100%</span>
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
        if (likedCookies.length > 0) {
          likedCookies.forEach((c) => addCookieToBox(c.id));
        } else {
          addCookieToBox(winner.id);
        }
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
        <span class="flavor-tag">SABOR ${i + 1} DE ${deckFlavors.length} • R$ ${cookie.price.toFixed(2).replace(".", ",")}</span>
        <div class="swipe-card-art">
          <img src="${cookie.stackedImg}" alt="${cookie.name}" />
        </div>
        <div>
          <h3>${cookie.name}</h3>
          <p>${cookie.shortDesc}</p>
        </div>
      `;

      if (isTop) {
        attachDragHandlers(card, cookie);
      }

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

      if (deltaX > 95) {
        completeSwipe("right", cookie, card);
      } else if (deltaX < -95) {
        completeSwipe("left", cookie, card);
      } else {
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
    if (currentIndex < deckFlavors.length) {
      completeSwipe("left", deckFlavors[currentIndex], topCard);
    }
  });

  document.getElementById("btn-swipe-right").addEventListener("click", () => {
    const topCard = deckEl.querySelector(".swipe-card:last-child");
    if (currentIndex < deckFlavors.length) {
      completeSwipe("right", deckFlavors[currentIndex], topCard);
    }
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
   5. MONTE SUA CAIXA INTERATIVA (COM VISTA DE CIMA REAL + SOMA EXATA)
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
    if (boxCapacity === 2) {
      setBoxSize(4);
    } else if (boxCapacity === 4) {
      setBoxSize(6);
    } else {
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
  const finishBtn = document.getElementById("btn-finish-box");
  const navCount = document.getElementById("nav-box-count");

  navCount.textContent = selectedBoxItems.length;
  frame.dataset.cols = boxCapacity === 6 ? "3" : "2";

  // Renderiza slots da caixa com as fotos reais de vista de cima (lenitatop, elenatop, betop, papaitop)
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

  // Renderiza lista de sabores com vista de cima + preço individual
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
    statusSub.textContent = `Caixa com ${boxCapacity} cookies pronta para envio`;
    finishBtn.disabled = false;
  } else {
    statusBar.classList.remove("ready");
    statusLabel.textContent = `FALTAM ${missing} ${missing === 1 ? "COOKIE" : "COOKIES"}`;
    statusSub.textContent = selectedBoxItems.length > 0
      ? `Subtotal atual: R$ ${total.toFixed(2).replace(".", ",")}`
      : `Escolha ${boxCapacity} sabores ao lado`;
    finishBtn.disabled = true;
  }
}

function initBoxBuilder() {
  document.querySelectorAll(".size-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      setBoxSize(Number(tab.dataset.size));
    });
  });

  document.getElementById("cookie-box-frame").addEventListener("click", (e) => {
    const slot = e.target.closest(".box-slot.filled");
    if (!slot) return;
    const idx = Number(slot.dataset.slotIndex);
    selectedBoxItems.splice(idx, 1);
    renderBoxUI();
  });

  document.getElementById("box-flavors-list").addEventListener("click", (e) => {
    const btn = e.target.closest(".step-btn");
    if (!btn) return;
    const { action, id } = btn.dataset;
    if (action === "inc") addCookieToBox(id);
    if (action === "dec") removeOneCookieFromBox(id);
  });

  document.querySelectorAll("[data-add-flavor]").forEach((btn) => {
    btn.addEventListener("click", () => {
      addCookieToBox(btn.dataset.addFlavor);
      document.getElementById("caixa").scrollIntoView({ behavior: "smooth" });
    });
  });

  document.getElementById("clear-box-btn").addEventListener("click", () => {
    selectedBoxItems = [];
    renderBoxUI();
  });

  document.getElementById("btn-finish-box").addEventListener("click", () => {
    const counts = {};
    selectedBoxItems.forEach((id) => {
      const c = COOKIES_DATA.find((item) => item.id === id);
      counts[c.name] = (counts[c.name] || 0) + 1;
    });

    const total = calculateBoxTotal();
    const summaryLines = Object.entries(counts)
      .map(([name, qty]) => `• ${qty}x ${name}`)
      .join("\n");

    const message =
      `Oi Elena! 🍪🎀 Montei minha caixa pelo site da *Doce Elena*:\n\n` +
      `*Caixa com ${boxCapacity} Cookies — Total: R$ ${total.toFixed(2).replace(".", ",")}*\n` +
      `${summaryLines}\n\n` +
      `Qual a previsão de entrega/retirada?`;

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank", "noopener");
  });

  renderBoxUI();
}

/* ==========================================================================
   6. CARROSSEL 3D EM LEQUE ("FEITO COM AFETO") + ARRASTE TOUCH/MOUSE
   ========================================================================== */
function initFanCarousel() {
  const stage = document.getElementById("fan-stage");
  const dotsWrap = document.getElementById("fan-dots");
  let activeIdx = 2;

  function renderFan() {
    stage.innerHTML = "";
    dotsWrap.innerHTML = "";

    VIRAL_CARDS.forEach((item, idx) => {
      const offset = idx - activeIdx;
      const abs = Math.abs(offset);

      const card = document.createElement("div");
      card.className = "fan-card";
      card.style.background = item.bg;

      const translateX = offset * 175;
      const translateY = abs * abs * 18;
      const rotateZ = offset * 8;
      const scale = Math.max(1 - abs * 0.08, 0.72);

      card.style.transform = `translateX(${translateX}px) translateY(${translateY}px) rotate(${rotateZ}deg) scale(${scale})`;
      card.style.zIndex = 10 - abs;
      card.style.opacity = abs > 2 ? "0" : "1";

      card.innerHTML = `
        <span class="fan-card-badge">${item.badge}</span>
        <p class="fan-card-quote">${item.quote}</p>
        <span class="fan-card-author">${item.author}</span>
      `;

      card.addEventListener("click", () => {
        activeIdx = idx;
        renderFan();
      });

      stage.appendChild(card);

      const dot = document.createElement("button");
      dot.className = `fan-dot ${idx === activeIdx ? "active" : ""}`;
      dot.setAttribute("aria-label", `Slide ${idx + 1}`);
      dot.addEventListener("click", () => {
        activeIdx = idx;
        renderFan();
      });
      dotsWrap.appendChild(dot);
    });
  }

  document.getElementById("fan-prev").addEventListener("click", () => {
    activeIdx = (activeIdx - 1 + VIRAL_CARDS.length) % VIRAL_CARDS.length;
    renderFan();
  });

  document.getElementById("fan-next").addEventListener("click", () => {
    activeIdx = (activeIdx + 1) % VIRAL_CARDS.length;
    renderFan();
  });

  // Suporte a swipe no celular dentro do leque 3D
  let fanStartX = 0;
  stage.addEventListener("touchstart", (e) => {
    fanStartX = e.touches[0].clientX;
  }, { passive: true });
  stage.addEventListener("touchend", (e) => {
    const diff = e.changedTouches[0].clientX - fanStartX;
    if (diff > 45) {
      activeIdx = (activeIdx - 1 + VIRAL_CARDS.length) % VIRAL_CARDS.length;
      renderFan();
    } else if (diff < -45) {
      activeIdx = (activeIdx + 1) % VIRAL_CARDS.length;
      renderFan();
    }
  });

  renderFan();
}

/* ==========================================================================
   INICIALIZAÇÃO GERAL
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initNavbarAndReveals();
  initSmoothScrollCinema();
  initWeeklyDrop();
  initMatchGame();
  initBoxBuilder();
  initFanCarousel();
});
