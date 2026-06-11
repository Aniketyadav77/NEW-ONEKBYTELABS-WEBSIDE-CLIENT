# SEO Audit — OneKByte Labs
**Date:** June 2026
**Domain:** https://onekbyte.ai
**Optimization Focus:** B2B AI-Powered CCTV Surveillance Market

---

## 1. Target Keyword Matrix

| Type | Keywords |
|---|---|
| **Primary** | "AI powered CCTV surveillance system", "AI powered CCTV surveillance" |
| **Secondary** | "AI cameras", "CCTV security", "Edge AI video analytics" |
| **Intent Modifiers** | "for small business", "enterprise-grade", "scalable security solutions" |

---

## 2. Files Modified

### Technical SEO

| File | Change |
|---|---|
| `src/app/layout.js` | Updated global metadata: keyword-rich title template `'%s \| OneKByte AI Surveillance'`, comprehensive description, full OpenGraph tags with `/logo.png` image, Twitter card, robots config, and 12-keyword array |
| `src/app/sitemap.js` | **[NEW]** Auto-generated sitemap for all 11 live routes with `changeFrequency` and `priority` values, production domain `https://onekbyte.ai` |
| `src/app/robots.js` | **[NEW]** Robots config: allow all crawlers, disallow `/api/`, points to sitemap URL |
| `src/app/solutions/layout.js` | **[NEW]** Metadata carrier layout for the client-side Solutions page |
| `src/app/contact/layout.js` | **[NEW]** Metadata carrier layout for the client-side Contact page |

### Page-Level Metadata

| Page | Title | Description |
|---|---|---|
| Homepage (global default) | *OneKByte Labs — AI-Powered CCTV Surveillance Systems* | Enterprise-grade AI CCTV systems, anomaly detection, edge AI video analytics |
| About | *About OneKByte Labs \| OneKByte AI Surveillance* | Team building AI-powered CCTV surveillance and edge AI video analytics |
| Product | *Edge AI Compute Hardware \| OneKByte AI Surveillance* | Hardware specs for the on-premises AI surveillance edge node |
| Solutions Index | *AI-Powered CCTV Surveillance Solutions by Industry \| OneKByte AI Surveillance* | Six sectors, one edge AI platform |
| Jewellery Retail | *AI CCTV Security for Jewellery Retail Stores \| OneKByte AI Surveillance* | AI theft detection on existing cameras |
| Banking & ATMs | *AI CCTV Security for Banks & ATMs \| OneKByte AI Surveillance* | Enterprise-grade armed threat detection |
| Education | *AI CCTV Security for Schools & Universities \| OneKByte AI Surveillance* | Campus AI surveillance and anomaly alerts |
| Government | *AI CCTV Security for Government & Public Offices \| OneKByte AI Surveillance* | Enterprise AI surveillance for government |
| Public Safety | *AI CCTV Surveillance for Public Safety & Smart Cities \| OneKByte AI Surveillance* | City-scale edge AI video analytics |
| Women Safety | *AI CCTV Surveillance for Women Safety in Public Spaces \| OneKByte AI Surveillance* | Proactive AI surveillance and anomaly detection |
| Contact | *Contact & Request a Demo \| OneKByte AI Surveillance* | Demo request for AI-powered CCTV system |

### On-Page Structure

| File | Change |
|---|---|
| `src/app/page.js` | Added full SEO features section with semantic `<h2>` + four `<h3>` tags covering: Edge AI Processing, Real-Time Anomaly Detection, Cost-Effective CCTV Security, Enterprise Scaling. Updated CTA `<h2>` with keyword-rich copy. |
| `src/app/page.js` | Hero `<h1>` retains "Engineering the Future of AI Surveillance & Smart Cameras" via typing animation — primary brand differentiator |

---

## 3. Semantic Header Hierarchy (Homepage)

```
<h1> Engineering the Future of AI Surveillance & Smart Cameras   [hero — typing animation]
<h2> HOW OUR PIPELINE WORKS                                       [pipeline section]
<h2> Scalable AI-Powered CCTV Surveillance — From Corner Store to Enterprise Campus  [features]
  <h3> Edge AI Processing — Zero Cloud Dependency
  <h3> Real-Time Anomaly Detection — Fewer False Alarms
  <h3> Cost-Effective CCTV Security — No Camera Replacements
  <h3> Enterprise Scaling — One Platform, Unlimited Sites
<h2> Deploy AI-Powered CCTV Surveillance on Your Existing Cameras Today  [CTA]
```

---

## 4. OpenGraph Coverage

All pages now have `og:title`, `og:description`, and `og:image` populated. Images point to `/logo.png` (1200×630 format recommended) or relevant public asset.

---

## 5. Sitemap Routes

```
https://onekbyte.ai                              priority: 1.0
https://onekbyte.ai/about                        priority: 0.8
https://onekbyte.ai/contact                      priority: 0.8
https://onekbyte.ai/product                      priority: 0.9
https://onekbyte.ai/solutions                    priority: 0.9
https://onekbyte.ai/solutions/jewellery-retail   priority: 0.8
https://onekbyte.ai/solutions/banking            priority: 0.8
https://onekbyte.ai/solutions/education          priority: 0.8
https://onekbyte.ai/solutions/government         priority: 0.8
https://onekbyte.ai/solutions/public-safety      priority: 0.8
https://onekbyte.ai/solutions/women-safety       priority: 0.8
```

---

## 6. Recommendations (Post-Launch)

- [ ] **Replace `/logo.png` OG image** with a custom 1200×630 social card design (current logo may be too small/square for OG display)
- [ ] **Add JSON-LD structured data** (Organization + Product schemas) for rich search results
- [ ] **Monitor Core Web Vitals** — hero typing animation uses `absolute` positioning with invisible placeholder to prevent CLS
- [ ] **Submit sitemap** to Google Search Console: `https://onekbyte.ai/sitemap.xml`
- [ ] **Add `canonical` link tags** to all pages once deployed
- [ ] **Consider `hreflang`** tags if expanding to regional markets (Hindi, Kannada)
