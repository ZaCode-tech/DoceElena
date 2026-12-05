/* ==========================================================================
   DOCE ELENA CONFEITARIA — INTERATIVIDADE, FÍSICA DE SCROLL & WHATSAPP
   ========================================================================== */

const WHATSAPP_NUMBER = "5524993176270";

// Catálogo oficial de sabores da Doce Elena
const COOKIES_DATA = [
  {
    id: "tradicional",
    name: "Tradicional Gotas ao Leite",
    shortDesc: "Massa dourada amanteigada com gotas nobres de chocolate ao leite.",
    price: 12.0,
    doughColor: "#D89A5B",
    doughDark: "#A86B32",
    chipColor: "#3A1B0E",
    fillingColor: "#4E2412",
    soldOut: false
  },
  {
    id: "red-velvet",
    name: "Red Velvet White Choc",
    shortDesc: "Massa aveludada de cacau vermelho com gotas cremosas de chocolate branco.",
    price: 14.0,
    doughColor: "#8E1D33",
    doughDark: "#5E1020",
    chipColor: "#FFF6E8",
    fillingColor: "#FFF9F0",
    soldOut: false
  },
  {
    id: "ninho-nutella",
    name: "Ninho com Nutella",
    shortDesc: "Cookie macio de leite Ninho recheado com Nutella pura cremosa.",
    price: 15.0,
    doughColor: "#DFAA6E",
    doughDark: "#B47A3E",
    chipColor: "#4A2311",
    fillingColor: "#2E1308",
    soldOut: false
  },
  {
    id: "duplo-chocolate",
    name: "Duplo Chocolate Cremoso",
    shortDesc: "Massa intensa 100% cacau com gotas meio amargas e recheio de brigadeiro branco.",
    price: 14.0,
    doughColor: "#3D1E14",
    doughDark: "#240F09",
    chipColor: "#F6ECE1",
    fillingColor: "#FFF7EB",
    soldOut: false
  },
  {
    id: "caramelo-belga",
    name: "Caramelo & Gotas Belga",
    shortDesc: "Cookie artesanal com caramelo puxa-puxa, toque de flor de sal e chocolate.",
    price: 14.5,
    doughColor: "#CF8A42",
    doughDark: "#9A5B1F",
    chipColor: "#3C1A0B",
    fillingColor: "#D97B1E",
    soldOut: false
  },
  {
    id: "pistache",
    name: "Pistache & Choc Branco",
    shortDesc: "Forneada limitada com pasta pura de pistache e pedaços de chocolate branco.",
    price: 16.0,
    doughColor: "#B79B58",
    doughDark: "#826C33",
    chipColor: "#FFF7EA",
    fillingColor: "#789B48",
    soldOut: true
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
    quote: "“O Red Velvet chegou quentinho aqui na Taquara! Derrete na boca, surreal!”",
    author: "@isa_girassol • Jacarepaguá",
    bg: "linear-gradient(155deg, #A3223D 0%, #581020 100%)"
  },
  {
    badge: "FORNADA DO DIA",
    quote: "“Nunca comi um cookie tão recheado! O de Ninho com Nutella virou vício aqui em casa.”",
    author: "@lu.sbx • Cliente VIP",
    bg: "linear-gradient(155deg, #5C2E1A 0%, #2B1209 100%)"
  },
  {
    badge: "CAIXA PRESENTE",
    quote: "“Encomendei a caixa com 6 para aniversário e todo mundo perguntou de onde era!”",
    author: "Mariana R. • Freguesia",
    bg: "linear-gradient(155deg, #8B263E 0%, #440E1C 100%)"
  },
  {
    badge: "FEITO COM AFETO",
    quote: "“Dá pra sentir o carinho em cada detalhe, desde a caixinha com laço até a última migalha.”",
    author: "Camila S. • Taquara",
    bg: "linear-gradient(155deg, #6E3B23 0%, #381B0E 100%)"
  }
];

/* ==========================================================================
   GERADOR DE ILUSTRAÇÕES VETORIAIS REALISTAS DE COOKIES
   ========================================================================== */
