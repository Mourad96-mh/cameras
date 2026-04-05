# Neutron Africa Services — SEO Project Brief
# For use with Claude Code in VS Code

> **How to use this file:**
> Open your project in VS Code, start Claude Code, and say:
> "Read NEUTRON_AFRICA_SEO_PROJECT.md and let's work on the SEO audit together"

---

## 🏢 Company Overview

- **Company:** Neutron Africa Services
- **Website:** www.neutron.tr / neutronafrica.ma
- **Email:** info@neutronafrica.ma
- **Phone:** 07 08 83 80 04
- **Market:** Morocco (B2B — Casablanca, Tanger, Rabat, Marrakech)
- **Industry:** Security systems, surveillance, networking

---

## 📦 Product Catalog (from PDF)

### Category 1 — Security / Alarm Systems
| Model | Product | Notes |
|---|---|---|
| NTL-PS-01RF | SOS Panic Button | Works with NTL-OD-99WB & NTL-HM-99WB |
| NTL-DB-01RF | Door Bell Button | Works with NTL-OD-99WB & NTL-HM-99WB |
| NTL-PS-02RF | Wireless PIR Detector | Works with NTL-OD-99WB & NTL-HM-99WB |
| NTL-MC-01RF | Wireless Magnetic Contact | Works with NTL-OD-99WB & NTL-HM-99WB |
| NTL-RC-01RF | Remote Control | Works with NTL-OD-99WB & NTL-HM-99WB |
| NTA-SRC4G | Wired Outdoor Siren | Works with NTA-GNA8545/8545 |
| NTA-SRW45 | Wireless Outdoor Siren (45) | Works with NTA-GNA8545-4G |
| NTA-SRW40 | Wireless Outdoor Siren (40) | Works with NTA-GNA8540 |
| NTA-KPC15 | Touch Wired Keypad | Works with NTA-GNA8545-4G |
| NTA-PCC208 | Wired PIR Detector | Works with NTA-GNA8545/8545 |
| NTA-MDW33 | Wireless Magnetic Contact | Works with NTA-GNA8540 |
| NTA-MDC31 | Wired Magnetic Contact | Works with NTA-GNA8540/8545 |
| NTA-RCWE5 | Remote Control (4G panel) | Works with NTA-GNA8545-4G |

### Category 2 — PoE Switches
| Model | Product | Key Specs |
|---|---|---|
| NT-PS08-120 | 8 Port PoE Switch | 8x100M PoE + 2x Uplink, 120W total, IEEE 802.3af/at/bt |
| NT-PS16-260 | 16 Port PoE Switch | 16x100M + 3x Uplink + 1 SFP, 260W total |
| NT-PS24-320 | 24 Port PoE Switch | 24x100M + 3x Uplink + 1 SFP, 320W total |

### Category 3 — IP Cameras (WiFi / PTZ)
| Model | Product | Key Specs |
|---|---|---|
| NTL-PT-12WB0D-3MP | 3MP Starlight WiFi PTZ | 360° Pan/Tilt, Night vision, 2-way audio, SD 256GB, ONVIF |
| NTL-PT-06W0D-3MP | 3MP Pan/Tilt Outdoor WiFi | 360° Pan/Tilt, Bluetooth, Night vision, SD 256GB |
| NTL-PT-10-4GW0S-3MP | 3MP Solar Pan/Tilt 4G | Solar panel, 10,400mAh battery, SD 128GB |
| NTL-IP05-3MP | 3MP Pan/Tilt Indoor WiFi | 360° Indoor, Night vision, SD 128GB, ONVIF |

### Category 4 — IP Cameras (Wired / Bullet / Dome)
| Model | Product | Key Specs |
|---|---|---|
| NEU-IPB413-28A | 4MP IR Bullet Audio | 1/3" CMOS, Smart IR 30m, H.265/H.264, IP67, ONVIF |
| NEU-IPB211 | 2MP Motorized IR Bullet | 1/2.7" CMOS, Smart IR 50m, Motorized lens, IP67 |
| NEU-IPD223-28A | 2MP IR Dome | 1/3" CMOS, Smart IR 30m, 2.8mm, IP67 |
| NEU-IPD222-28A | 2MP IR Dome Audio | 1/2.8" CMOS, Smart IR 30m, Internal audio, SD card |
| NEU-IPB430A6 | 4MP ColorHunter Bullet | 1/1.8" CMOS, Warm Light 30m, ColorHunter, H.265 |
| NEU-IPD421-28A | 4MP IR Dome | 1/3" CMOS, Smart IR 30m, 2.8mm, IP67 |
| NEU-IPD042-X25 | 4MP LightHunter PTZ Dome | 1/2.8" CMOS, 25x optical zoom, IR 100m, IP67 |
| IPC6252SL-X33UP | 2MP 33x PTZ Dome | 1/2.8" CMOS, 33x optical zoom, IR 500m Laser, IP66 |

