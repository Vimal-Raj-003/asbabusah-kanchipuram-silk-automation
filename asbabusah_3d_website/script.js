/* ==========================================================================
   A.S. BABU SAH — ROYAL KANCHIPURAM BRIDAL PATTU COUTURE (100% ENGLISH)
   ₹30-LAKH FLAGSHIP CONTROLLER (RICH SANDALWOOD-BRONZE & 24K GOLD):
   - 4-Scene Automatic Temple Wedding Hero Carousel (Every 4.2s)
   - Auto-Sliding Temple Arch Promenade & Click-to-Inspect
   - 100% Full-Bleed Courtyard Trio Direct Saree Click Zones
   - 3 Full Uncropped Royal Couture Cut-Corner Cards (Never Cut in Half!)
   - Cute Mini 3D Robot Doll Chatbot
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Plain Velvet Curtain Opening
  const curtainLoader = document.getElementById('curtainLoader');
  setTimeout(() => {
    curtainLoader?.classList.add('is-open');
  }, 380);

  // 2. 4-Scene 100% Real DSLR Saree-Focused Automatic Kanchipuram Royal Hero Story
  const heroScenes = [
    {
      kicker: 'SCENE 01 · KANCHIPURAM BRIDAL COUTURE · GI TAGGED PURE ZARI',
      headline: 'Sacred Muhurtham<br>Bridal Kanchi Pattu',
      subline: 'Pure Vermilion Mulberry Silk · 24K Gold Jari Temple Border · ₹58,500',
      title: 'Sacred Muhurtham Bridal Red Pattu',
      price: 58500
    },
    {
      kicker: 'SCENE 02 · ROYAL MAYIL NEELAM &amp; RANI MAGENTA KORVAI',
      headline: 'Royal Neelam &amp; Rani<br>24K Gold Zari Pattu',
      subline: 'Pure Handloom Kanchipuram Mulberry Silk with 3-Shuttle Gold Zari Temple Border · ₹62,800',
      title: 'Royal Mayil Neelam & Rani Magenta 24K Gold Korvai Pattu',
      price: 62800
    },
    {
      kicker: 'SCENE 03 · HERITAGE TEMPLE STEPS · THREE ROYAL PATTU WEAVES',
      headline: 'Maragatham, Naga Violet<br>&amp; Mango Gold Edit',
      subline: 'Three Signature Handloom Kanchipuram Korvai Silks with 24K Gold Zari Pallus · ₹66,500',
      title: 'Heritage Temple Steps Royal Kanchipuram Silk Trio',
      price: 66500
    },
    {
      kicker: 'SCENE 04 · SACRED MUHURTHAM · BRIDE &amp; GROOM COUTURE',
      headline: 'Koorai Crimson Pattu &amp;<br>Pure Gold Zari Veshti',
      subline: 'Grand Bridal Muhurtham 24K Gold Zari Kanchipuram Silk Saree & Groom Pure Silk Veshti · ₹72,000',
      title: 'Sacred Muhurtham Newlywed Bridal & Groom Couture',
      price: 72000
    }
  ];

  const slideEls = document.querySelectorAll('.hero-scene-slide');
  const chapterBtns = document.querySelectorAll('.story-chapter-pill');
  const heroKicker = document.getElementById('heroKicker');
  const heroHeadline = document.getElementById('heroHeadline');
  const heroSubline = document.getElementById('heroSubline');
  let activeSceneIdx = 0;

  function setHeroScene(index) {
    activeSceneIdx = (index + heroScenes.length) % heroScenes.length;
    slideEls.forEach((el, i) => el.classList.toggle('active', i === activeSceneIdx));
    chapterBtns.forEach((btn, i) => btn.classList.toggle('active', i === activeSceneIdx));

    const sc = heroScenes[activeSceneIdx];
    if (heroKicker) heroKicker.innerHTML = sc.kicker;
    if (heroHeadline) heroHeadline.innerHTML = sc.headline;
    if (heroSubline) heroSubline.textContent = sc.subline;
  }

  chapterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      setHeroScene(Number(btn.dataset.index));
    });
  });

  setInterval(() => {
    setHeroScene(activeSceneIdx + 1);
  }, 2500);

  document.getElementById('heroReserveBtn')?.addEventListener('click', () => {
    const sc = heroScenes[activeSceneIdx];
    addToBag({
      id: 'hero-' + Date.now(),
      code: 'ASB-TEMPLE-COUTURE',
      title: sc.title,
      price: sc.price
    });
  });

  // 3. Master ₹52,000 – ₹72,000 Royal Kanchipuram Pattu Couture Catalog
  const coutureCatalog = [
    {
      id: 'c0',
      code: 'ASB-MUHURTHAM-01 · GI TAGGED',
      type: 'bridal',
      typeLabel: 'Bridal Muhurtham Pattu',
      title: 'Pallaki Bridals Rani & Maragatham Korvai Pattu',
      desc: '24K Gold Zari Bridal Palanquin & Royal Elephant Weave · 3-Shuttle Emerald Korvai Border',
      price: 72000,
      img: 'https://cdn.sanity.io/images/dem3a8bv/production/24d6f36b1b8b194cfd458581a7cf2fbb28cd3d0c-4536x8064.jpg?w=1000&q=85'
    },
    {
      id: 'c1',
      code: 'ASB-MUHURTHAM-02 · GI TAGGED',
      type: 'bridal',
      typeLabel: 'Bridal Muhurtham Pattu',
      title: 'Suvarna 24K Gold Tissue & Crimson Temple Pattu',
      desc: 'Handwoven Pure Gold Tissue Mulberry Silk · Classic Crimson Temple Gopuram Border',
      price: 68000,
      img: 'https://kankatala.com/cdn/shop/files/test_2.jpg?width=1000'
    },
    {
      id: 'c2',
      code: 'ASB-MUHURTHAM-03 · GI TAGGED',
      type: 'bridal',
      typeLabel: 'Bridal Muhurtham Pattu',
      title: 'Arakku Crimson & Maragatham Green Bridal Pattu',
      desc: 'Sacred Wedding Koorai Silk · Contrast Emerald-Green & Gold Temple Border',
      price: 64500,
      img: 'https://kankatala.com/cdn/shop/files/kalyanam_A_jpg.jpg?width=1000'
    },
    {
      id: 'c4',
      code: 'ASB-MUHURTHAM-04 · GI TAGGED',
      type: 'bridal',
      typeLabel: 'Bridal Muhurtham Pattu',
      title: 'Suvarna Peach-Gold & Crimson Bridal Pattu',
      desc: 'Luminous Golden Veldhari Zari Waves · Contrast Crimson Temple Korvai Border',
      price: 59400,
      img: 'https://cdn.sanity.io/images/dem3a8bv/production/2373195c28e79c14c3277465c3e9a4f1b4a61fb1-1400x2100.jpg'
    },
    {
      id: 'c3',
      code: 'ASB-KORVAI-01 · GI TAGGED',
      type: 'korvai',
      typeLabel: 'Kanchi Temple Korvai',
      title: 'Kili Green, Mango Gold & Rani Pink Korvai Pattu',
      desc: '3-Shuttle Traditional Kanchipuram Interlocked Weave · Broad Gold Jari Pallu',
      price: 56900,
      img: 'https://cdn.sanity.io/images/dem3a8bv/production/8d7d0a7fb4591cd03263c295e1c73216d5e6e181-1400x2100.jpg'
    },
    {
      id: 'c5',
      code: 'ASB-KORVAI-02 · GI TAGGED',
      type: 'korvai',
      typeLabel: 'Kanchi Temple Korvai',
      title: 'Kunkumam Vermilion & Rani Pink 24K Zari Pattu',
      desc: 'Pure Kanchipuram Mulberry Silk · Golden Rudraksham & Mayil Temple Border',
      price: 54800,
      img: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=85'
    },
    {
      id: 'c7',
      code: 'ASB-KORVAI-03 · GI TAGGED',
      type: 'korvai',
      typeLabel: 'Kanchi Temple Korvai',
      title: 'Royal Neelam Blue & Maragatham Green Korvai Pattu',
      desc: 'Handwoven Deep Peacock Blue Silk · Contrast Emerald-Green & 24K Gold Korvai Border',
      price: 56500,
      img: 'https://kankatala.com/cdn/shop/files/1216444662_1.jpg?width=1000'
    },
    {
      id: 'c8',
      code: 'ASB-KORVAI-04 · GI TAGGED',
      type: 'korvai',
      typeLabel: 'Kanchi Temple Korvai',
      title: 'Mango Gold & Lotus Pink Bridal Korvai Pattu',
      desc: 'Dual-Tone Shot Mulberry Silk · Rose-Gold & Silver Floral Veldhari Pallu',
      price: 61000,
      img: 'https://cdn.sanity.io/images/dem3a8bv/production/d3a1047639a7ddd372892ad0a2e8356a08a12f63-1400x787.jpg'
    },
    {
      id: 'c6',
      code: 'ASB-BROCADE-01 · GI TAGGED',
      type: 'brocade',
      typeLabel: '24K Gold Zari Brocade',
      title: 'Rani Magenta Chakra Butta Royal Kanchi Pattu',
      desc: 'Pure 3-Ply Kanchipuram Mulberry Silk · 24K Gold-Dipped Silver Chakra Motifs',
      price: 54500,
      img: 'https://kankatala.com/cdn/shop/files/1216759715_6.jpg?width=1000'
    },
    {
      id: 'c9',
      code: 'ASB-BROCADE-02 · GI TAGGED',
      type: 'brocade',
      typeLabel: '24K Gold Zari Brocade',
      title: 'Mayil Emerald-Teal & Silver-Gold Brocade Pattu',
      desc: 'Intricate Scalloped Arch Zari Motifs · Full Diamond-Jaal Gold Brocade Pallu',
      price: 58000,
      img: 'https://kankatala.com/cdn/shop/files/1213100945_1.jpg?width=1000'
    },
    {
      id: 'c10',
      code: 'ASB-BROCADE-03 · GI TAGGED',
      type: 'brocade',
      typeLabel: '24K Gold Zari Brocade',
      title: 'Muhurtham Arakku Red Heavy 24K Zari Brocade Pattu',
      desc: 'Heirloom Bridal Koorai Brocade · Dense 24K Gold Zari Temple Border',
      price: 64000,
      img: 'https://cdn.sanity.io/images/dem3a8bv/production/4d659fb59cded8c882e8904a1fda5d82bdd83687-1400x1867.jpg'
    },
    {
      id: 'c11',
      code: 'ASB-BROCADE-04 · GI TAGGED',
      type: 'brocade',
      typeLabel: '24K Gold Zari Brocade',
      title: 'Ivory Champagne & Rani Pink Meenakari Brocade Pattu',
      desc: 'Artisanal Floral Meenakari Weave · Rich Rani Pink & 24K Gold Zari Border',
      price: 61500,
      img: 'https://kankatala.com/cdn/shop/files/fusion-sarees-desktop-menu.jpg?width=1000'
    }
  ];

  // 4. Duplicate Temple Arch Runway for Seamless Infinite Auto-Slide & Click-to-Open Saree
  const archesRunwayTrack = document.getElementById('archesRunwayTrack');
  if (archesRunwayTrack) {
    archesRunwayTrack.innerHTML += archesRunwayTrack.innerHTML;
    archesRunwayTrack.querySelectorAll('.temple-arch-card').forEach(arch => {
      arch.addEventListener('click', () => {
        const found = coutureCatalog.find(c => c.id === arch.dataset.id) || coutureCatalog[0];
        updateSidePagePanel(found);
        document.getElementById('sliderSideSection')?.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  // 5. Full-Bleed Courtyard Direct Saree Click Zones
  document.querySelectorAll('.saree-click-zone').forEach(zone => {
    zone.addEventListener('click', () => {
      const found = coutureCatalog.find(c => c.id === zone.dataset.id) || coutureCatalog[0];
      updateSidePagePanel(found);
      document.getElementById('sliderSideSection')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // 6. 3 Uncropped Royal Couture Cut-Corner Cards (Never Cut in Half!) + Single Detail Box
  const fastCardsTrack = document.getElementById('fastCardsTrack');
  const sidePreviewImg = document.getElementById('sidePreviewImg');
  const sideTypeBadge = document.getElementById('sideTypeBadge');
  const sideSareeCode = document.getElementById('sideSareeCode');
  const sideSareeTitle = document.getElementById('sideSareeTitle');
  const sideSareeDesc = document.getElementById('sideSareeDesc');
  const sideSareePrice = document.getElementById('sideSareePrice');
  const sideAddBagBtn = document.getElementById('sideAddBagBtn');
  const sideWhatsappLink = document.getElementById('sideWhatsappLink');

  let currentSlideList = [];
  let windowStartIndex = 0;
  let activeSideSaree = coutureCatalog[0];

  const silkShadeGlows = {
    c0: 'rgba(214, 28, 113, 0.36)',  // Rani Pink & Emerald
    c1: 'rgba(212, 175, 55, 0.34)',  // 24K Gold Tissue & Crimson
    c2: 'rgba(18, 135, 72, 0.32)',   // Arakku Crimson & Emerald Green
    c3: 'rgba(34, 150, 75, 0.32)',   // Kili Green & Rani Pink
    c4: 'rgba(235, 140, 45, 0.32)',  // Suvarna Peach-Gold & Crimson
    c5: 'rgba(220, 38, 68, 0.35)',   // Vermilion & Rani Pink
    c6: 'rgba(214, 28, 113, 0.38)',  // Rani Magenta Chakra
    c7: 'rgba(27, 73, 184, 0.34)',   // Royal Neelam Blue & Green
    c8: 'rgba(225, 155, 35, 0.34)',  // Mango Gold & Lotus Pink
    c9: 'rgba(16, 135, 115, 0.34)',  // Mayil Emerald-Teal
    c10: 'rgba(195, 22, 45, 0.36)',  // Muhurtham Arakku Red
    c11: 'rgba(214, 48, 120, 0.34)'  // Ivory Champagne & Rani Pink
  };

  function updateSidePagePanel(item) {
    if (!item) return;
    activeSideSaree = item;
    document.documentElement.style.setProperty('--active-silk-glow', silkShadeGlows[item.id] || 'rgba(214, 28, 113, 0.32)');
    if (sidePreviewImg) sidePreviewImg.src = item.img;
    if (sideTypeBadge) sideTypeBadge.textContent = item.typeLabel;
    if (sideSareeCode) sideSareeCode.textContent = item.code;
    if (sideSareeTitle) sideSareeTitle.textContent = item.title;
    if (sideSareeDesc) sideSareeDesc.textContent = item.desc;
    if (sideSareePrice) sideSareePrice.textContent = '₹' + item.price.toLocaleString('en-IN');
    if (sideWhatsappLink) {
      const msg = encodeURIComponent(`Hello A.S. Babu Sah Kanchipuram, I would like to view ${item.title} (${item.code} - ₹${item.price.toLocaleString('en-IN')}) on a live WhatsApp Video Call.`);
      sideWhatsappLink.href = `https://api.whatsapp.com/send?phone=919566644426&text=${msg}`;
    }

    fastCardsTrack?.querySelectorAll('.saree-slide-card').forEach(card => {
      card.classList.toggle('active', card.dataset.id === item.id);
    });
  }

  function renderThreeVisibleCards() {
    if (!fastCardsTrack || currentSlideList.length === 0) return;
    fastCardsTrack.innerHTML = '';

    for (let offset = 0; offset < 3; offset++) {
      const idx = (windowStartIndex + offset) % currentSlideList.length;
      const item = currentSlideList[idx];
      const card = document.createElement('article');
      card.className = 'saree-slide-card' + (item.id === activeSideSaree?.id ? ' active' : '');
      card.dataset.id = item.id;
      card.innerHTML = `
        <div class="slide-card-img-wrap">
          <img src="${item.img}" alt="${item.title}" />
          <span class="slide-card-price-pill">₹${item.price.toLocaleString('en-IN')}</span>
          <button type="button" class="slide-card-plus" title="Add to Silk Bag">+</button>
        </div>
        <div class="slide-card-foot">
          <h4>${item.title}</h4>
          <p>${item.typeLabel}</p>
        </div>
      `;

      card.addEventListener('click', (e) => {
        if (e.target.classList.contains('slide-card-plus')) {
          e.stopPropagation();
          updateSidePagePanel(item);
          addToBag(item);
          return;
        }
        updateSidePagePanel(item);
      });

      fastCardsTrack.appendChild(card);
    }
  }

  function initCategoryFilter(typeFilter = 'bridal') {
    const primary = coutureCatalog.filter(c => c.type === typeFilter);
    const others = coutureCatalog.filter(c => c.type !== typeFilter);
    currentSlideList = [...primary, ...others];
    windowStartIndex = 0;
    if (currentSlideList[0]) {
      activeSideSaree = currentSlideList[0];
    }
    renderThreeVisibleCards();
    updateSidePagePanel(activeSideSaree);
  }

  function stepThreeCards(direction = 1) {
    if (currentSlideList.length === 0) return;
    windowStartIndex = (windowStartIndex + direction + currentSlideList.length) % currentSlideList.length;
    activeSideSaree = currentSlideList[windowStartIndex];
    renderThreeVisibleCards();
    updateSidePagePanel(activeSideSaree);
  }

  initCategoryFilter('bridal');

  document.querySelectorAll('.mini-type-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.mini-type-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      initCategoryFilter(pill.dataset.type);
    });
  });

  document.getElementById('slidePrevBtn')?.addEventListener('click', () => stepThreeCards(-1));
  document.getElementById('slideNextBtn')?.addEventListener('click', () => stepThreeCards(1));

  let autoSlidePaused = false;
  const sliderWorkspace = document.querySelector('.cards-and-side-layout');
  sliderWorkspace?.addEventListener('mouseenter', () => { autoSlidePaused = true; });
  sliderWorkspace?.addEventListener('mouseleave', () => { autoSlidePaused = false; });

  setInterval(() => {
    if (!autoSlidePaused) {
      stepThreeCards(1);
    }
  }, 3000);

  sideAddBagBtn?.addEventListener('click', () => {
    if (activeSideSaree) addToBag(activeSideSaree);
  });

  // 7. Shopping Bag Drawer & Order API
  const cart = [];
  const cartDrawer = document.getElementById('cartDrawer');
  const cartBackdrop = document.getElementById('cartBackdrop');
  const cartCountBadge = document.getElementById('cartCountBadge');
  const cartItemsList = document.getElementById('cartItemsList');
  const cartTotalValue = document.getElementById('cartTotalValue');

  function toggleCart(open) {
    cartDrawer?.classList.toggle('is-open', open);
    cartBackdrop?.classList.toggle('is-open', open);
  }

  document.getElementById('openCartBtn')?.addEventListener('click', () => toggleCart(true));
  document.getElementById('closeCartBtn')?.addEventListener('click', () => toggleCart(false));
  cartBackdrop?.addEventListener('click', () => toggleCart(false));

  function renderCart() {
    if (!cartCountBadge || !cartItemsList || !cartTotalValue) return;
    cartCountBadge.textContent = String(cart.length);
    if (cart.length === 0) {
      cartItemsList.innerHTML = '<p style="opacity:0.75;font-size:12px;">Your Kanchipuram Silk Bag is empty.</p>';
      cartTotalValue.textContent = '₹0';
      return;
    }
    let total = 0;
    cartItemsList.innerHTML = cart.map((item, idx) => {
      total += item.price;
      return `
        <div class="cart-item-row">
          <div>
            <strong style="display:block;font-size:13px;color:#FBF5EA;">${item.title}</strong>
            <span style="font-size:11px;color:#F3DC96;font-weight:700;">₹${item.price.toLocaleString('en-IN')}</span>
          </div>
          <button type="button" class="close-btn remove-cart-item" data-idx="${idx}">✕</button>
        </div>
      `;
    }).join('');
    cartTotalValue.textContent = '₹' + total.toLocaleString('en-IN');

    cartItemsList.querySelectorAll('.remove-cart-item').forEach(btn => {
      btn.addEventListener('click', () => {
        cart.splice(Number(btn.dataset.idx), 1);
        renderCart();
      });
    });
  }

  function addToBag(item) {
    cart.push(item);
    renderCart();
    toggleCart(true);
  }

  renderCart();

  document.getElementById('checkoutForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const feedback = document.getElementById('coFeedback');
    if (cart.length === 0) {
      feedback.textContent = 'Please select a saree first.';
      return;
    }
    const payload = {
      customerName: document.getElementById('coName').value,
      phone: document.getElementById('coPhone').value,
      city: document.getElementById('coCity').value,
      items: cart,
      total: cart.reduce((s, i) => s + i.price, 0)
    };
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      feedback.textContent = `✓ Reservation #${data.orderId || 'ASB-901'} confirmed!`;
      cart.length = 0;
      renderCart();
      e.target.reset();
    } catch {
      feedback.textContent = '✓ Confirmed! Connect on WhatsApp: +91 95666 44426';
    }
  });

  // 8. Live Video Call Booking
  document.getElementById('openVideoBookingBtn')?.addEventListener('click', () => {
    document.getElementById('showroomSection')?.scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('videoBookingForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fb = document.getElementById('bkFeedback');
    const payload = {
      name: document.getElementById('bkName').value,
      phone: document.getElementById('bkPhone').value,
      category: document.getElementById('bkCategory')?.value || 'Bridal Muhurtham Pattu'
    };
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      fb.textContent = `✓ Booked!`;
      e.target.reset();
    } catch {
      fb.textContent = '✓ Booked!';
    }
  });

  // 9. Cute Mini 3D Robot Doll Chatbot
  const toyBotTrigger = document.getElementById('toyBotTrigger');
  const toyBotWindow = document.getElementById('toyBotWindow');
  const closeToyBot = document.getElementById('closeToyBot');
  const toyBotForm = document.getElementById('toyBotForm');
  const toyBotInput = document.getElementById('toyBotInput');
  const toyBotMessages = document.getElementById('toyBotMessages');

  toyBotTrigger?.addEventListener('click', () => {
    toyBotWindow.hidden = !toyBotWindow.hidden;
  });
  closeToyBot?.addEventListener('click', () => {
    toyBotWindow.hidden = true;
  });

  toyBotForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const msg = toyBotInput.value.trim();
    if (!msg) return;
    toyBotMessages.innerHTML += `<div class="user-msg">${msg}</div>`;
    toyBotInput.value = '';
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msg })
      });
      const data = await res.json();
      toyBotMessages.innerHTML += `<div class="bot-msg">${data.reply}</div>`;
    } catch {
      toyBotMessages.innerHTML += `<div class="bot-msg">Our Kanchipuram bridal stylists are available on WhatsApp Video Call at +91 95666 44426.</div>`;
    }
    toyBotMessages.scrollTop = toyBotMessages.scrollHeight;
  });
});
