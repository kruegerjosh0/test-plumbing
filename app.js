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

function getContrastOnColor(hex) {
    const rgbStr = hexToRgb(hex);
    if (!rgbStr) return "#FFFFFF";
    const [r, g, b] = rgbStr.split(",").map((n) => parseInt(n.trim(), 10));
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.68 ? "#09111E" : "#FFFFFF";
}

function applyThemeColorMeta(color) {
    if (!color) return;
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
        meta = document.createElement("meta");
        meta.name = "theme-color";
        document.head.appendChild(meta);
    }
    meta.setAttribute("content", color);
}

function applyTheme(themeRaw, brandingRaw, layoutStyleRaw) {
    const d = DEFAULTS.theme;
    const t = themeRaw || {};
    const b = brandingRaw || {};

    const primary = cleanStr(t.primaryColor, "")
        || cleanStr(b.colorPrimary, "")
        || cleanStr(t.accentColor, "")
        || d.accentColor;
    const accentHover = cleanStr(t.accentHover, "")
        || cleanStr(b.colorAccent, "")
        || primary;
    const bgMain = cleanStr(t.bgColor, "")
        || cleanStr(b.colorBg, "")
        || d.bgColor;
    const bgCard = cleanStr(t.cardColor, d.cardColor);
    const textMain = cleanStr(t.textColor, d.textColor);
    const textMuted = cleanStr(t.mutedColor, d.mutedColor);
    const headingFont = cleanStr(t.headingFont, d.headingFont);
    const bodyFont = cleanStr(t.bodyFont, d.bodyFont);
    const buttonRadius = cleanStr(t.buttonRadius, d.buttonRadius);
    const buttonStyle = cleanStr(t.buttonStyle, d.buttonStyle);
    const layoutStyle = cleanStr(layoutStyleRaw || t.layoutStyle, d.layoutStyle);

    const root = document.documentElement;
    root.style.setProperty("--primary", primary);
    root.style.setProperty("--accent", primary);
    root.style.setProperty("--accent-hover", accentHover);
    root.style.setProperty("--on-accent", getContrastOnColor(primary));
    root.style.setProperty("--bg-main", bgMain);
    root.style.setProperty("--bg-card", bgCard);
    root.style.setProperty("--text-main", textMain);
    root.style.setProperty("--text-muted", textMuted);
    root.style.setProperty("--font-heading", `'${headingFont}', system-ui, -apple-system, sans-serif`);
    root.style.setProperty("--font-body", `'${bodyFont}', system-ui, -apple-system, sans-serif`);
    root.style.setProperty("--btn-radius", buttonRadius);

    const aRgb = hexToRgb(primary);
    const hRgb = hexToRgb(accentHover);
    const bgRgb = hexToRgb(bgMain);
    if (aRgb) {
        root.style.setProperty("--primary-rgb", aRgb);
        root.style.setProperty("--accent-rgb", aRgb);
    }
    if (hRgb) root.style.setProperty("--accent-hover-rgb", hRgb);
    if (bgRgb) root.style.setProperty("--bg-main-rgb", bgRgb);

    applyThemeColorMeta(primary);
    loadGoogleFonts(headingFont, bodyFont);

    document.body.setAttribute("data-layout", layoutStyle);
    document.body.classList.toggle("btn-outline", buttonStyle === "outline");
    document.body.classList.toggle("btn-solid", buttonStyle !== "outline");
}