### Category 5 — DVR / NVR
| Model | Product | Key Specs |
|---|---|---|
| NEU-XVR104-FHD | 4 Channel Hybrid DVR | AHD 2MP + 2CH IP 2MP, H.265, HDMI 1080p |
| NEU-XVR108-FHD | 8 Channel Hybrid DVR | AHD 2MP + 2CH IP 4MP, H.265, HDMI 1080p |
| NEU-XVR232-QHD | 32 Channel Hybrid DVR | 32CH AHD 8MP + IP, H.265, HDMI 1080p |
| TRA-SVR-6432-16A5 | 32 Channel Hybrid DVR (Pro) | 16CH AHD 5MP + 16CH IP 5MP, H.265, 128Mbps |

---

## 🎯 SEO Audit — Full Issue List

### ❌ CRITICAL (Fix in Month 1)

#### 1. Products not indexable by Google
- **Problem:** Entire catalog is a PDF file. Google cannot properly index PDF product specs.
- **Fix:** Create individual HTML pages for each product.
- **URL structure:** `/cameras/ptz-wifi-3mp-exterieur-ntl-pt-12wbd-3mp`
- **Claude Code task:** Build a product page template (HTML/Next.js/Nuxt) and populate it from a JSON data file.

#### 2. No proper title tags
- **Problem:** Pages likely use company name or model codes as titles.
- **Fix:** Every page needs a unique, keyword-rich title tag (50-60 chars).
- **Examples:**
  - Homepage: `Neutron Africa – Systèmes de Sécurité Maroc | Caméras IP, DVR, Alarmes`
  - Camera page: `Caméra PTZ WiFi 3MP Extérieur – Neutron Africa Maroc`
  - Switch page: `Switch PoE 8 Ports 120W – Réseau Surveillance Maroc`
- **Claude Code task:** Audit all existing title tags and generate corrected versions.

#### 3. No meta descriptions
- **Problem:** No meta descriptions = Google writes them itself (often poorly).
- **Fix:** Add unique 150-155 char meta description per page.
- **Claude Code task:** Generate meta descriptions for all product pages from specs JSON.

#### 4. Missing H1 tags (or wrong H1)
- **Problem:** H1 should be the primary keyword for each page.
- **Fix:** One H1 per page, containing the target keyword in French.
- **Claude Code task:** Scan all pages for H1 presence and correctness.

#### 5. No Arabic or French content
- **Problem:** Moroccan buyers search in Arabic (ar-MA) and French (fr-MA).
- **Fix:** Translate all pages to French (priority) and Arabic (secondary).
- **Claude Code task:** Set up i18n routing (Next.js i18n or Vue i18n), create translation JSON files.

#### 6. No hreflang tags
- **Problem:** Without hreflang, Google doesn't know which language version to show.
- **Fix:** Add hreflang for `fr-MA`, `ar-MA`, `en`.
- **Claude Code task:** Add hreflang link tags to `<head>` of all pages.

#### 7. No structured data (Schema.org)
- **Problem:** No rich snippets in Google results.
- **Fix:** Add JSON-LD schema markup.
- **Schemas needed:**
  - `Organization` on homepage
  - `LocalBusiness` on homepage + contact page
  - `Product` on each product page
  - `BreadcrumbList` on all pages
- **Claude Code task:** Create reusable schema components/functions.

---

### ⚠️ HIGH PRIORITY (Fix in Month 2)

#### 8. No sitemap.xml
- **Problem:** Google may miss pages without a sitemap.
- **Fix:** Generate sitemap.xml including all language variants.
- **Claude Code task:** Auto-generate sitemap from product data + route list.

#### 9. No robots.txt
- **Problem:** Without robots.txt, crawlers may waste budget on non-content pages.
- **Fix:** Create robots.txt allowing all product/category pages, blocking admin/dev routes.
- **Claude Code task:** Create and verify robots.txt file.

#### 10. Images not optimized
- **Problem:** Large images slow page load. Google uses Core Web Vitals as ranking factor.
- **Fix:** Convert all images to WebP, compress under 150KB, add lazy loading.
- **Claude Code task:** Write an image optimization script (sharp / imagemin).

