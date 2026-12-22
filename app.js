import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore, doc, getDoc, collection, getDocs } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyBBFi6XGAsdENyNGzHlIAjxlcqwGA9f0Cc",
    authDomain: "kpwebsite-83a6b.firebaseapp.com",
    projectId: "kpwebsite-83a6b",
    storageBucket: "kpwebsite-83a6b.firebasestorage.app",
    messagingSenderId: "489955386353",
    appId: "1:489955386353:web:57ff0a92fb9dc3bd189a50",
    measurementId: "G-PV7PNYLMB4"
};

const SITE_ID = "test-plumbing";

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

/* ============================================================================
 * TEMPLATE DEFAULTS (SWAP THIS SINGLE OBJECT FOR FUTURE CLIENT TEMPLATES)
 * All fallback copy, theme settings, and royalty-free stock photos live here.
 * Any non-empty field saved in Firestore (sites/{SITE_ID}/content/data) overrides these.
 * ============================================================================ */
const DEFAULTS = {
    theme: {
        accentColor: "#2563EB",
        accentHover: "#3B82F6",
        bgColor: "#0F172A",
        cardColor: "#1E293B",
        textColor: "#F8FAFC",
        mutedColor: "#94A3B8",
        headingFont: "Inter",
        bodyFont: "Inter",
        buttonRadius: "10px",
        buttonStyle: "solid",
        layoutStyle: "trade-bold"
    },
    branding: {
        bizName: "Test Plumbing",
        tagline: "Fast, Honest & Licensed Plumbing",
        logoUrl: "",
        phone: "(555) 019-2834",
        email: "hello@testplumbing.example",
        address: "123 Main Street, Anytown, USA",
        serviceAreas: "Greater Metro Area, Northside, Oak Creek, Riverdale, Brookfield",
        facebookUrl: "",
        instagramUrl: "",
        googleReviewUrl: "",
        bannerActive: false,
        bannerText: ""
    },
    hero: {
        heroWhite: "Reliable Plumbing.",
        heroYellow: "Done Right First Time.",
        heroDesc: "From leaky pipes and clogged drains to water heater replacements and full fixture upgrades, Test Plumbing delivers prompt, clean, and dependable service.",
        primaryCtaLabel: "Call for Fast Service",
        primaryCtaHref: "tel:5550192834",
        secondaryCtaLabel: "Explore Services",
        secondaryCtaHref: "#services",
        heroBg: "https://images.pexels.com/photos/6419128/pexels-photo-6419128.jpeg?auto=compress&cs=tinysrgb&w=1600",
        heroAlt: "Licensed plumber installing copper and steel pipe fittings",
        heroOpacity: 78,
        sections: {
            promoSlider: true,
            featuredProjects: true,
            services: true,
            reviews: true,
            faqLink: true
        }
    },
    promoSlides: [],
    services: [
        {
            id: "svc-1",
            active: true,
            order: 1,
            icon: "🔧",
            title: "Leak Detection & Pipe Repair",
            description: "Fast diagnostics and durable copper, PEX, and PVC repairs for hidden leaks, burst pipes, and main shut-off valves.",
            imageUrl: "https://images.pexels.com/photos/15206136/pexels-photo-15206136.jpeg?auto=compress&cs=tinysrgb&w=900",
            alt: "Plumbing pipe repair and leak detection service"
        },
        {
            id: "svc-2",
            active: true,
            order: 2,
            icon: "🔥",
            title: "Water Heater Service",
            description: "Expert repair and installation of high-efficiency tank and tankless water heaters for reliable hot water year-round.",
            imageUrl: "https://images.pexels.com/photos/36376997/pexels-photo-36376997.jpeg?auto=compress&cs=tinysrgb&w=900",
            alt: "Water heater piping and pressure gauge assembly"
        },
        {
            id: "svc-3",
            active: true,
            order: 3,
            icon: "🚿",
            title: "Drain Cleaning & Clearing",
            description: "Thorough clearing of slow or backed-up kitchen, bath, laundry, and main sewer drains without harsh chemicals.",
            imageUrl: "https://images.pexels.com/photos/16509869/pexels-photo-16509869.jpeg?auto=compress&cs=tinysrgb&w=900",
            alt: "Technician using wrench on drain line and fittings"
        },
        {
            id: "svc-4",
            active: true,
            order: 4,
            icon: "🚰",
            title: "Fixtures & Remodels",
            description: "Clean installation of kitchen faucets, bathroom sinks, toilets, garbage disposals, sump pumps, and remodel rough-ins.",
            imageUrl: "https://images.pexels.com/photos/5524292/pexels-photo-5524292.jpeg?auto=compress&cs=tinysrgb&w=900",
            alt: "Modern stainless steel kitchen faucet and sink installation"
        }
    ],
    gallery: [
        {
            id: "gal-1",
            active: true,
            order: 1,
            category: "Pipe & Valve",
            stage: "Completed",
            title: "Main Shut-Off & Copper Manifold Upgrade",
            description: "Replaced corroded gate valves with quarter-turn ball valves and pressure-tested copper supply lines.",
            imageUrl: "https://images.pexels.com/photos/6419128/pexels-photo-6419128.jpeg?auto=compress&cs=tinysrgb&w=1000",
            alt: "Plumber tightening new steel and copper pipe fittings"
        },
        {
            id: "gal-2",
            active: true,
            order: 2,
            category: "Water Heaters",
            stage: "Completed",
            title: "Commercial-Grade Boiler & Gauge Assembly",
            description: "Installed new isolation valves, expansion tank, and calibrated pressure gauges for steady hot water delivery.",
            imageUrl: "https://images.pexels.com/photos/36376997/pexels-photo-36376997.jpeg?auto=compress&cs=tinysrgb&w=1000",
            alt: "Stainless steel water heating manifold with pressure gauges"
        },
        {
            id: "gal-3",
            active: true,
            order: 3,
            category: "Kitchen & Bath",
            stage: "Completed",
            title: "Pull-Down Stainless Kitchen Faucet",
            description: "Upgraded kitchen sink supply lines, basket strainer, and high-arc stainless steel faucet.",
            imageUrl: "https://images.pexels.com/photos/5524292/pexels-photo-5524292.jpeg?auto=compress&cs=tinysrgb&w=1000",
            alt: "Installed stainless steel kitchen faucet over deep basin sink"
        },
        {
            id: "gal-4",
            active: true,
            order: 4,
            category: "Kitchen & Bath",
            stage: "Completed",
            title: "Modern Tile Backsplash Faucet Trim",
            description: "Precision deck-mount faucet installation with braided supply lines and leak-free compression seals.",
            imageUrl: "https://images.pexels.com/photos/10099103/pexels-photo-10099103.jpeg?auto=compress&cs=tinysrgb&w=1000",
            alt: "Chrome kitchen faucet mounted against subway tile backsplash"
        },
        {
            id: "gal-5",
            active: true,
            order: 5,
            category: "Kitchen & Bath",
            stage: "Completed",
            title: "Matte & Brushed Sink Fixture Package",
            description: "Full sink, soap dispenser, and P-trap replacement for a clean, modern kitchen refresh.",
            imageUrl: "https://images.pexels.com/photos/3847549/pexels-photo-3847549.jpeg?auto=compress&cs=tinysrgb&w=1000",
            alt: "Brushed stainless faucet and dark sink basin installation"
        },
        {
            id: "gal-6",
            active: true,
            order: 6,
            category: "Drain & Repair",
            stage: "Completed",
            title: "Utility & Dual-Control Basin Retrofit",
            description: "Rebuilt worn hot/cold stems, cleared downstream drain trap, and restored full flow pressure.",
            imageUrl: "https://images.pexels.com/photos/12040632/pexels-photo-12040632.jpeg?auto=compress&cs=tinysrgb&w=1000",
            alt: "Dual silver sink faucets freshly installed and tested"
        }
    ],
    reviews: [
        {
            id: "rev-1",
            active: true,
            order: 1,
            author: "Jordan M.",
            rating: 5,
            quote: "Test Plumbing arrived on time, diagnosed our water heater issue in minutes, and had hot water restored the same afternoon. Clean work and fair pricing!"
        },
        {
            id: "rev-2",
            active: true,
            order: 2,
            author: "Sarah K.",
            rating: 5,
            quote: "Super responsive when our kitchen sink backed up. They cleared the line thoroughly and left the workspace spotless."
        },
        {
            id: "rev-3",
            active: true,
            order: 3,
            author: "Marcus T.",
            rating: 5,
            quote: "Upfront quote with zero surprises. Replaced two outdoor hose bibs and our main shut-off valve cleanly and professionally."
        },
        {
            id: "rev-4",
            active: true,
            order: 4,
            author: "Elena R.",
            rating: 5,
            quote: "Honest communication from start to finish. Test Plumbing is our go-to call for any plumbing repair."
        }
    ],
    faqs: [
        {
            id: "faq-1",
            active: true,
            order: 1,
            question: "Do you provide upfront estimates before starting work?",
            answer: "Yes. We inspect the issue, explain your repair or replacement options clearly, and provide a written upfront estimate before any work begins."
        },
        {
            id: "faq-2",
            active: true,
            order: 2,
            question: "What types of water heaters do you service and install?",
            answer: "We service and install standard gas and electric tank water heaters as well as high-efficiency tankless systems."
        },
        {
            id: "faq-3",
            active: true,
            order: 3,
            question: "Do you handle emergency leaks and burst pipes?",
            answer: "Yes. Call us directly for urgent shut-off valve, burst pipe, or active leak situations so we can dispatch a technician as quickly as possible."
        },
        {
            id: "faq-4",
            active: true,
            order: 4,
            question: "How do I schedule a plumbing appointment?",
            answer: "Tap the Call or Text button at the top of the page and let us know what you need. We will confirm the earliest available arrival window."
        }
    ]
};