function createCookieSVG(cookie, size = 180) {
  const uid = `${cookie.id}-${Math.random().toString(36).slice(2, 7)}`;
  return `
    <svg viewBox="0 0 220 220" width="${size}" height="${size}" aria-hidden="true">
      <defs>
        <radialGradient id="grad-${uid}" cx="38%" cy="35%" r="65%">
          <stop offset="0%" stop-color="${cookie.doughColor}" />
          <stop offset="75%" stop-color="${cookie.doughDark}" />
          <stop offset="100%" stop-color="#281108" />
        </radialGradient>
      </defs>
      <!-- Sombra -->
      <ellipse cx="110" cy="198" rx="76" ry="12" fill="rgba(35,12,5,0.22)" />
      <!-- Corpo orgânico do cookie -->
      <path d="M110,16 C142,14 172,30 189,56 C206,82 208,116 194,146 C180,176 151,197 118,200 C85,203 50,189 32,162 C14,135 14,98 29,68 C44,38 78,18 110,16 Z"
            fill="url(#grad-${uid})" />
      <!-- Textura assada -->
      <circle cx="72" cy="64" r="14" fill="${cookie.chipColor}" />
      <circle cx="144" cy="58" r="12" fill="${cookie.chipColor}" />
      <circle cx="112" cy="96" r="16" fill="${cookie.chipColor}" />
      <circle cx="58" cy="122" r="13" fill="${cookie.chipColor}" />
      <circle cx="156" cy="118" r="15" fill="${cookie.chipColor}" />
      <circle cx="96" cy="154" r="14" fill="${cookie.chipColor}" />
      <circle cx="136" cy="162" r="11" fill="${cookie.chipColor}" />
      <!-- Brilhos -->
      <circle cx="68" cy="60" r="3" fill="rgba(255,255,255,0.35)" />
      <circle cx="108" cy="91" r="3.5" fill="rgba(255,255,255,0.35)" />
      <circle cx="152" cy="113" r="3" fill="rgba(255,255,255,0.35)" />
    </svg>
  `;
}

// Torre de 4 metades de cookie empilhadas (igual ao vídeo)
function createCookieTowerSVG(cookie) {
  const layers = [0, 1, 2, 3].map((i) => {
    const y = 20 + i * 66;
    return `
      <g transform="translate(20, ${y})">
        <rect x="10" y="6" width="280" height="52" rx="26" fill="${cookie.doughDark}" />
        <rect x="14" y="4" width="272" height="44" rx="22" fill="${cookie.doughColor}" />
        <!-- Recheio derretendo no corte -->
        <path d="M45,28 Q150,48 255,28 Q230,52 150,50 Q70,52 45,28 Z" fill="${cookie.fillingColor}" />
        <circle cx="75" cy="22" r="9" fill="${cookie.chipColor}" />
        <circle cx="150" cy="20" r="10" fill="${cookie.chipColor}" />
        <circle cx="225" cy="24" r="9" fill="${cookie.chipColor}" />
      </g>
    `;
  }).join("");

  return `<svg viewBox="0 0 340 295" width="100%" aria-hidden="true">${layers}</svg>`;
}

/* ==========================================================================
   1. FALLBACK DA LOGO + NAVBAR SCROLL + MENU MOBILE
   ========================================================================== */
function initNavbarAndLogo() {
  const logoImg = document.getElementById("nav-logo-img");
  logoImg.onerror = () => {
    // Caso logo.png ainda não esteja na pasta, exibe emblema SVG fiel à marca
    logoImg.outerHTML = `
      <svg viewBox="0 0 100 100" width="48" height="48">
        <circle cx="50" cy="50" r="50" fill="#F5E1E6"/>
        <circle cx="50" cy="54" r="22" fill="#D59555"/>
        <circle cx="43" cy="48" r="3.5" fill="#4A2511"/>
        <circle cx="57" cy="52" r="3.5" fill="#4A2511"/>
        <circle cx="49" cy="62" r="3.5" fill="#4A2511"/>
        <path d="M35,34 Q50,24 65,34 Q56,42 50,36 Q44,42 35,34 Z" fill="#F4A8C4"/>
      </svg>
    `;
  };

  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 30);
  });

  const menuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