#### 11. No alt text on images
- **Problem:** Google uses alt text to understand image content.
- **Fix:** Every product image needs descriptive alt text.
- **Example:** `alt="Caméra PTZ WiFi 3MP extérieur Neutron Africa NTL-PT-12WB0D-3MP"`
- **Claude Code task:** Generate alt text from product names and specs, inject into image tags.

#### 12. No canonical tags
- **Problem:** Duplicate content (www vs non-www, filter pages) hurts ranking.
- **Fix:** Add `<link rel="canonical">` on every page.
- **Claude Code task:** Add canonical tag to page `<head>` template.

#### 13. No breadcrumbs
- **Problem:** Breadcrumbs help Google understand site structure.
- **Fix:** Add visual breadcrumbs + BreadcrumbList JSON-LD.
- **Example:** Accueil > Caméras > PTZ Extérieur > Caméra PTZ 3MP WiFi
- **Claude Code task:** Build a breadcrumb component.

#### 14. Page speed issues
- **Problem:** Slow pages rank lower. Target LCP < 2.5s.
- **Fix:** Minify CSS/JS, enable gzip, use CDN, optimize fonts.
- **Claude Code task:** Run Lighthouse audit, fix flagged issues.

---

### 🔵 MEDIUM PRIORITY (Month 3+)

#### 15. No Open Graph / Twitter Card tags
- **Problem:** Social shares look bad without OG tags.
- **Fix:** Add og:title, og:description, og:image to all pages.
- **Claude Code task:** Add OG meta tags to page head template.

#### 16. No internal linking strategy
- **Problem:** Product pages don't link to related products or categories.
- **Fix:** Add "Produits similaires", "Compatible avec", "Voir aussi" sections.
- **Claude Code task:** Build a related products component using product data JSON.

#### 17. No blog / content section
- **Problem:** No organic content to attract top-of-funnel traffic.
- **Fix:** Add a /blog route with SEO articles.
- **Article ideas:**
  - "Guide d'achat caméra de surveillance Maroc 2025"
  - "DVR vs NVR : lequel choisir ?"
  - "Switch PoE pour vidéosurveillance : comparatif"
  - "Sécuriser un entrepôt industriel à Casablanca"
- **Claude Code task:** Set up blog route + markdown/MDX content system.

#### 18. No Google Analytics / Search Console
- **Problem:** Can't measure SEO progress without tracking.
- **Fix:** Install GA4 and connect Google Search Console.
- **Claude Code task:** Add GA4 script tag and verify Search Console ownership file.

#### 19. Missing city landing pages
- **Problem:** Buyers in Tanger, Rabat, Marrakech won't find you for local searches.
- **Fix:** Create pages: /casablanca, /tanger, /rabat, /marrakech
- **Claude Code task:** Build city landing page template with dynamic content.

#### 20. No 404 page
- **Problem:** Broken links send users (and Google) to a generic error.
- **Fix:** Create a custom 404 page with navigation links.
- **Claude Code task:** Create 404.html or _error page.

---

## 📁 Recommended File/Folder Structure

```
/
├── public/
│   ├── robots.txt              ← Task #9
│   ├── sitemap.xml             ← Task #8
│   └── images/
│       └── products/           ← Optimized WebP images (Task #10)
├── data/
│   └── products.json           ← All product data (specs, SKUs, categories)
├── src/
│   ├── components/
│   │   ├── SEOHead.jsx         ← Title, meta, hreflang, canonical (Tasks #2,3,6,12)
│   │   ├── SchemaOrg.jsx       ← JSON-LD schema injection (Task #7)
│   │   ├── Breadcrumb.jsx      ← Breadcrumb nav (Task #13)
│   │   └── RelatedProducts.jsx ← Internal linking (Task #16)
│   ├── pages/ (or app/)
│   │   ├── index.[lang].jsx    ← Homepage (multilingual)
│   │   ├── cameras/
│   │   │   └── [slug].jsx      ← Dynamic product page
│   │   ├── switches/
│   │   ├── dvr-nvr/
│   │   ├── alarmes/
│   │   ├── blog/
│   │   │   └── [slug].jsx
│   │   ├── casablanca.jsx      ← City landing page
│   │   ├── tanger.jsx
│   │   └── contact.jsx
│   └── i18n/
│       ├── fr.json             ← French translations
│       └── ar.json             ← Arabic translations
└── scripts/
    └── optimize-images.js      ← Image compression script (Task #10)
```

---

## 🗂️ products.json — Data structure to create