function esc(str) {
    return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function cleanStr(val, fallback = "") {
    return typeof val === "string" && val.trim() ? val.trim() : fallback;
}

function isSafeUrl(url) {
    const s = String(url || "").trim();
    return /^(https?:\/\/|tel:|sms:|mailto:|#|\.?\.?\/)/i.test(s);
}

function hexToRgb(hex) {
    const m = String(hex || "").trim().match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i);
    if (!m) return null;
    let h = m[1];
    if (h.length === 3) h = h.split("").map((c) => c + c).join("");
    const num = parseInt(h, 16);
    return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
}

function getMonogram(name) {
    const words = String(name || "TP").trim().split(/\s+/).filter(Boolean);
    if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
    return words[0] ? words[0].slice(0, 2).toUpperCase() : "TP";
}

function formatTelDigits(phone) {
    return String(phone || "").replace(/[^\d+]/g, "");
}

function sortByOrder(list) {
    return [...list].sort((a, b) => (Number(a.order) || 999) - (Number(b.order) || 999));
}

function loadGoogleFonts(headingFont, bodyFont) {
    const fonts = [...new Set([headingFont, bodyFont].filter(Boolean))];
    if (!fonts.length) return;
    const families = fonts
        .map((f) => `family=${encodeURIComponent(f)}:wght@400;600;700;800;900`)
        .join("&");
    const href = `https://fonts.googleapis.com/css2?${families}&display=swap`;

    let link = document.getElementById("dynamic-google-fonts");
    if (!link) {
        link = document.createElement("link");
        link.id = "dynamic-google-fonts";
        link.rel = "stylesheet";
        document.head.appendChild(link);
    }
    if (link.href !== href) {
        link.href = href;
    }
}

function pickThemeColor(themeVal, brandingVal, adminDefault, fallbackVal) {
    const t = cleanStr(themeVal, "");
    const b = cleanStr(brandingVal, "");
    if (t && t.toUpperCase() !== adminDefault.toUpperCase()) return t;
    if (b && b.toUpperCase() !== adminDefault.toUpperCase()) return b;
    return t || b || fallbackVal;
}

function getContrastOnColor(hex) {
    const rgbStr = hexToRgb(hex);
    if (!rgbStr) return "#FFFFFF";
    const [r, g, b] = rgbStr.split(",").map((n) => parseInt(n.trim(), 10));
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.68 ? "#09111E" : "#FFFFFF";
}

function applyTheme(themeRaw, brandingRaw, layoutStyleRaw) {
    const d = DEFAULTS.theme;
    const t = themeRaw || {};
    const b = brandingRaw || {};

    const accent = pickThemeColor(t.accentColor, b.colorPrimary, "#2563EB", d.accentColor);
    const accentHover = pickThemeColor(t.accentHover, b.colorAccent, "#38BDF8", d.accentHover);
    const bgMain = pickThemeColor(t.bgColor, b.colorBg, "#0F172A", d.bgColor);
    const bgCard = cleanStr(t.cardColor, d.cardColor);
    const textMain = cleanStr(t.textColor, d.textColor);
    const textMuted = cleanStr(t.mutedColor, d.mutedColor);
    const headingFont = cleanStr(t.headingFont, d.headingFont);
    const bodyFont = cleanStr(t.bodyFont, d.bodyFont);
    const buttonRadius = cleanStr(t.buttonRadius, d.buttonRadius);
    const buttonStyle = cleanStr(t.buttonStyle, d.buttonStyle);
    const layoutStyle = cleanStr(layoutStyleRaw || t.layoutStyle, d.layoutStyle);

    const root = document.documentElement;
    root.style.setProperty("--primary", accent);
    root.style.setProperty("--accent", accent);
    root.style.setProperty("--accent-hover", accentHover);
    root.style.setProperty("--on-accent", getContrastOnColor(accent));
    root.style.setProperty("--bg-main", bgMain);
    root.style.setProperty("--bg-card", bgCard);
    root.style.setProperty("--text-main", textMain);
    root.style.setProperty("--text-muted", textMuted);
    root.style.setProperty("--font-heading", `'${headingFont}', system-ui, -apple-system, sans-serif`);
    root.style.setProperty("--font-body", `'${bodyFont}', system-ui, -apple-system, sans-serif`);
    root.style.setProperty("--btn-radius", buttonRadius);

    const aRgb = hexToRgb(accent);
    const hRgb = hexToRgb(accentHover);
    const bgRgb = hexToRgb(bgMain);
    if (aRgb) {
        root.style.setProperty("--primary-rgb", aRgb);
        root.style.setProperty("--accent-rgb", aRgb);
    }
    if (hRgb) root.style.setProperty("--accent-hover-rgb", hRgb);
    if (bgRgb) root.style.setProperty("--bg-main-rgb", bgRgb);

    loadGoogleFonts(headingFont, bodyFont);

    document.body.setAttribute("data-layout", layoutStyle);
    document.body.classList.toggle("btn-outline", buttonStyle === "outline");
    document.body.classList.toggle("btn-solid", buttonStyle !== "outline");
}

function applyBranding(branding, seo) {
    const bizName = cleanStr(branding.bizName, DEFAULTS.branding.bizName);
    const tagline = cleanStr(branding.tagline, DEFAULTS.branding.tagline);
    const phone = cleanStr(branding.phone, DEFAULTS.branding.phone);
    const telDigits = formatTelDigits(phone) || "5550192834";
    const email = cleanStr(branding.email, DEFAULTS.branding.email);
    const address = cleanStr(branding.address, DEFAULTS.branding.address);
    const logoUrl = cleanStr(branding.logoUrl, "");
    const fbUrl = cleanStr(branding.facebookUrl, "");
    const igUrl = cleanStr(branding.instagramUrl, "");
    const googleReviewUrl = cleanStr(branding.googleReviewUrl, "");

    const isHome = Boolean(document.getElementById("hero-title-white"));
    if (isHome) {
        document.title = cleanStr(seo?.pageTitle, `${bizName} | ${tagline}`);
    } else {
        const pagePrefix = document.title.split("|")[0].trim();
        document.title = `${pagePrefix} | ${bizName}`;
    }

    const brandEl = document.getElementById("header-brand-text");
    const drawerTitle = document.getElementById("drawer-brand-title");
    const monogram = document.getElementById("header-logo-monogram");
    if (brandEl) brandEl.textContent = bizName.toUpperCase();
    if (drawerTitle) drawerTitle.textContent = bizName;
    if (monogram) monogram.textContent = getMonogram(bizName);

    const logoImg = document.getElementById("header-logo-img");
    const logoFallback = document.getElementById("header-logo-fallback");
    if (logoImg && logoFallback) {
        if (logoUrl && isSafeUrl(logoUrl)) {
            logoImg.src = logoUrl;
            logoImg.alt = `${bizName} logo`;
            logoImg.hidden = false;
            logoFallback.hidden = true;
            logoImg.onerror = () => {
                logoImg.hidden = true;
                logoFallback.hidden = false;
            };
        } else {
            logoImg.hidden = true;
            logoFallback.hidden = false;
        }
    }

    // Announcement banner
    const bannerEl = document.getElementById("header-announcement-banner");
    const bannerWrap = document.getElementById("header-center-banner");
    const bannerText = cleanStr(branding.bannerText, "");
    if (bannerEl && bannerWrap) {
        if (branding.bannerActive && bannerText) {
            bannerEl.textContent = bannerText;
            bannerEl.classList.add("is-visible");
            bannerWrap.classList.add("has-banner");
        } else {
            bannerEl.classList.remove("is-visible");
            bannerWrap.classList.remove("has-banner");
        }
    }

    // Phone & SMS links
    const headerPhone = document.getElementById("header-phone-link");
    const headerSms = document.getElementById("header-sms-link");
    const drawerCta = document.getElementById("drawer-cta-link");
    const footerPhone = document.getElementById("footer-phone-link");
    const footerPhoneLabel = document.getElementById("footer-phone-label");
    const footerSms = document.getElementById("footer-sms-link");

    if (headerPhone) headerPhone.href = `tel:${telDigits}`;
    if (headerSms) headerSms.href = `sms:${telDigits}`;
    if (drawerCta) drawerCta.href = `tel:${telDigits}`;
    if (footerPhone) footerPhone.href = `tel:${telDigits}`;
    if (footerPhoneLabel) footerPhoneLabel.textContent = `Call ${phone}`;
    if (footerSms) footerSms.href = `sms:${telDigits}`;

    // Email & Address
    const footerEmail = document.getElementById("footer-email-link");
    const footerAddr = document.getElementById("footer-address");
    if (footerEmail) {
        if (email) {
            footerEmail.href = `mailto:${email}`;
            footerEmail.hidden = false;
        } else {
            footerEmail.hidden = true;
        }
    }
    if (footerAddr) {
        footerAddr.textContent = address;
        footerAddr.hidden = !address;
    }

    // Social links (header + footer)
    const fbLinks = [document.getElementById("header-fb-link"), document.getElementById("footer-fb-link")];
    const igLinks = [document.getElementById("header-ig-link"), document.getElementById("footer-ig-link")];

    fbLinks.forEach((el) => {
        if (!el) return;
        if (fbUrl && isSafeUrl(fbUrl)) {
            el.href = fbUrl;
            el.hidden = false;
        } else {
            el.hidden = true;
        }
    });

    igLinks.forEach((el) => {
        if (!el) return;
        if (igUrl && isSafeUrl(igUrl)) {
            el.href = igUrl;
            el.hidden = false;
        } else {
            el.hidden = true;
        }
    });

    // Google Review URL
    const reviewsGoogleBtn = document.getElementById("reviews-google-btn");
    const footerReviewBtn = document.getElementById("footer-review-btn");
    [reviewsGoogleBtn, footerReviewBtn].forEach((btn) => {
        if (!btn) return;
        if (googleReviewUrl && isSafeUrl(googleReviewUrl)) {
            btn.href = googleReviewUrl;
            btn.hidden = false;
        } else {
            btn.hidden = true;
        }
    });

    // Service areas (areas/index.html)
    const areaTextEl = document.getElementById("service-area-text");
    const areaChipsEl = document.getElementById("service-area-chips");
    const areasRaw = cleanStr(branding.serviceAreas, DEFAULTS.branding.serviceAreas);
    if (areaTextEl) {
        areaTextEl.textContent = `Proudly serving homeowners and businesses across ${areasRaw}.`;
    }
    if (areaChipsEl) {
        const towns = areasRaw.split(",").map((t) => t.trim()).filter(Boolean);
        areaChipsEl.replaceChildren(
            ...towns.map((town) => {
                const chip = document.createElement("span");
                chip.className = "area-town-chip";
                chip.textContent = town;
                return chip;
            })
        );
    }

    // Copyright
    const copyEl = document.getElementById("footer-copyright");
    const year = new Date().getFullYear();
    if (copyEl) {
        copyEl.innerHTML = `&copy; <span id="year-copy">${year}</span> ${esc(bizName)}. All rights reserved.`;
    }
}

function applyHeroAndToggles(hero, branding, layoutStyle) {
    const isPlumbingLayout = !layoutStyle || layoutStyle === "trade-bold";
    const taglineEl = document.getElementById("hero-tagline");
    const whiteEl = document.getElementById("hero-title-white");
    const accentEl = document.getElementById("hero-title-accent");
    const descEl = document.getElementById("hero-desc");
    const primaryBtn = document.getElementById("hero-primary-cta");
    const secondaryBtn = document.getElementById("hero-secondary-cta");
    const heroEl = document.getElementById("top");
    const heroImgEl = document.getElementById("hero-bg-img");
    const servicesIntroEl = document.getElementById("services-intro");
    const trustBarEl = document.querySelector(".trust-bar");

    if (trustBarEl) trustBarEl.hidden = !isPlumbingLayout;
    if (servicesIntroEl) {
        const customIntro = cleanStr(hero.servicesSubtitle, "");
        if (customIntro) {
            servicesIntroEl.textContent = customIntro;
            servicesIntroEl.hidden = false;
        } else if (isPlumbingLayout) {
            servicesIntroEl.textContent = "Full-service residential and light commercial plumbing solutions backed by quality workmanship.";
            servicesIntroEl.hidden = false;
        } else {
            servicesIntroEl.textContent = "";
            servicesIntroEl.hidden = true;
        }
    }

    if (taglineEl) taglineEl.textContent = cleanStr(branding.tagline, DEFAULTS.branding.tagline);
    if (whiteEl) whiteEl.textContent = cleanStr(hero.heroWhite, DEFAULTS.hero.heroWhite);
    if (accentEl) accentEl.textContent = cleanStr(hero.heroYellow, DEFAULTS.hero.heroYellow);
    if (descEl) descEl.textContent = cleanStr(hero.heroDesc, DEFAULTS.hero.heroDesc);

    const telDigits = formatTelDigits(cleanStr(branding.phone, DEFAULTS.branding.phone)) || "5550192834";
    if (primaryBtn) {
        primaryBtn.textContent = cleanStr(hero.primaryCtaLabel, DEFAULTS.hero.primaryCtaLabel);
        const rawHref = cleanStr(hero.primaryCtaHref, `tel:${telDigits}`);
        primaryBtn.href = isSafeUrl(rawHref) ? rawHref : `tel:${telDigits}`;
    }
    if (secondaryBtn) {
        secondaryBtn.textContent = cleanStr(hero.secondaryCtaLabel, DEFAULTS.hero.secondaryCtaLabel);
        const rawHref = cleanStr(hero.secondaryCtaHref, DEFAULTS.hero.secondaryCtaHref);
        secondaryBtn.href = isSafeUrl(rawHref) ? rawHref : "#services";
    }

    if (heroImgEl) {
        const rawBg = cleanStr(hero.heroBg, "");
        const bgUrl = rawBg && (isPlumbingLayout || rawBg !== DEFAULTS.hero.heroBg)
            ? rawBg
            : (isPlumbingLayout ? DEFAULTS.hero.heroBg : "");
        if (bgUrl && isSafeUrl(bgUrl)) {
            heroImgEl.src = bgUrl;
            heroImgEl.alt = cleanStr(hero.heroAlt, isPlumbingLayout ? DEFAULTS.hero.heroAlt : cleanStr(branding.bizName, "Hero background"));
            heroImgEl.hidden = false;
        } else {
            heroImgEl.removeAttribute("src");
            heroImgEl.hidden = true;
        }
    }
    if (heroEl) {
        const op = Number(hero.heroOpacity);
        const safeOp = Number.isFinite(op) ? Math.max(0, Math.min(100, op)) : DEFAULTS.hero.heroOpacity;
        heroEl.style.setProperty("--hero-overlay-alpha", (safeOp / 100).toFixed(2));
    }

    // Section toggles
    const s = hero.sections || {};
    const toggles = {
        promo: s.promoSlider !== false,
        services: s.services !== false,
        gallery: s.featuredProjects !== false,
        reviews: s.reviews !== false,
        faqs: s.faqLink !== false && s.faqs !== false
    };

    const sectionMap = {
        services: document.getElementById("services"),
        gallery: document.getElementById("gallery"),
        reviews: document.getElementById("reviews"),
        faqs: document.getElementById("faqs")
    };

    Object.entries(sectionMap).forEach(([key, el]) => {
        if (el) el.hidden = !toggles[key];
        document.querySelectorAll(`[data-nav-section="${key}"]`).forEach((link) => {
            link.hidden = !toggles[key];
        });
    });

    return toggles;
}

// PROMO BANNERS (0 / 1 / 2+ SMART SLIDE BEHAVIOR)
function renderPromoCarousel(slidesRaw, enabled) {
    const carousel = document.getElementById("seasonal-promo-carousel");
    const slidesMount = document.getElementById("promo-slides-mount");
    const dotsMount = document.getElementById("promo-dots-mount");
    const prevBtn = document.getElementById("promo-prev-btn");
    const nextBtn = document.getElementById("promo-next-btn");
    if (!carousel || !slidesMount || !dotsMount) return;

    const activeSlides = enabled
        ? sortByOrder(Array.isArray(slidesRaw) ? slidesRaw : [])
            .filter((s) => s && s.active !== false && (s.headline || s.badge || s.subtext))
        : [];

    if (activeSlides.length === 0) {
        carousel.hidden = true;
        slidesMount.replaceChildren();
        dotsMount.replaceChildren();
        return;
    }

    carousel.hidden = false;
    slidesMount.replaceChildren();
    dotsMount.replaceChildren();

    const hasMultiple = activeSlides.length > 1;
    if (prevBtn) prevBtn.hidden = !hasMultiple;
    if (nextBtn) nextBtn.hidden = !hasMultiple;
    dotsMount.hidden = !hasMultiple;

    let currentIndex = 0;
    let timer = null;

    const slideEls = activeSlides.map((slide, idx) => {
        const el = document.createElement("div");
        el.className = "promo-slide" + (idx === 0 ? " is-active" : "");
        const imgUrl = cleanStr(slide.imageUrl, "");
        if (imgUrl && isSafeUrl(imgUrl)) {
            el.style.backgroundImage = `url('${imgUrl.replace(/'/g, "%27")}')`;
        } else {
            el.style.background = "linear-gradient(135deg, #131b26 0%, #0d1218 100%)";
        }
        const op = Number(slide.overlayOpacity);
        const safeOp = Number.isFinite(op) ? Math.max(0, Math.min(100, op)) : 82;
        el.style.setProperty("--promo-overlay-alpha", (safeOp / 100).toFixed(2));

        const content = document.createElement("div");
        content.className = "promo-content";

        if (slide.badge) {
            const badge = document.createElement("span");
            badge.className = "promo-badge";
            badge.textContent = slide.badge;
            content.appendChild(badge);
        }
        if (slide.headline) {
            const h2 = document.createElement("h2");
            h2.className = "promo-headline";
            h2.textContent = slide.headline;
            content.appendChild(h2);
        }
        if (slide.subtext) {
            const p = document.createElement("p");
            p.className = "promo-subtext";
            p.textContent = slide.subtext;
            content.appendChild(p);
        }
        if (slide.ctaLabel) {
            const a = document.createElement("a");
            a.className = "promo-cta";
            a.textContent = slide.ctaLabel;
            const href = cleanStr(slide.ctaHref, "#top");
            a.href = isSafeUrl(href) ? href : "#top";
            content.appendChild(a);
        }

        el.appendChild(content);
        slidesMount.appendChild(el);
        return el;
    });

    const dotEls = hasMultiple
        ? activeSlides.map((_, idx) => {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.className = "promo-dot" + (idx === 0 ? " is-active" : "");
            dot.setAttribute("aria-label", `Show promotion ${idx + 1}`);
            dot.addEventListener("click", () => {
                goTo(idx);
                startTimer();
            });
            dotsMount.appendChild(dot);
            return dot;
        })
        : [];

    function goTo(index) {
        currentIndex = (index + slideEls.length) % slideEls.length;
        slideEls.forEach((s, i) => s.classList.toggle("is-active", i === currentIndex));
        dotEls.forEach((d, i) => d.classList.toggle("is-active", i === currentIndex));
    }

    function stopTimer() {
        if (timer) {
            clearInterval(timer);
            timer = null;
        }
    }

    function startTimer() {
        stopTimer();
        if (!hasMultiple) return;
        timer = setInterval(() => goTo(currentIndex + 1), 6000);
    }

    if (hasMultiple) {
        if (prevBtn) prevBtn.onclick = () => { goTo(currentIndex - 1); startTimer(); };
        if (nextBtn) nextBtn.onclick = () => { goTo(currentIndex + 1); startTimer(); };
        carousel.addEventListener("mouseenter", stopTimer);
        carousel.addEventListener("mouseleave", startTimer);
        carousel.addEventListener("touchstart", stopTimer, { passive: true });
        carousel.addEventListener("touchend", startTimer, { passive: true });
        startTimer();
    }
}

function renderServices(servicesRaw, layoutStyle) {
    const list = document.getElementById("services-list");
    if (!list) return;

    const isPlumbingLayout = !layoutStyle || layoutStyle === "trade-bold";
    const active = sortByOrder(Array.isArray(servicesRaw) ? servicesRaw : [])
        .filter((s) => s && s.active !== false && (s.title || s.description));
    const items = active.length > 0 ? active : DEFAULTS.services;

    list.replaceChildren(
        ...items.map((service, idx) => {
            const card = document.createElement("div");
            card.className = "service-card";

            const fallbackSvc = isPlumbingLayout ? DEFAULTS.services[idx % DEFAULTS.services.length] : null;
            const rawImg = cleanStr(service.imageUrl, fallbackSvc ? fallbackSvc.imageUrl : "");
            const imgUrl = (isPlumbingLayout || !DEFAULTS.services.some((d) => d.imageUrl === rawImg)) ? rawImg : "";
            if (imgUrl && isSafeUrl(imgUrl)) {
                const media = document.createElement("div");
                media.className = "service-card-media";
                const img = document.createElement("img");
                img.src = imgUrl;
                img.alt = cleanStr(service.alt, cleanStr(service.title, "Service"));
                img.loading = "lazy";
                media.appendChild(img);
                card.appendChild(media);
            }

            const body = document.createElement("div");
            body.className = "service-card-body";

            const head = document.createElement("div");
            head.className = "service-card-head";

            const icon = document.createElement("span");
            icon.className = "service-icon";
            icon.setAttribute("aria-hidden", "true");
            icon.textContent = cleanStr(service.icon, "✨");

            const h3 = document.createElement("h3");
            h3.textContent = cleanStr(service.title, "Service");

            head.append(icon, h3);

            const p = document.createElement("p");
            p.textContent = cleanStr(service.description, "");

            body.append(head, p);
            card.appendChild(body);
            return card;
        })
    );
}

function renderGallery(galleryRaw) {
    const grid = document.getElementById("photo-grid");
    const filterBar = document.getElementById("gallery-filter-bar");
    if (!grid || !filterBar) return;

    const remotePhotos = sortByOrder(Array.isArray(galleryRaw) ? galleryRaw : [])
        .filter((g) => g && g.active !== false && cleanStr(g.imageUrl, "") && isSafeUrl(g.imageUrl));
    const photos = remotePhotos.length > 0 ? remotePhotos : DEFAULTS.gallery;

    const categories = ["All", ...new Set(photos.map((p) => cleanStr(p.category, "Plumbing")))];
    let activeCategory = "All";
    let visiblePhotos = photos;

    const tiles = photos.map((photo) => {
        const cat = cleanStr(photo.category, "Plumbing");
        const title = cleanStr(photo.title, cat);
        const desc = cleanStr(photo.description, "");
        const stage = cleanStr(photo.stage, "");

        const tile = document.createElement("figure");
        tile.className = "photo-tile";
        tile.dataset.category = cat;
        tile.tabIndex = 0;

        const imgWrap = document.createElement("div");
        imgWrap.className = "photo-tile-img-wrap";

        const img = document.createElement("img");
        img.src = photo.imageUrl;
        img.alt = cleanStr(photo.alt, title);
        img.loading = "lazy";
        imgWrap.appendChild(img);

        const badge = document.createElement("span");
        badge.className = "tag-badge";
        badge.textContent = stage ? `${cat} · ${stage}` : cat;
        imgWrap.appendChild(badge);
        tile.appendChild(imgWrap);

        if (title || desc) {
            const cap = document.createElement("figcaption");
            cap.className = "photo-tile-caption";
            if (title) {
                const tEl = document.createElement("span");
                tEl.className = "photo-tile-title";
                tEl.textContent = title;
                cap.appendChild(tEl);
            }
            if (desc) {
                const dEl = document.createElement("span");
                dEl.className = "photo-tile-desc";
                dEl.textContent = desc;
                cap.appendChild(dEl);
            }
            tile.appendChild(cap);
        }

        const open = () => openLightbox(photo);
        tile.addEventListener("click", open);
        tile.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                open();
            }
        });

        return tile;
    });

    grid.replaceChildren(...tiles);

    if (categories.length > 2) {
        filterBar.replaceChildren(
            ...categories.map((cat, idx) => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "filter-btn" + (idx === 0 ? " active" : "");
                btn.textContent = cat;
                btn.addEventListener("click", () => {
                    activeCategory = cat;
                    filterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
                    tiles.forEach((t) => {
                        t.hidden = activeCategory !== "All" && t.dataset.category !== activeCategory;
                    });
                    visiblePhotos = activeCategory === "All"
                        ? photos
                        : photos.filter((p) => cleanStr(p.category, "Plumbing") === activeCategory);
                });
                return btn;
            })
        );
    } else {
        filterBar.replaceChildren();
    }

    // Lightbox wiring
    const lightbox = document.getElementById("lightbox");
    if (!lightbox) return;
    const lbImg = document.getElementById("lightbox-img");
    const lbCounter = document.getElementById("lightbox-counter");
    const lbCat = document.getElementById("lightbox-cat-pill");
    const lbStage = document.getElementById("lightbox-stage-pill");
    const lbCap = document.getElementById("lightbox-caption");
    const lbPrev = document.getElementById("lightbox-prev");
    const lbNext = document.getElementById("lightbox-next");
    const lbClose = document.getElementById("lightbox-close");
    let lbIndex = 0;

    function showAt(index) {
        if (!visiblePhotos.length) return;
        lbIndex = (index + visiblePhotos.length) % visiblePhotos.length;
        const item = visiblePhotos[lbIndex];
        const cat = cleanStr(item.category, "Plumbing");
        const stage = cleanStr(item.stage, "");

        lbImg.src = item.imageUrl;
        lbImg.alt = cleanStr(item.alt, cleanStr(item.title, cat));
        lbCounter.textContent = `${lbIndex + 1} / ${visiblePhotos.length}`;
        lbCat.textContent = cat;
        if (stage) {
            lbStage.textContent = stage;
            lbStage.hidden = false;
        } else {
            lbStage.hidden = true;
        }
        lbCap.textContent = [cleanStr(item.title, ""), cleanStr(item.description, "")].filter(Boolean).join(" — ");
        const multi = visiblePhotos.length > 1;
        lbPrev.hidden = !multi;
        lbNext.hidden = !multi;
    }

    function openLightbox(photo) {
        const idx = visiblePhotos.indexOf(photo);
        showAt(idx >= 0 ? idx : 0);
        lightbox.hidden = false;
    }

    function closeLightbox() {
        lightbox.hidden = true;
    }

    lbClose.onclick = closeLightbox;
    lbPrev.onclick = (e) => { e.stopPropagation(); showAt(lbIndex - 1); };
    lbNext.onclick = (e) => { e.stopPropagation(); showAt(lbIndex + 1); };
    lightbox.onclick = (e) => {
        if (e.target === lightbox) closeLightbox();
    };
    document.addEventListener("keydown", (e) => {
        if (lightbox.hidden) return;
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") showAt(lbIndex - 1);
        if (e.key === "ArrowRight") showAt(lbIndex + 1);
    });
}