/* ==========================================================================
   2. HERO: COOKIE PARTINDO NO SCROLL + PARALLAX DE INGREDIENTES
   ========================================================================== */
function initHeroSplitCookie() {
  const leftHalf = document.getElementById("cookie-left");
  const rightHalf = document.getElementById("cookie-right");
  const chocolateStretch = document.getElementById("chocolate-stretch");
  const heroSection = document.getElementById("hero");
  const revealText = document.getElementById("hero-reveal-text");
  const topLine = document.querySelector(".hero-line-top");
  const bottomLine = document.querySelector(".hero-line-bottom");
  const particles = document.querySelectorAll(".float-item");

  const mainCookie = COOKIES_DATA[0];
  leftHalf.innerHTML = createCookieSVG(mainCookie, "100%");
  rightHalf.innerHTML = createCookieSVG(mainCookie, "100%");

  function updateScrollAnimation() {
    const rect = heroSection.getBoundingClientRect();
    const scrollable = heroSection.offsetHeight - window.innerHeight;
    const progress = Math.min(Math.max(-rect.top / scrollable, 0), 1);

    // Separa as metades do cookie horizontalmente conforme o scroll
    const splitOffset = progress * 145;
    const rotateDeg = progress * 12;

    leftHalf.style.transform = `translateX(${-splitOffset}px) rotate(${-rotateDeg}deg)`;
    rightHalf.style.transform = `translateX(${splitOffset}px) rotate(${rotateDeg}deg)`;

    // Estica os fios de chocolate no centro e dissolve quando abre totalmente
    const stretchScale = 0.4 + progress * 1.45;
    const stretchOpacity = Math.max(1 - progress * 1.35, 0);
    chocolateStretch.style.transform = `scaleX(${stretchScale})`;
    chocolateStretch.style.opacity = stretchOpacity;

    // Revela o texto central escondido atrás do cookie
    revealText.style.opacity = Math.min(progress * 2.2, 1);
    revealText.style.transform = `scale(${0.88 + progress * 0.12})`;

    // Afasta levemente as linhas de título
    topLine.style.transform = `translateY(${-progress * 32}px)`;
    bottomLine.style.transform = `translateY(${progress * 32}px)`;
  }

  window.addEventListener("scroll", updateScrollAnimation, { passive: true });
  updateScrollAnimation();

  // Parallax suave com o movimento do mouse
  window.addEventListener("mousemove", (e) => {
    const cx = (e.clientX / window.innerWidth - 0.5) * 2;
    const cy = (e.clientY / window.innerHeight - 0.5) * 2;
    particles.forEach((el) => {
      const speed = parseFloat(el.dataset.speed || "0.05") * 450;
      el.style.transform = `translate(${cx * speed}px, ${cy * speed}px)`;
    });
  });
}

/* ==========================================================================
   3. TORRES DE COOKIES NOS SABORES FULLSCREEN
   ========================================================================== */
function initFlavorTowers() {
  const nutella = COOKIES_DATA.find((c) => c.id === "ninho-nutella");
  const velvet = COOKIES_DATA.find((c) => c.id === "red-velvet");
  const caramelo = COOKIES_DATA.find((c) => c.id === "caramelo-belga");

  document.getElementById("tower-nutella").innerHTML = createCookieTowerSVG(nutella);
  document.getElementById("tower-velvet").innerHTML = createCookieTowerSVG(velvet);
  document.getElementById("tower-caramelo").innerHTML = createCookieTowerSVG(caramelo);
}

/* ==========================================================================
   4. FORNADA DA SEMANA (CARDS + CRONÔMETRO AO VIVO)
   ========================================================================== */