function applyBranding(branding, seo) {
    const bizName = cleanStr(branding.bizName, DEFAULTS.branding.bizName);
    const activeLayout = currentLayoutStyle();
    const tagline = gateCopy(branding.tagline, DEFAULTS.branding.tagline, activeLayout, "tagline") || bizName;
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
    if (!isPlumbingLayoutStyle(activeLayout)) {
        const metaDesc = cleanStr(seo?.metaDescription, `${bizName} — ${cleanStr((LAYOUT_COPY[activeLayout] || {}).metaDesc, tagline)}`);
        document.querySelector('meta[name="description"]')?.setAttribute("content", metaDesc);
        document.querySelector('meta[property="og:description"]')?.setAttribute("content", metaDesc);
        document.querySelector('meta[property="og:title"]')?.setAttribute("content", `${bizName} | ${tagline}`);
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

function resolveFeatureToggles(data) {
    const h = data?.hero || {};
    const s = h.sections || {};
    const f = data?.features || {};
    const m = data?.monetization || {};
    const booking = data?.booking || {};

    const bookingUrl = cleanStr(booking.url, "");
    const bookingButton = (f.bookingButton === false || s.bookingButton === false)
        ? false
        : (f.bookingButton === true || s.bookingButton === true ? true : Boolean(bookingUrl));

    const giftCertificates = (f.giftCertificates === false || m.enableGiftCertificates === false || s.giftCertificates === false)
        ? false
        : Boolean(f.giftCertificates || m.enableGiftCertificates || s.giftCertificates);

    const stripePayments = (f.stripePayments === false || m.enablePayments === false || s.stripePayments === false || s.payments === false)
        ? false
        : Boolean(f.stripePayments || m.enablePayments || s.stripePayments || s.payments);

    return {
        promo: f.rotatingPromo !== false && s.promoSlider !== false && s.promo !== false,
        services: s.services !== false,
        gallery: f.photoGallery !== false && s.featuredProjects !== false && s.gallery !== false,
        reviews: f.reviewsSection !== false && s.reviews !== false,
        faqs: s.faqLink !== false && s.faqs !== false,
        estimateForm: f.estimateForm !== false && s.estimateForm !== false,
        bookingButton,
        giftCertificates,
        stripePayments
    };
}

function applyHeroAndToggles(hero, branding, layoutStyle, data) {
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

    if (taglineEl) taglineEl.textContent = gateCopy(branding.tagline, DEFAULTS.branding.tagline, layoutStyle, "tagline");
    if (whiteEl) whiteEl.textContent = gateCopy(hero.heroWhite, DEFAULTS.hero.heroWhite, layoutStyle, "heroWhite");
    if (accentEl) accentEl.textContent = gateCopy(hero.heroYellow, DEFAULTS.hero.heroYellow, layoutStyle, "heroAccent");
    if (descEl) descEl.textContent = gateCopy(hero.heroDesc, DEFAULTS.hero.heroDesc, layoutStyle, "heroDesc");

    const telDigits = formatTelDigits(cleanStr(branding.phone, DEFAULTS.branding.phone)) || "5550192834";
    const bookingUrl = cleanStr(data?.booking?.url, "");
    if (primaryBtn) {
        primaryBtn.textContent = gateCopy(hero.primaryCtaLabel, DEFAULTS.hero.primaryCtaLabel, layoutStyle, "primaryCta");
        const rawHref = cleanStr(hero.primaryCtaHref, `tel:${telDigits}`);
        primaryBtn.href = isSafeUrl(rawHref) ? rawHref : `tel:${telDigits}`;
    }
    if (secondaryBtn) {
        secondaryBtn.textContent = gateCopy(hero.secondaryCtaLabel, DEFAULTS.hero.secondaryCtaLabel, layoutStyle, "secondaryCta");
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
            const rawAlt = cleanStr(hero.heroAlt, "");
            const safeAlt = rawAlt && (isPlumbingLayout || rawAlt !== DEFAULTS.hero.heroAlt)
                ? rawAlt
                : (isPlumbingLayout ? DEFAULTS.hero.heroAlt : cleanStr(branding.bizName, "Hero background"));
            heroImgEl.alt = safeAlt;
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

    // Section & feature toggles (features.*, monetization.*, hero.sections.*)
    const toggles = resolveFeatureToggles(data || { hero });

    const sectionMap = {
        promo: document.getElementById("seasonal-promo-carousel"),
        services: document.getElementById("services"),
        gallery: document.getElementById("gallery"),
        reviews: document.getElementById("reviews"),
        faqs: document.getElementById("faqs"),
        giftCertificates: document.getElementById("gift-certificates"),
        stripePayments: document.getElementById("online-payments")
    };

    Object.entries(sectionMap).forEach(([key, el]) => {
        if (el) el.hidden = !toggles[key];
        document.querySelectorAll(`[data-nav-section="${key}"]`).forEach((link) => {
            link.hidden = !toggles[key];
        });
    });

    const inlineFaqs = document.getElementById("inline-faqs");
    if (inlineFaqs) inlineFaqs.hidden = !toggles.faqs;

    // Booking buttons (nav / drawer / hero)
    document.querySelectorAll('[data-feature="bookingButton"]').forEach((el) => {
        el.hidden = !toggles.bookingButton;
        if (el.tagName === "A" && bookingUrl && isSafeUrl(bookingUrl)) {
            el.href = bookingUrl;
        }
    });

    // Estimate forms
    document.querySelectorAll('[data-feature="estimateForm"]').forEach((el) => {
        el.hidden = !toggles.estimateForm;
        const aside = el.closest(".hero-aside-col");
        if (aside) {
            aside.hidden = !toggles.estimateForm;
            aside.closest(".hero-inner")?.classList.toggle("hero-split-grid", toggles.estimateForm);
        }
    });

    // Gift certificates & Stripe payments buttons
    document.querySelectorAll('[data-feature="giftCertificates"]').forEach((el) => {
        el.hidden = !toggles.giftCertificates;
    });
    document.querySelectorAll('[data-feature="stripePayments"]').forEach((el) => {
        el.hidden = !toggles.stripePayments;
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
    const items = active.length > 0 ? active : getServiceFallback(layoutStyle);

    if (layoutStyle === "salon-soft") {
        list.replaceChildren(
            ...items.map((service) => {
                const li = document.createElement("li");
                li.className = "service-menu-item";
                const row = document.createElement("div");
                row.className = "service-menu-row";
                const title = document.createElement("strong");
                title.textContent = cleanStr(service.title, "Service");
                const tag = document.createElement("span");
                tag.className = "service-menu-tag";
                tag.textContent = "By Appointment";
                row.append(title, tag);
                const desc = document.createElement("p");
                desc.textContent = cleanStr(service.description, "");
                li.append(row, desc);
                return li;
            })
        );
        return;
    }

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

            if (layoutStyle === "voltage-sharp") {
                const num = document.createElement("span");
                num.className = "service-index-num";
                num.textContent = String(idx + 1).padStart(2, "0");
                head.appendChild(num);
            } else {
                const icon = document.createElement("span");
                icon.className = "service-icon";
                icon.setAttribute("aria-hidden", "true");
                icon.textContent = cleanStr(service.icon, "✨");
                head.appendChild(icon);
            }

            const h3 = document.createElement("h3");
            h3.textContent = cleanStr(service.title, "Service");

            head.appendChild(h3);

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
    const items = active.length > 0 ? active : getFaqFallback(currentLayoutStyle());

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
        features: remote.features && typeof remote.features === "object" ? remote.features : {},
        monetization: remote.monetization && typeof remote.monetization === "object" ? remote.monetization : {},
        booking: remote.booking && typeof remote.booking === "object" ? remote.booking : {},
        promoSlides: Array.isArray(remote.promoSlides) ? remote.promoSlides : [],
        services: Array.isArray(remote.services) ? remote.services : [],
        gallery: galleryItems,
        reviews: Array.isArray(remote.reviews) ? remote.reviews : [],
        faqs: Array.isArray(remote.faqs) ? remote.faqs : []
    };
}

const VALID_LAYOUT_IDS = new Set([
    "trade-bold",
    "industrial-grid",
    "salon-soft",
    "modern-clean",
    "voltage-sharp",
    "climate-split",
    "heavy-slate",
    "earth-organic",
    "chrome-sleek",
    "craft-block"
]);

function getEffectiveLayoutStyle(data) {
    const q = new URLSearchParams(window.location.search).get("layout");
    if (q && VALID_LAYOUT_IDS.has(q)) return q;
    const ls = cleanStr(data?.layoutStyle || data?.theme?.layoutStyle, DEFAULTS.theme.layoutStyle);
    return VALID_LAYOUT_IDS.has(ls) ? ls : "trade-bold";
}

/**
 * Per-layout neutral fallback copy. Used ONLY when a Firestore field is empty or still holds
 * the plumbing DEFAULTS value while a non-plumbing layoutStyle is active.
 */
const LAYOUT_COPY = {
    "industrial-grid": { tagline: "Rapid Dispatch, Every Shift", heroWhite: "Service Calls", heroAccent: "Handled Fast", heroDesc: "Field technicians dispatched to your site with stocked trucks and clear, upfront pricing.", primaryCta: "Request Dispatch", secondaryCta: "View Service Matrix", badges: ["Same-Day Dispatch", "Stocked Service Trucks", "Clear Upfront Pricing"], metaDesc: "Rapid on-site service dispatch with stocked trucks and upfront pricing." },
    "salon-soft": { tagline: "Relax, Refresh, Renew", heroWhite: "Your Time", heroAccent: "To Unwind", heroDesc: "Thoughtful appointments, calm surroundings, and personalized care from start to finish.", primaryCta: "Book an Appointment", secondaryCta: "View Service Menu", badges: ["By Appointment", "Personalized Care", "Calm, Clean Studio"], metaDesc: "Book personalized appointments in a calm, welcoming studio." },
    "modern-clean": { tagline: "Commercial Facility Care", heroWhite: "Spotless Spaces,", heroAccent: "On Schedule", heroDesc: "Reliable recurring facility services for offices, clinics, and retail spaces.", primaryCta: "Request a Walkthrough", secondaryCta: "See Programs", badges: ["Bonded & Insured Crews", "Recurring Schedules", "Facility Checklists"], metaDesc: "Recurring commercial facility services for offices, clinics, and retail." },
    "voltage-sharp": { tagline: "Code-Compliant Electrical Work", heroWhite: "Power You", heroAccent: "Can Trust", heroDesc: "Panel upgrades, wiring, and lighting installed safely and to code.", primaryCta: "Schedule Service", secondaryCta: "View Services", badges: ["Master Licensed & Bonded", "Code-Compliant Installs", "Emergency Panel Repair"], metaDesc: "Licensed electrical services: panels, wiring, lighting, and repairs." },
    "climate-split": { tagline: "Heating & Cooling Comfort", heroWhite: "Year-Round", heroAccent: "Comfort", heroDesc: "Furnace, heat pump, and AC service with maintenance plans that keep systems efficient.", primaryCta: "Heating Service", secondaryCta: "Cooling Service", badges: ["Furnace & AC Experts", "Maintenance Plans", "Energy-Efficient Systems"], metaDesc: "Heating and cooling repair, installation, and maintenance plans." },
    "heavy-slate": { tagline: "Built to Last", heroWhite: "Heavy-Duty", heroAccent: "Craftsmanship", heroDesc: "Inspections, specifications, and warranty-backed installations for demanding projects.", primaryCta: "Book an Inspection", secondaryCta: "View Projects", badges: ["Warranty-Backed Work", "Detailed Inspections", "Commercial-Grade Materials"], metaDesc: "Warranty-backed, heavy-duty installation and inspection services." },
    "earth-organic": { tagline: "Rooted in Care", heroWhite: "Natural Spaces,", heroAccent: "Thoughtfully Kept", heroDesc: "Seasonal care and design that lets your outdoor spaces thrive.", primaryCta: "Request a Consultation", secondaryCta: "See Our Work", badges: ["Seasonal Care Plans", "Sustainable Practices", "Local Expertise"], metaDesc: "Seasonal outdoor care and design with sustainable practices." },
    "chrome-sleek": { tagline: "Precision Detailing", heroWhite: "Showroom", heroAccent: "Finish", heroDesc: "Detailing packages and add-ons that keep your vehicle looking its best.", primaryCta: "Book Detailing", secondaryCta: "Compare Packages", badges: ["Paint-Safe Products", "Interior & Exterior", "Package Pricing"], metaDesc: "Professional vehicle detailing packages and add-ons." },
    "craft-block": { tagline: "Handcrafted Workmanship", heroWhite: "Built by Hand,", heroAccent: "Made to Last", heroDesc: "Custom carpentry and remodeling delivered through a clear, four-step process.", primaryCta: "Start Your Project", secondaryCta: "View Craftsmanship", badges: ["Custom Builds", "Clear 4-Step Process", "Quality Materials"], metaDesc: "Custom carpentry and remodeling with a clear build process." }
};
const GENERIC_SERVICE_FALLBACK = [
    { id: "gen-1", active: true, order: 1, icon: "★", title: "Core Service", description: "Our most requested service, delivered with care and clear communication." },
    { id: "gen-2", active: true, order: 2, icon: "◆", title: "Signature Package", description: "A bundled option that covers the essentials in a single visit." },
    { id: "gen-3", active: true, order: 3, icon: "●", title: "Ongoing Care", description: "Recurring scheduling so you never have to think about it." }
];
const GENERIC_FAQ_FALLBACK = [
    { question: "How do I schedule?", answer: "Call, text, or use the request form and we will confirm a time that works for you." },
    { question: "Do you provide estimates?", answer: "Yes. We provide clear, upfront pricing before any work begins." }
];

function isPlumbingLayoutStyle(layoutStyle) {
    return !layoutStyle || layoutStyle === "trade-bold";
}

function currentLayoutStyle() {
    return (document.body && document.body.getAttribute("data-layout")) || "trade-bold";
}

/** Returns a saved value unless it is empty or (for non-plumbing layouts) equal to the plumbing default. */
function gateCopy(value, plumbingDefault, layoutStyle, copyKey) {
    const plumbing = isPlumbingLayoutStyle(layoutStyle);
    const v = cleanStr(value, "");
    if (v && (plumbing || v !== plumbingDefault)) return v;
    if (plumbing) return plumbingDefault;
    const preset = LAYOUT_COPY[layoutStyle] || {};
    return cleanStr(preset[copyKey], "");
}

function getServiceFallback(layoutStyle) {
    return isPlumbingLayoutStyle(layoutStyle) ? DEFAULTS.services : GENERIC_SERVICE_FALLBACK;
}

function getFaqFallback(layoutStyle) {
    return isPlumbingLayoutStyle(layoutStyle) ? DEFAULTS.faqs : GENERIC_FAQ_FALLBACK;
}

function getReviewsHeading(layoutStyle, hero) {
    const custom = cleanStr(hero?.reviewsHeading, "");
    if (custom) return custom;
    if (layoutStyle === "salon-soft") return "What Guests Say";
    if (layoutStyle === "modern-clean") return "What Facility Managers Say";
    if (layoutStyle === "chrome-sleek") return "What Vehicle Owners Say";
    if (layoutStyle === "trade-bold") return "What Homeowners Say";
    return "What Clients Say";
}

function escHtml(str) {
    return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function buildReviewsSectionHtml(headingText) {
    return `
        <section id="reviews" class="reviews-section" aria-label="Customer Reviews">
            <div class="reviews-inner">
                <div class="reviews-header">
                    <h2>${escHtml(headingText)}</h2>
                    <div class="underline"></div>
                </div>
                <div id="reviews-track" class="reviews-track"></div>
                <div class="reviews-carousel-controls" aria-label="Review navigation">
                    <button type="button" id="reviews-prev-btn" class="reviews-arrow-btn" aria-label="Previous review">&lsaquo;</button>
                    <div id="reviews-dots" class="reviews-dots"></div>
                    <button type="button" id="reviews-next-btn" class="reviews-arrow-btn" aria-label="Next review">&rsaquo;</button>
                </div>
                <div class="reviews-cta-row" id="reviews-cta-row">
                    <a href="#" target="_blank" rel="noopener" id="reviews-google-btn" class="reviews-google-btn" hidden>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                        <span>Leave a Review on Google</span>
                    </a>
                </div>
            </div>
        </section>
    `;
}

function buildHeroShellHtml(extraRightHtml = "", extraClass = "") {
    return `
        <section class="hero ${extraClass}" id="top">
            <img id="hero-bg-img" class="hero-bg-img" src="" alt="" loading="eager" hidden>
            <div class="hero-inner ${extraRightHtml ? "hero-split-grid" : ""}">
                <div class="hero-copy-col">
                    <span class="hero-tagline" id="hero-tagline"></span>
                    <h1>
                        <span class="hero-white" id="hero-title-white"></span><br>
                        <span class="hero-accent" id="hero-title-accent"></span>
                    </h1>
                    <p id="hero-desc"></p>
                    <div class="hero-btns">
                        <a href="#contact" class="btn-primary" id="hero-primary-cta">Call Now</a>
                        <a href="#services" class="btn-secondary" id="hero-secondary-cta">Explore Services</a>
                    </div>
                </div>
                ${extraRightHtml ? `<div class="hero-aside-col">${extraRightHtml}</div>` : ""}
            </div>
        </section>
    `;
}

function buildGalleryBandHtml(data, layoutStyle, options = {}) {
    if (!resolveFeatureToggles(data).gallery) return "";
    const isPlumbing = layoutStyle === "trade-bold";
    const remotePhotos = sortByOrder(Array.isArray(data.gallery) ? data.gallery : [])
        .filter((g) => g && g.active !== false && cleanStr(g.imageUrl, "") && isSafeUrl(g.imageUrl));
    const photos = remotePhotos.length > 0 ? remotePhotos.slice(0, options.limit || 4) : (isPlumbing ? DEFAULTS.gallery.slice(0, 4) : []);
    if (!photos.length) return "";
    const frameClass = options.arched ? "arched-frame" : (options.wide ? "wide-project-card" : "proof-band-card");
    return `
        <section id="gallery" class="container layout-gallery-band">
            <div class="section-title">
                <h2>${escHtml(options.heading || "Recent Work")}</h2>
                <div class="underline"></div>
            </div>
            <div class="${options.wide ? "wide-project-strip" : "proof-band-grid"}">
                ${photos.map((p) => `
                    <figure class="${frameClass}">
                        <img src="${escHtml(p.imageUrl)}" alt="${escHtml(p.alt || p.title || "Project photo")}" loading="lazy">
                        <figcaption>
                            <strong>${escHtml(p.title || p.category || "Project")}</strong>
                            ${p.description ? `<span>${escHtml(p.description)}</span>` : ""}
                        </figcaption>
                    </figure>
                `).join("")}
            </div>
        </section>
    `;
}

function buildLayoutStructure(data, layoutStyle) {
    const root = document.getElementById("layout-root");
    if (!root) return;

    const b = data.branding || {};
    const h = data.hero || {};
    const services = (Array.isArray(data.services) && data.services.length > 0) ? data.services : getServiceFallback(layoutStyle);
    const activeFaqs = (Array.isArray(data.faqs) ? data.faqs : []).filter((f) => f && f.active !== false && f.question && f.answer);
    const faqs = activeFaqs.length > 0 ? activeFaqs : getFaqFallback(layoutStyle);
    const reviewsHtml = buildReviewsSectionHtml(getReviewsHeading(layoutStyle, h));
    const bizName = cleanStr(b.bizName, DEFAULTS.branding.bizName);
    const phone = cleanStr(b.phone, DEFAULTS.branding.phone);
    const telDigits = formatTelDigits(phone) || "5550192834";

    if (layoutStyle === "industrial-grid") {
        root.innerHTML = `
            <section class="dispatch-bar" id="top">
                <div class="dispatch-bar-inner">
                    <div class="dispatch-meta">
                        <span class="dispatch-badge">DISPATCH ACTIVE</span>
                        <h1 class="dispatch-title"><span id="hero-title-white"></span> <span id="hero-title-accent" class="hero-accent"></span></h1>
                        <p id="hero-desc" class="dispatch-desc"></p>
                    </div>
                    <form class="dispatch-zip-form" id="dispatch-zip-form" data-feature="estimateForm">
                        <input type="text" id="dispatch-zip-input" maxlength="10" placeholder="Enter ZIP Code" aria-label="ZIP Code">
                        <button type="submit" class="btn-primary">Check Dispatch</button>
                        <a href="tel:${escHtml(telDigits)}" id="hero-primary-cta" class="btn-secondary">Call ${escHtml(phone)}</a>
                    </form>
                    <div id="dispatch-zip-result" class="dispatch-zip-result" hidden></div>
                </div>
            </section>
            <section id="services" class="container">
                <div class="section-title"><h2>Service &amp; Repair Matrix</h2><div class="underline"></div></div>
                <p class="section-intro" id="services-intro" hidden></p>
                <div id="services-list" class="services-grid task-matrix-grid"></div>
            </section>
            <section id="inline-faqs" class="container">
                <div class="section-title"><h2>Technical FAQs</h2><div class="underline"></div></div>
                <div class="faq-list">
                    ${faqs.slice(0, 5).map((f) => `
                        <details class="faq-item">
                            <summary>${escHtml(f.question)}</summary>
                            <div class="faq-answer">${escHtml(f.answer)}</div>
                        </details>
                    `).join("")}
                </div>
            </section>
            ${reviewsHtml}
        `;
    } else if (layoutStyle === "salon-soft") {
        const heroPhoto = cleanStr(h.heroBg, "");
        const menuCategories = ["Featured Services", "Treatments & Care"];
        root.innerHTML = `
            <section class="editorial-split" id="top">
                <div class="editorial-split-inner">
                    <div class="editorial-copy">
                        <span class="hero-tagline" id="hero-tagline"></span>
                        <h1><span class="hero-white" id="hero-title-white"></span> <span class="hero-accent" id="hero-title-accent"></span></h1>
                        <p id="hero-desc"></p>
                        <div class="hero-btns">
                            <a href="${escHtml(cleanStr(data.booking?.url, "#contact"))}" class="btn-primary" id="hero-primary-cta" data-feature="bookingButton">Book Appointment</a>
                            <a href="#services" class="btn-secondary" id="hero-secondary-cta">View Service Menu</a>
                        </div>
                    </div>
                    <div class="editorial-media-frame">
                        ${heroPhoto && isSafeUrl(heroPhoto)
                            ? `<img id="hero-bg-img" src="${escHtml(heroPhoto)}" alt="${escHtml(bizName)}" loading="eager">`
                            : `<div class="editorial-placeholder">${escHtml(bizName)}</div>`}
                    </div>
                </div>
            </section>
            <section id="services" class="container">
                <div class="section-title"><h2>Service Menu</h2><div class="underline"></div></div>
                <p class="section-intro" id="services-intro" hidden></p>
                <div class="salon-menu-wrap">
                    <div class="salon-menu-category">${escHtml(menuCategories[0])}</div>
                    <ul id="services-list" class="service-menu-list"></ul>
                </div>
            </section>
            ${reviewsHtml}
        `;
    } else if (layoutStyle === "modern-clean") {
        const walkthroughForm = `
            <form class="walkthrough-card" id="b2b-walkthrough-form" data-feature="estimateForm">
                <h3>Request Facility Walkthrough</h3>
                <p>Same-week site assessment &amp; custom cleaning scope.</p>
                <input type="text" required placeholder="Company / Facility Name" aria-label="Company Name">
                <input type="tel" required placeholder="Work Phone" aria-label="Work Phone">
                <select aria-label="Facility Type">
                    <option>Corporate Office</option>
                    <option>Medical / Clinic</option>
                    <option>Industrial / Warehouse</option>
                </select>
                <button type="submit" class="btn-primary" style="max-width:100%;">Request Walkthrough</button>
                <div id="b2b-walkthrough-msg" class="form-feedback-msg" hidden></div>
            </form>
        `;
        root.innerHTML = `
            ${buildHeroShellHtml(walkthroughForm, "hero-b2b")}
            <section id="facility-types" class="container">
                <div class="section-title"><h2>Facility Programs</h2><div class="underline"></div></div>
                <div class="facility-tabs" role="tablist">
                    <button type="button" class="facility-tab-btn is-active" data-facility="office">Corporate Offices</button>
                    <button type="button" class="facility-tab-btn" data-facility="medical">Medical &amp; Clinics</button>
                    <button type="button" class="facility-tab-btn" data-facility="retail">Industrial &amp; Retail</button>
                </div>
                <div id="facility-tab-panel" class="facility-tab-panel">
                    Nightly restroom sanitization, workstation dusting, breakroom care, and high-touch disinfection on a predictable schedule.
                </div>
            </section>
            <section id="services" class="container">
                <div class="section-title"><h2>Our Services</h2><div class="underline"></div></div>
                <p class="section-intro" id="services-intro" hidden></p>
                <div id="services-list" class="services-grid"></div>
                <div class="frequency-table-wrap">
                    <table class="frequency-table">
                        <thead><tr><th>Scope</th><th>Daily</th><th>Weekly</th><th>Monthly</th></tr></thead>
                        <tbody>
                            <tr><td>Restrooms &amp; High-Touch Points</td><td>✓</td><td>✓</td><td>✓</td></tr>
                            <tr><td>Floor Scrubbing &amp; Carpet Care</td><td>—</td><td>✓</td><td>✓</td></tr>
                            <tr><td>Deep Glass &amp; High Dusting</td><td>—</td><td>—</td><td>✓</td></tr>
                        </tbody>
                    </table>
                </div>
            </section>
            ${reviewsHtml}
        `;
    } else if (layoutStyle === "voltage-sharp") {
        root.innerHTML = `
            <div class="voltage-ticker">
                <span>⚡ 24/7 EMERGENCY DISPATCH</span>
                <span>•</span>
                <span>200A PANEL UPGRADES</span>
                <span>•</span>
                <span>EV CHARGER READY</span>
                <span>•</span>
                <span>CODE-COMPLIANT INSTALLS</span>
            </div>
            ${buildHeroShellHtml("", "hero-voltage")}
            <section id="services" class="container">
                <div class="section-title"><h2>Electrical Capabilities</h2><div class="underline"></div></div>
                <p class="section-intro" id="services-intro" hidden></p>
                <div id="services-list" class="services-grid numbered-index-grid"></div>
            </section>
            <div class="compliance-proof-strip">
                <div class="compliance-proof-inner">
                    <span>✓ NEC Code Compliant</span>
                    <span>✓ Master Licensed &amp; Bonded</span>
                    <span>✓ Thermal Panel Diagnostics</span>
                    <span>✓ Clean Workmanship Guarantee</span>
                </div>
            </div>
            ${reviewsHtml}
        `;
    } else if (layoutStyle === "climate-split") {
        root.innerHTML = `
            <section class="climate-split-hero" id="top">
                <div class="climate-split-grid">
                    <div class="climate-panel is-heating">
                        <span class="climate-kicker">🔥 HEATING SYSTEMS</span>
                        <h1><span class="hero-white" id="hero-title-white"></span></h1>
                        <p id="hero-desc"></p>
                        <a href="tel:${escHtml(telDigits)}" id="hero-primary-cta" class="btn-primary">Heating Service</a>
                    </div>
                    <div class="climate-panel is-cooling">
                        <span class="climate-kicker">❄️ COOLING &amp; AIR</span>
                        <h2 class="climate-cooling-heading"><span class="hero-accent" id="hero-title-accent"></span></h2>
                        <p>High-efficiency AC tune-ups, heat pumps, and indoor air quality upgrades.</p>
                        <a href="#services" id="hero-secondary-cta" class="btn-secondary">Cooling Service</a>
                    </div>
                </div>
            </section>
            <section class="container">
                <div class="section-title"><h2>Heating vs. Cooling Comparison</h2><div class="underline"></div></div>
                <div class="climate-compare-grid">
                    <div class="climate-compare-col"><h3>🔥 Winter Heating</h3><ul><li>Furnace safety &amp; heat exchanger checks</li><li>High-efficiency gas &amp; dual-fuel installs</li><li>Smart thermostat zoning</li></ul></div>
                    <div class="climate-compare-col"><h3>❄️ Summer Cooling</h3><ul><li>AC coil cleaning &amp; refrigerant balance</li><li>Heat pump &amp; ductless mini-splits</li><li>Whole-home humidity &amp; HEPA filtration</li></ul></div>
                </div>
            </section>
            <section id="services" class="container">
                <div class="section-title"><h2>Maintenance Plans &amp; Services</h2><div class="underline"></div></div>
                <p class="section-intro" id="services-intro" hidden></p>
                <div id="services-list" class="services-grid"></div>
            </section>
            ${reviewsHtml}
        `;
    } else if (layoutStyle === "heavy-slate") {
        root.innerHTML = `
            ${buildHeroShellHtml("", "hero-inspection")}
            <section class="container">
                <div class="section-title"><h2>Material &amp; Warranty Spec Timeline</h2><div class="underline"></div></div>
                <div class="spec-timeline">
                    <div class="spec-step"><span class="spec-num">01</span><h4>Decking &amp; Tear-Off</h4><p>Full inspection of sheathing and valleys.</p></div>
                    <div class="spec-step"><span class="spec-num">02</span><h4>Ice &amp; Water Shield</h4><p>Synthetic underlayment &amp; eaves protection.</p></div>
                    <div class="spec-step"><span class="spec-num">03</span><h4>Architectural Shingles</h4><p>Impact-rated wind-resistant installation.</p></div>
                    <div class="spec-step"><span class="spec-num">04</span><h4>Final Magnet Sweep</h4><p>Clean yard &amp; written workmanship warranty.</p></div>
                </div>
            </section>
            ${buildGalleryBandHtml(data, layoutStyle, { heading: "Completed Projects", wide: true, limit: 3 })}
            <section id="services" class="container">
                <div class="section-title"><h2>Roofing &amp; Exterior Services</h2><div class="underline"></div></div>
                <p class="section-intro" id="services-intro" hidden></p>
                <div id="services-list" class="services-grid"></div>
            </section>
            ${reviewsHtml}
        `;
    } else if (layoutStyle === "earth-organic") {
        root.innerHTML = `
            ${buildHeroShellHtml("", "hero-organic")}
            ${buildGalleryBandHtml(data, layoutStyle, { heading: "Outdoor Spaces", arched: true, limit: 3 })}
            <section class="container">
                <div class="section-title"><h2>Seasonal Care Timeline</h2><div class="underline"></div></div>
                <div class="seasonal-timeline">
                    <div class="season-pill"><strong>Spring</strong><span>Cleanups &amp; Mulch</span></div>
                    <div class="season-pill"><strong>Summer</strong><span>Weekly Turf &amp; Edges</span></div>
                    <div class="season-pill"><strong>Fall</strong><span>Aeration &amp; Leaves</span></div>
                    <div class="season-pill"><strong>Winter</strong><span>Dormant Pruning</span></div>
                </div>
            </section>
            <section id="services" class="container">
                <div class="section-title"><h2>Lawn &amp; Yard Services</h2><div class="underline"></div></div>
                <p class="section-intro" id="services-intro" hidden></p>
                <div id="services-list" class="services-grid"></div>
            </section>
            ${reviewsHtml}
        `;
    } else if (layoutStyle === "chrome-sleek") {
        root.innerHTML = `
            ${buildHeroShellHtml("", "hero-chrome")}
            <section class="container">
                <div class="section-title"><h2>Package Tiers</h2><div class="underline"></div></div>
                <div class="tier-grid">
                    <div class="tier-card"><h3>Express Shine</h3><p>Foam wash, wheel &amp; tire dressing, interior vacuum, and glass.</p><a href="#contact" class="btn-secondary">Select Express</a></div>
                    <div class="tier-card is-featured"><h3>Full Studio Detail</h3><p>Deep steam extraction, leather conditioning, clay bar, and sealant.</p><a href="#contact" class="btn-primary">Select Full Detail</a></div>
                    <div class="tier-card"><h3>Ceramic Shield</h3><p>Single-stage paint correction plus hydrophobic ceramic coating.</p><a href="#contact" class="btn-secondary">Select Ceramic</a></div>
                </div>
                <div class="addon-selector-box">
                    <h4>Optional Add-Ons</h4>
                    <div class="addon-checks">
                        <label><input type="checkbox" class="addon-chk" value="Engine Bay Detail"> Engine Bay Detail</label>
                        <label><input type="checkbox" class="addon-chk" value="Pet Hair Removal"> Pet Hair Removal</label>
                        <label><input type="checkbox" class="addon-chk" value="Headlight Restoration"> Headlight Restoration</label>
                        <label><input type="checkbox" class="addon-chk" value="Hydrophobic Glass Coat"> Hydrophobic Glass Coat</label>
                    </div>
                    <div id="addon-summary" class="addon-summary">No add-ons selected</div>
                </div>
            </section>
            <section id="services" class="container">
                <div class="section-title"><h2>Detailing Services</h2><div class="underline"></div></div>
                <p class="section-intro" id="services-intro" hidden></p>
                <div id="services-list" class="services-grid"></div>
            </section>
            ${reviewsHtml}
        `;
    } else if (layoutStyle === "craft-block") {
        const heroPhoto = cleanStr(h.heroBg, "");
        root.innerHTML = `
            <section class="craft-portfolio-opener" id="top">
                <div class="craft-opener-frame">
                    <div class="craft-opener-copy">
                        <span class="hero-tagline" id="hero-tagline"></span>
                        <h1><span class="hero-white" id="hero-title-white"></span> <span class="hero-accent" id="hero-title-accent"></span></h1>
                        <p id="hero-desc"></p>
                        <div class="hero-btns">
                            <a href="tel:${escHtml(telDigits)}" class="btn-primary" id="hero-primary-cta">Request Estimate</a>
                            <a href="#services" class="btn-secondary" id="hero-secondary-cta">View Craftsmanship</a>
                        </div>
                    </div>
                    ${heroPhoto && isSafeUrl(heroPhoto)
                        ? `<div class="craft-opener-media"><img id="hero-bg-img" src="${escHtml(heroPhoto)}" alt="${escHtml(bizName)}" loading="eager"></div>`
                        : ""}
                </div>
            </section>
            <section id="services" class="container">
                <div class="section-title"><h2>Room-by-Room Case-Study Index</h2><div class="underline"></div></div>
                <p class="section-intro" id="services-intro" hidden></p>
                <div id="services-list" class="services-grid"></div>
            </section>
            <section class="container">
                <div class="section-title"><h2>4-Step Build Process</h2><div class="underline"></div></div>
                <div class="craft-process-grid">
                    <div class="craft-step"><span>01</span><h4>Walkthrough</h4><p>Detailed scope &amp; color review.</p></div>
                    <div class="craft-step"><span>02</span><h4>Surface Prep</h4><p>Masking, sanding &amp; priming.</p></div>
                    <div class="craft-step"><span>03</span><h4>Precision Coat</h4><p>Clean lines &amp; durable finishes.</p></div>
                    <div class="craft-step"><span>04</span><h4>Final Inspection</h4><p>Spotless cleanup &amp; sign-off.</p></div>
                </div>
            </section>
            ${reviewsHtml}
        `;
    } else {
        // Default: trade-bold (Asymmetric split hero + capability strip + services + gallery/proof band + reviews)
        const customBadges = (Array.isArray(h.trustBadges) ? h.trustBadges : []).map((t) => cleanStr(t, "")).filter(Boolean);
        const tradeBadges = customBadges.length ? customBadges.slice(0, 4) : ["Upfront Written Estimates", "Licensed & Insured", "Clean, Respectful Technicians"];
        const estimateCard = `
            <form class="hero-estimate-card" id="trade-estimate-form" data-feature="estimateForm">
                <h3>Fast Estimate Request</h3>
                <p>Upfront pricing from ${escHtml(bizName)}.</p>
                <input type="text" required placeholder="Your Name" aria-label="Your Name">
                <input type="tel" required placeholder="Phone Number" aria-label="Phone Number">
                <input type="text" placeholder="How can we help?" aria-label="Project Summary">
                <button type="submit" class="btn-primary" style="max-width:100%;">Request Callback</button>
                <div id="trade-estimate-msg" class="form-feedback-msg" hidden></div>
            </form>
        `;
        root.innerHTML = `
            ${buildHeroShellHtml(estimateCard, "hero-trade-split")}
            <div class="trust-bar capability-strip" aria-label="Capabilities">
                <div class="trust-bar-inner">
                    ${tradeBadges.map((t) => `<div class="trust-badge"><span class="trust-badge-icon" aria-hidden="true">✓</span><span>${escHtml(t)}</span></div>`).join("")}
                </div>
            </div>
            <section id="services" class="container">
                <div class="section-title"><h2>Our Services</h2><div class="underline"></div></div>
                <p class="section-intro" id="services-intro" hidden></p>
                <div id="services-list" class="services-grid"></div>
            </section>
            ${buildGalleryBandHtml(data, layoutStyle, { heading: "Proof of Work", limit: 3 })}
            ${reviewsHtml}
        `;
    }

    // Bind interactive layout controls
    document.getElementById("trade-estimate-form")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const msg = document.getElementById("trade-estimate-msg");
        if (msg) {
            msg.textContent = `Thanks! Call ${phone} for immediate dispatch or we will reach out shortly.`;
            msg.hidden = false;
        }
    });
    document.getElementById("dispatch-zip-form")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const zip = (document.getElementById("dispatch-zip-input")?.value || "").trim();
        const res = document.getElementById("dispatch-zip-result");
        if (res) {
            res.textContent = zip
                ? `Technicians available in ${zip} today — call ${phone} for dispatch.`
                : `Enter a ZIP code or call ${phone} for immediate dispatch.`;
            res.hidden = false;
        }
    });
    document.getElementById("b2b-walkthrough-form")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const msg = document.getElementById("b2b-walkthrough-msg");
        if (msg) {
            msg.textContent = `Walkthrough request received. Call ${phone} for priority scheduling.`;
            msg.hidden = false;
        }
    });
    const facilityCopy = {
        office: "Nightly restroom sanitization, workstation dusting, breakroom care, and high-touch disinfection on a predictable schedule.",
        medical: "Hospital-grade EPA disinfectants, exam-room protocols, and cross-contamination color-coded microfiber systems.",
        retail: "Lobby glass, VCT/concrete floor scrubbing, and after-hours turnover built around customer traffic."
    };
    document.querySelectorAll(".facility-tab-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".facility-tab-btn").forEach((b) => b.classList.remove("is-active"));
            btn.classList.add("is-active");
            const panel = document.getElementById("facility-tab-panel");
            if (panel) panel.textContent = facilityCopy[btn.getAttribute("data-facility")] || facilityCopy.office;
        });
    });
    document.querySelectorAll(".addon-chk").forEach((chk) => {
        chk.addEventListener("change", () => {
            const picked = Array.from(document.querySelectorAll(".addon-chk:checked")).map((c) => c.value);
            const sum = document.getElementById("addon-summary");
            if (sum) sum.textContent = picked.length ? `Selected add-ons: ${picked.join(", ")}` : "No add-ons selected";
        });
    });
}

function renderSiteData(data) {
    const layoutStyle = getEffectiveLayoutStyle(data);
    applyTheme(data.theme, data.branding, layoutStyle);
    if (document.getElementById("layout-root")) {
        buildLayoutStructure(data, layoutStyle);
    }
    applyBranding(data.branding, data.seo);
    const toggles = applyHeroAndToggles(data.hero, data.branding, layoutStyle, data);

    renderPromoCarousel(data.promoSlides, toggles.promo);
    renderServices(data.services, layoutStyle);
    renderGallery(data.gallery);
    renderReviews(data.reviews);
    renderFaqs(data.faqs);

    if (typeof window.__revealLayout === "function") {
        window.__revealLayout();
    }
}

async function init() {
    initDrawer();

    const cacheKey = `siteData_${SITE_ID}`;
    let hasCached = false;

    if (window.__CACHED_SITE_DATA && typeof window.__CACHED_SITE_DATA === "object") {
        renderSiteData(normalizeRemoteSiteData(window.__CACHED_SITE_DATA));
        hasCached = true;
    } else {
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
    } finally {
        if (typeof window.__revealLayout === "function") {
            window.__revealLayout();
        }
    }
}

init();