function renderReviews(reviewsRaw) {
    const track = document.getElementById("reviews-track");
    const dotsMount = document.getElementById("reviews-dots");
    const prevBtn = document.getElementById("reviews-prev-btn");
    const nextBtn = document.getElementById("reviews-next-btn");
    if (!track || !dotsMount) return;

    const active = sortByOrder(Array.isArray(reviewsRaw) ? reviewsRaw : [])
        .filter((r) => r && r.active !== false && r.quote);
    const items = active.length > 0 ? active : DEFAULTS.reviews;

    track.replaceChildren(
        ...items.map((rev) => {
            const card = document.createElement("article");
            card.className = "review-card";

            const stars = document.createElement("div");
            stars.className = "review-stars";
            const count = Math.max(1, Math.min(5, Number(rev.rating) || 5));
            stars.textContent = "★".repeat(count) + "☆".repeat(5 - count);
            stars.setAttribute("aria-label", `${count} out of 5 stars`);

            const quote = document.createElement("p");
            quote.className = "review-quote";
            quote.textContent = `“${cleanStr(rev.quote, "")}”`;

            const footer = document.createElement("div");
            footer.className = "review-author";

            const author = document.createElement("span");
            author.textContent = cleanStr(rev.author, "Verified Customer");

            const source = document.createElement("span");
            source.className = "review-source";
            source.textContent = "Google Review";

            footer.append(author, source);
            card.append(stars, quote, footer);
            return card;
        })
    );

    let currentIdx = 0;
    const dotEls = items.map((_, idx) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "reviews-dot" + (idx === 0 ? " active" : "");
        dot.setAttribute("aria-label", `View review ${idx + 1}`);
        dot.addEventListener("click", () => scrollToReview(idx));
        return dot;
    });
    dotsMount.replaceChildren(...dotEls);

    function scrollToReview(idx) {
        currentIdx = (idx + items.length) % items.length;
        const card = track.children[currentIdx];
        if (card) {
            track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
        }
        dotEls.forEach((d, i) => d.classList.toggle("active", i === currentIdx));
    }

    if (prevBtn) prevBtn.onclick = () => scrollToReview(currentIdx - 1);
    if (nextBtn) nextBtn.onclick = () => scrollToReview(currentIdx + 1);
}