function initWeeklyDrop() {
  const track = document.getElementById("drop-cards-track");

  const cardsHTML = COOKIES_DATA.map((cookie) => `
    <div class="drop-card ${cookie.soldOut ? "sold-out" : ""}">
      ${cookie.soldOut ? '<div class="sold-out-stamp">ESGOTADO</div>' : ""}
      <div class="drop-card-img">${createCookieSVG(cookie, 175)}</div>
      <div>
        <h3>${cookie.name}</h3>
        <p>${cookie.shortDesc}</p>
      </div>
      <div class="drop-card-footer">
        <span class="drop-price">R$ ${cookie.price.toFixed(2).replace(".", ",")}</span>
        <button class="btn-add-drop" data-id="${cookie.id}" ${cookie.soldOut ? "disabled" : ""}>
          ${cookie.soldOut ? "Indisponível" : "+ Na Caixa"}
        </button>
      </div>
    </div>
  `).join("");

  const promoCardHTML = `
    <div class="drop-promo-card">
      <div>
        <span class="eyebrow-gold">ENCOMENDA ESPECIAL</span>
        <h3>NÃO ACHOU SEU FAVORITO?</h3>
        <p style="margin-top:0.8rem;font-size:0.9rem;opacity:0.9;">
          Fazemos fornadas personalizadas para festas, presentes e desejos de última hora!
        </p>
      </div>
      <a href="https://wa.me/${WHATSAPP_NUMBER}?text=Oi%20Elena!%20Quero%20encomendar%20um%20sabor%20especial%20de%20cookie!" target="_blank" rel="noopener" class="btn-pill btn-checkout">
        PEDIR SOB MEDIDA →
      </a>
    </div>
  `;

  track.innerHTML = cardsHTML + promoCardHTML;

  // Botões de navegação horizontal
  document.getElementById("drop-prev").addEventListener("click", () => {
    track.scrollBy({ left: -310, behavior: "smooth" });
  });
  document.getElementById("drop-next").addEventListener("click", () => {
    track.scrollBy({ left: 310, behavior: "smooth" });
  });

  // Botão "+ Na Caixa" rola até a caixa e adiciona o cookie
  track.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-add-drop");
    if (!btn) return;
    addCookieToBox(btn.dataset.id);
    document.getElementById("caixa").scrollIntoView({ behavior: "smooth" });
  });

  // Cronômetro regressivo dinâmico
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
   5. JOGO INTERATIVO "DEU MATCH?" (ARRASTAR CARDS)
   ========================================================================== */