```json
{
  "products": [
    {
      "id": "ntl-pt-12wbd-3mp",
      "model": "NTL-PT-12WB0D-3MP",
      "category": "cameras",
      "subcategory": "ptz-wifi",
      "slug": "camera-ptz-wifi-3mp-exterieur",
      "name": {
        "fr": "Caméra PTZ WiFi 3MP Extérieur Starlight",
        "ar": "كاميرا PTZ واي فاي 3MP خارجية",
        "en": "3MP Starlight WiFi PTZ IP Camera Outdoor"
      },
      "meta_title": {
        "fr": "Caméra PTZ WiFi 3MP Extérieur – Neutron Africa Maroc",
        "ar": "كاميرا PTZ واي فاي 3MP خارجية – نيوترون أفريكا المغرب"
      },
      "meta_description": {
        "fr": "Caméra PTZ WiFi 3MP Starlight avec vision nocturne, audio bidirectionnel, suivi automatique et support micro SD 256Go. Idéale pour entreprises au Maroc."
      },
      "specs": {
        "resolution": "3MP",
        "pan_tilt": "360°",
        "night_vision": true,
        "two_way_audio": true,
        "sd_card": "256GB",
        "connectivity": "WiFi + Bluetooth",
        "onvif": true,
        "outdoor": true
      },
      "compatible_with": [],
      "images": ["ntl-pt-12wbd-3mp-front.webp", "ntl-pt-12wbd-3mp-side.webp"],
      "alt_text": {
        "fr": "Caméra PTZ WiFi 3MP extérieur Neutron Africa NTL-PT-12WB0D-3MP",
        "ar": "كاميرا مراقبة PTZ خارجية 3MP نيوترون أفريكا"
      }
    }
  ]
}
```

---

## ✅ Session Checklist — Work through this with Claude Code

Use this as your working checklist during coding sessions:

### Phase 1 — Foundation
- [ ] Audit existing site: list all pages, check title tags, H1s, meta descriptions
- [ ] Create `products.json` with all 25+ products from the catalog
- [ ] Build `SEOHead` component (title, meta, canonical, hreflang, OG)
- [ ] Add `SchemaOrg` component (Organization, LocalBusiness, Product)
- [ ] Generate `sitemap.xml` from product data
- [ ] Create `robots.txt`

### Phase 2 — Product Pages
- [ ] Build dynamic product page template
- [ ] Create URL slugs for all products (French-language slugs)
- [ ] Add breadcrumb component
- [ ] Add related products section
- [ ] Write alt text for all product images
- [ ] Image optimization script (convert to WebP)

### Phase 3 — Multilingual
- [ ] Set up i18n routing (fr / ar / en)
- [ ] Create French translation file (fr.json)
- [ ] Create Arabic translation file (ar.json)
- [ ] Add hreflang tags for all language variants
- [ ] RTL support for Arabic pages

### Phase 4 — Content & Local
- [ ] Create /blog route + first 2 articles
- [ ] Create city landing pages (Casablanca, Tanger, Rabat)
- [ ] Add Google Analytics 4 script
- [ ] Add Search Console verification meta tag
- [ ] Create custom 404 page

---

## 🔑 Target Keywords Summary

### French (fr-MA) — Primary
- caméra de surveillance Maroc
- système de sécurité entreprise Maroc
- caméra IP extérieur Casablanca
- switch PoE 16 ports Maroc
- DVR 8 canaux Maroc
- enregistreur NVR IP Maroc
- caméra PTZ wifi Maroc
- système alarme sans fil Maroc
- détecteur PIR Maroc

### Arabic (ar-MA) — Secondary
- كاميرا مراقبة المغرب
- نظام أمان للمؤسسات المغرب
- كاميرا IP خارجية الدار البيضاء
- DVR هجين قنوات المغرب

### English (en) — Brand / Export
- security camera Morocco
- IP camera Morocco
- CCTV system Morocco
- PoE switch Morocco
- DVR NVR Morocco

---

## 📞 Contact Info (for Schema / NAP consistency)

Use EXACTLY this information everywhere (website, GBP, directories):

```
Name: Neutron Africa Services
Phone: +212 7 08 83 80 04
Email: info@neutronafrica.ma
Website: https://www.neutronafrica.ma
Country: Morocco
Language: fr-MA, ar-MA
Business type: LocalBusiness > ElectronicsStore + SecuritySystemInstaller
```

---

*Generated by Claude (claude.ai) based on Neutron Africa Services catalog PDF.*
*Last updated: March 2026*