function renderFaqs(faqsRaw) {
    const list = document.getElementById("faq-list");
    if (!list) return;

    const active = sortByOrder(Array.isArray(faqsRaw) ? faqsRaw : [])
        .filter((f) => f && f.active !== false && f.question && f.answer);
    const items = active.length > 0 ? active : DEFAULTS.faqs;

    list.replaceChildren(
        ...items.map((faq, idx) => {
            const item = document.createElement("div");
            item.className = "faq-item" + (idx === 0 ? " is-open" : "");

            const trigger = document.createElement("button");
            trigger.type = "button";
            trigger.className = "faq-trigger";
            trigger.setAttribute("aria-expanded", idx === 0 ? "true" : "false");

            const qSpan = document.createElement("span");
            qSpan.textContent = faq.question;

            const icon = document.createElement("span");
            icon.className = "faq-icon";
            icon.setAttribute("aria-hidden", "true");
            icon.textContent = "+";

            trigger.append(qSpan, icon);

            const panel = document.createElement("div");
            panel.className = "faq-panel";
            panel.textContent = faq.answer;

            trigger.addEventListener("click", () => {
                const isOpen = item.classList.toggle("is-open");
                trigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
            });

            item.append(trigger, panel);
            return item;
        })
    );
}

function initDrawer() {
    const menuBtn = document.getElementById("header-menu-btn");
    const closeBtn = document.getElementById("site-nav-drawer-close");
    const drawer = document.getElementById("site-nav-drawer");
    const backdrop = document.getElementById("site-nav-backdrop");
    if (!menuBtn || !drawer || !backdrop) return;

    function setOpen(open) {
        drawer.classList.toggle("is-open", open);
        backdrop.classList.toggle("is-open", open);
        backdrop.hidden = !open;
        drawer.setAttribute("aria-hidden", open ? "false" : "true");
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    }

    menuBtn.addEventListener("click", () => setOpen(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setOpen(false));
    backdrop.addEventListener("click", () => setOpen(false));
    drawer.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => setOpen(false));
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && drawer.classList.contains("is-open")) setOpen(false);
    });
}