function initMatchGame() {
  const deckFlavors = COOKIES_DATA.filter((c) => !c.soldOut);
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
      .map((c) => `<span class="liked-chip">♥ ${c.name}</span>`)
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
          <span class="pill-tag" style="background:#FFD166;color:#3D1E12;">♥ COMBINOU 100%</span>
          <div class="match-result-art">${createCookieSVG(winner, 165)}</div>
          <div>
            <h3>DEU MATCH COM<br>${winner.name.toUpperCase()}!</h3>
            <p style="font-size:0.85rem;margin-top:0.5rem;opacity:0.9;">${winner.shortDesc}</p>
          </div>
          <button class="btn-pill btn-checkout" id="match-add-box-btn">
            COLOCAR NA MINHA CAIXA →
          </button>
        </div>
      `;
      document.getElementById("match-add-box-btn").addEventListener("click", () => {
        addCookieToBox(winner.id);
        document.getElementById("caixa").scrollIntoView({ behavior: "smooth" });
      });
      return;
    }

    buttonsWrap.style.visibility = "visible";

    // Renderiza até 2 cards empilhados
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
        <div class="swipe-card-art">${createCookieSVG(cookie, 200)}</div>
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
   6. MONTE SUA CAIXA INTERATIVA + CHECKOUT WHATSAPP
   ========================================================================== */
let boxCapacity = 4;
let boxPrice = 48;
let selectedBoxItems = []; // Array de IDs dos cookies

function addCookieToBox(cookieId) {
  const cookie = COOKIES_DATA.find((c) => c.id === cookieId);
  if (!cookie || cookie.soldOut) return;

  if (selectedBoxItems.length >= boxCapacity) {
    // Se a caixa de 2 ou 4 encher, sobe automaticamente para o próximo tamanho se possível
    if (boxCapacity === 2) {
      setBoxSize(4, 48);
    } else if (boxCapacity === 4) {
      setBoxSize(6, 68);
    } else {
      alert("Sua caixa de 6 cookies já está completa! Remova um sabor ou finalize seu pedido.");
      return;
    }
  }
  selectedBoxItems.push(cookieId);
  renderBoxUI();
}

function removeOneCookieFromBox(cookieId) {
  const idx = selectedBoxItems.lastIndexOf(cookieId);
  if (idx !== -1) {
    selectedBoxItems.splice(idx, 1);
    renderBoxUI();
  }
}

function setBoxSize(size, price) {
  boxCapacity = size;
  boxPrice = price;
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

  // Renderiza slots da caixa
  let slotsHTML = "";
  for (let i = 0; i < boxCapacity; i++) {
    const cookieId = selectedBoxItems[i];
    if (cookieId) {
      const cookie = COOKIES_DATA.find((c) => c.id === cookieId);
      slotsHTML += `
        <div class="box-slot filled" data-slot-index="${i}" title="Clique para remover ${cookie.name}">
          ${createCookieSVG(cookie, 120)}
        </div>
      `;
    } else {
      slotsHTML += `<div class="box-slot">${i + 1}</div>`;
    }
  }
  frame.innerHTML = slotsHTML;

  // Renderiza lista de sabores com contadores
  const availableCookies = COOKIES_DATA.filter((c) => !c.soldOut);
  listEl.innerHTML = availableCookies.map((cookie) => {
    const qty = selectedBoxItems.filter((id) => id === cookie.id).length;
    return `
      <div class="box-flavor-row">
        <div class="row-left">
          <div class="row-thumb">${createCookieSVG(cookie, 52)}</div>
          <div class="row-info">
            <strong>${cookie.name}</strong>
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

  // Atualiza barra de status
  const missing = boxCapacity - selectedBoxItems.length;
  if (missing === 0) {
    statusBar.classList.add("ready");
    statusLabel.textContent = `CAIXA CHEIA! • R$ ${boxPrice.toFixed(2).replace(".", ",")}`;
    statusSub.textContent = `Caixa com ${boxCapacity} cookies pronta para envio`;
    finishBtn.disabled = false;
  } else {
    statusBar.classList.remove("ready");
    statusLabel.textContent = `FALTAM ${missing} ${missing === 1 ? "COOKIE" : "COOKIES"}`;
    statusSub.textContent = `Caixa de ${boxCapacity} unidades — R$ ${boxPrice.toFixed(2).replace(".", ",")}`;
    finishBtn.disabled = true;
  }
}

function initBoxBuilder() {
  document.querySelectorAll(".size-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      setBoxSize(Number(tab.dataset.size), Number(tab.dataset.price));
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

  document.getElementById("clear-box-btn").addEventListener("click", () => {
    selectedBoxItems = [];
    renderBoxUI();
  });

  document.getElementById("btn-finish-box").addEventListener("click", () => {
    // Agrupa os sabores escolhidos
    const counts = {};
    selectedBoxItems.forEach((id) => {
      const c = COOKIES_DATA.find((item) => item.id === id);
      counts[c.name] = (counts[c.name] || 0) + 1;
    });

    const summaryLines = Object.entries(counts)
      .map(([name, qty]) => `• ${qty}x ${name}`)
      .join("\n");

    const message =
      `Oi Elena! 🍪🎀 Montei minha caixa pelo site da *Doce Elena*:\n\n` +
      `*Caixa com ${boxCapacity} Cookies — R$ ${boxPrice.toFixed(2).replace(".", ",")}*\n` +
      `${summaryLines}\n\n` +
      `Qual a previsão de entrega/retirada?`;

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank", "noopener");
  });

  renderBoxUI();
}

/* ==========================================================================
   7. CARROSSEL 3D EM LEQUE ("FEITO COM AFETO")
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

      // Posicionamento parabólico em arco 3D igual ao vídeo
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

  renderFan();
}

/* ==========================================================================
   INICIALIZAÇÃO GERAL
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initNavbarAndLogo();
  initHeroSplitCookie();
  initFlavorTowers();
  initWeeklyDrop();
  initMatchGame();
  initBoxBuilder();
  initFanCarousel();
});
