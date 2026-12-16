// =====================================================
// PRIMEHOMES — MAIN JAVASCRIPT (LAYER-BY-LAYER SLIDER)
// =====================================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

function createPropertyCard(property) {
  const badgeClass = property.type === "sale" ? "badge-sale" : "badge-rent";
  const badgeText = property.type === "sale" ? "For Sale" : "For Rent";

  const whatsappMsg = encodeURIComponent(
    `Hello PrimeHomes, I'm interested in "${property.title}" (${property.location}) listed at ${formatNaira(property.price)}.`
  );

  // Combine main image + 5 interior images into one ordered gallery array
  const allImages = [property.image, ...(property.interiors || [])];

  // Build slider slides (one image per layer)
  const slidesHTML = allImages
    .map(
      (img, index) => `
        <div class="slider-slide ${index === 0 ? "active" : ""}">
          <img src="${img}" alt="${property.title} photo ${index + 1}"
               onerror="this.src='https://via.placeholder.com/400x250?text=PrimeHomes'" />
        </div>
      `
    )
    .join("");

  return `
    <div class="property-card">
      <div class="img-wrap card-slider" data-current="0" data-total="${allImages.length}">
        ${slidesHTML}
        <span class="badge ${badgeClass}">${badgeText}</span>

        <button class="slider-btn slider-prev" onclick="slideCard(this, -1)">‹</button>
        <button class="slider-btn slider-next" onclick="slideCard(this, 1)">›</button>
        <div class="slider-counter">1 / ${allImages.length}</div>
      </div>

      <div class="card-body">
        <div class="price">
          ${formatNaira(property.price)}
          <span class="usd">~ ${formatUSD(property.priceUSD)}</span>
        </div>
        <h3>${property.title}</h3>
        <div class="location">📍 ${property.location}</div>
        <div class="features">
          <span>🛏 ${property.bedrooms} Beds</span>
          <span>🛁 ${property.bathrooms} Baths</span>
          <span>📐 ${property.area}</span>
        </div>
        <div class="card-actions">
          <a href="property.html?id=${property.id}" class="btn btn-navy">View Details</a>
          <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMsg}"
             target="_blank" class="btn btn-gold">WhatsApp</a>
        </div>
      </div>
    </div>
  `;
}

// ---------- SLIDER LOGIC ----------
function slideCard(btn, direction) {
  const slider = btn.closest(".card-slider");
  const slides = slider.querySelectorAll(".slider-slide");
  const counter = slider.querySelector(".slider-counter");
  let current = parseInt(slider.dataset.current);

  slides[current].classList.remove("active");
  current = (current + direction + slides.length) % slides.length;
  slides[current].classList.add("active");

  slider.dataset.current = current;
  counter.textContent = `${current + 1} / ${slides.length}`;
}

// ---------- HOMEPAGE ----------
const featuredGrid = document.getElementById("featuredGrid");
if (featuredGrid) {
  const featured = properties.slice(0, 20);
  featuredGrid.innerHTML = featured.map(createPropertyCard).join("");
}

// ---------- PROPERTIES PAGE ----------
const propertyGrid = document.getElementById("propertyGrid");
if (propertyGrid) {
  let currentType = "all";
  let currentSearch = "";

  function renderProperties() {
    let filtered = properties;

    if (currentType !== "all") {
      filtered = filtered.filter((p) => p.type === currentType);
    }

    if (currentSearch.trim() !== "") {
      const q = currentSearch.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q)
      );
    }

    if (filtered.length === 0) {
      propertyGrid.innerHTML = `
        <div class="empty-state">
          <h3>No properties found</h3>
          <p>Try adjusting your search or filter.</p>
        </div>
      `;
    } else {
      propertyGrid.innerHTML = filtered.map(createPropertyCard).join("");
    }
  }

  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      currentSearch = e.target.value;
      renderProperties();
    });
  }

  const typeFilter = document.getElementById("typeFilter");
  if (typeFilter) {
    typeFilter.addEventListener("change", (e) => {
      currentType = e.target.value;
      document.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.type === currentType);
      });
      renderProperties();
    });
  }

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentType = btn.dataset.type;
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      if (typeFilter) typeFilter.value = currentType;
      renderProperties();
    });
  });

  renderProperties();
}

// ---------- PROPERTY DETAILS PAGE ----------
const detailContainer = document.getElementById("detailContainer");
if (detailContainer) {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id"));
  const property = properties.find((p) => p.id === id);

  if (!property) {
    detailContainer.innerHTML = `
      <div class="empty-state">
        <h3>Property not found</h3>
        <p><a href="properties.html" style="color:#d4a24e;">← Back to all properties</a></p>
      </div>
    `;
  } else {
    const badgeText = property.type === "sale" ? "For Sale" : "For Rent";
    const whatsappMsg = encodeURIComponent(
      `Hello PrimeHomes, I'm interested in "${property.title}" (${property.location}) listed at ${formatNaira(property.price)}.`
    );

    document.title = `${property.title} — PrimeHomes`;

    const allImages = [property.image, ...(property.interiors || [])];

    const interiorsHTML = allImages
      .map(
        (img, index) => `
          <div class="interior-photo">
            <img src="${img}" alt="${property.title} photo ${index + 1}"
                 onerror="this.src='https://via.placeholder.com/400x260?text=Photo+${index + 1}'" />
          </div>
        `
      )
      .join("");

    detailContainer.innerHTML = `
      <a href="properties.html" style="color:#0a1f3c; font-weight:600;">← Back to Properties</a>
      <div class="property-detail">
        <div class="detail-img">
          <img src="${property.image}" alt="${property.title}"
               onerror="this.src='https://via.placeholder.com/800x450?text=PrimeHomes'" />
        </div>
        <div class="detail-body">
          <span class="badge ${property.type === "sale" ? "badge-sale" : "badge-rent"}"
                style="position:static; display:inline-block; margin-bottom:1rem;">
            ${badgeText}
          </span>
          <h1>${property.title}</h1>
          <div class="detail-location">📍 ${property.location}</div>
          <div class="detail-price">
            ${formatNaira(property.price)}
            <span class="usd">~ ${formatUSD(property.priceUSD)}</span>
          </div>
          <div class="detail-stats">
            <div class="stat"><strong>${property.bedrooms}</strong><span>Bedrooms</span></div>
            <div class="stat"><strong>${property.bathrooms}</strong><span>Bathrooms</span></div>
            <div class="stat"><strong>${property.area}</strong><span>Area</span></div>
          </div>
          <p>${property.description}</p>

          <h3 style="color:#0a1f3c; margin: 2rem 0 1rem;">All Photos</h3>
          <div class="interiors-grid">
            ${interiorsHTML}
          </div>

          <div style="display:flex; gap:1rem; flex-wrap:wrap; margin-top:2rem;">
            <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMsg}"
               target="_blank" class="btn btn-gold">💬 Contact Agent on WhatsApp</a>
            <a href="contact.html" class="btn btn-navy">More Info</a>
          </div>
        </div>
      </div>
    `;
  }
}

// ---------- CONTACT FORM ----------
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const text = encodeURIComponent(
      `Hello PrimeHomes,\n\nName: ${name}\nEmail: ${email}\n\nMessage: ${message}`
    );

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
  });
}