function mergeNonEmpty(baseObj, overrideObj) {
    const out = { ...baseObj };
    if (!overrideObj || typeof overrideObj !== "object") return out;
    for (const [key, val] of Object.entries(overrideObj)) {
        if (val === undefined || val === null) continue;
        if (typeof val === "string" && !val.trim()) continue;
        out[key] = val;
    }
    return out;
}

async function fetchRemoteSiteContent() {
    const siteSnap = await getDoc(doc(db, "sites", SITE_ID));
    if (siteSnap.exists()) {
        return siteSnap.data() || null;
    }

    const legacySnap = await getDoc(doc(db, "sites", SITE_ID, "content", "data"));
    if (legacySnap.exists()) {
        return legacySnap.data() || null;
    }

    const colSnap = await getDocs(collection(db, "sites", SITE_ID, "content"));
    if (!colSnap.empty) {
        const combined = {};
        colSnap.forEach((d) => {
            Object.assign(combined, d.data() || {});
        });
        return combined;
    }
    return null;
}

function normalizeRemoteSiteData(remote) {
    if (!remote || typeof remote !== "object") return structuredClone(DEFAULTS);
    const contactFields = remote.contact && typeof remote.contact === "object" ? remote.contact : {};
    const brandingMerged = mergeNonEmpty(DEFAULTS.branding, {
        ...(remote.branding || {}),
        ...contactFields
    });

    if (Array.isArray(remote.areas) && remote.areas.length > 0) {
        brandingMerged.serviceAreas = remote.areas.map((a) => String(a).trim()).filter(Boolean).join(", ");
    } else if (typeof remote.areas === "string" && remote.areas.trim()) {
        brandingMerged.serviceAreas = remote.areas.trim();
    }

    const galleryItems = Array.isArray(remote.gallery) && remote.gallery.length > 0
        ? remote.gallery
        : (Array.isArray(remote.projects) ? remote.projects : []);

    const layoutStyle = cleanStr(remote.layoutStyle || remote.theme?.layoutStyle, DEFAULTS.theme.layoutStyle);

    return {
        layoutStyle,
        theme: mergeNonEmpty(DEFAULTS.theme, { ...(remote.theme || {}), layoutStyle }),
        branding: brandingMerged,
        hero: {
            ...mergeNonEmpty(DEFAULTS.hero, remote.hero),
            sections: {
                ...DEFAULTS.hero.sections,
                ...((remote.hero && remote.hero.sections) || {})
            }
        },
        seo: remote.seo || {},
        promoSlides: Array.isArray(remote.promoSlides) ? remote.promoSlides : [],
        services: Array.isArray(remote.services) ? remote.services : [],
        gallery: galleryItems,
        reviews: Array.isArray(remote.reviews) ? remote.reviews : [],
        faqs: Array.isArray(remote.faqs) ? remote.faqs : []
    };
}

function renderSiteData(data) {
    const layoutStyle = cleanStr(data.layoutStyle || data.theme?.layoutStyle, DEFAULTS.theme.layoutStyle);
    applyTheme(data.theme, data.branding, layoutStyle);
    applyBranding(data.branding, data.seo);
    const toggles = applyHeroAndToggles(data.hero, data.branding, layoutStyle);

    renderPromoCarousel(data.promoSlides, toggles.promo);
    renderServices(data.services, layoutStyle);
    renderGallery(data.gallery);
    renderReviews(data.reviews);
    renderFaqs(data.faqs);
}

async function init() {
    initDrawer();

    const cacheKey = `siteData_${SITE_ID}`;
    let hasCached = false;

    try {
        const raw = localStorage.getItem(cacheKey);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === "object") {
                renderSiteData(normalizeRemoteSiteData(parsed));
                hasCached = true;
            }
        }
    } catch (e) {
        // Ignore storage errors
    }

    try {
        const remote = await fetchRemoteSiteContent();
        if (remote) {
            try {
                localStorage.setItem(cacheKey, JSON.stringify(remote));
            } catch (storageErr) {
                // Ignore storage quota or private browsing errors
            }
            renderSiteData(normalizeRemoteSiteData(remote));
        } else if (!hasCached) {
            renderSiteData(structuredClone(DEFAULTS));
        }
    } catch (err) {
        console.warn("Could not load Firestore site content; using DEFAULTS.", err);
        if (!hasCached) {
            renderSiteData(structuredClone(DEFAULTS));
        }
    }
}

init();
