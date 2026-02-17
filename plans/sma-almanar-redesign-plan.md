# SMA AL-MANAR CIBARUSAH - Website Redesign Plan

## Project Overview

**Goal:** Create a premium, modern static HTML prototype for an Indonesian Islamic high school website redesign. The prototype will demonstrate visual design, layout structure, and UX architecture before implementation into Laravel 12 + Vue 3.

**Visual Direction:** Premium, whitespace-heavy, elegant with subtle gradients and soft shadows. Strong visual hierarchy with full-width sections and modern spacing.

**Current Website:** https://smaalmanarcibarusah.sch.id/

**Target Users:**

- Parents evaluating the school
- Prospective students
- General public

---

## Design System

### Color Palette

| Role            | Color              | Hex       | Usage                                    |
| --------------- | ------------------ | --------- | ---------------------------------------- |
| Primary         | Deep Emerald Green | `#047857` | Brand identity, headers, primary buttons |
| Secondary       | Soft Green         | `#10B981` | Accents, secondary elements              |
| Secondary Light | Light Green        | `#D1FAE5` | Backgrounds, subtle highlights           |
| Accent          | Gold/Amber         | `#D97706` | CTAs, highlights, important elements     |
| Accent Light    | Light Amber        | `#FEF3C7` | CTA backgrounds, highlights              |
| Neutral Dark    | Slate 900          | `#0F172A` | Headings, primary text                   |
| Neutral Medium  | Slate 600          | `#475569` | Body text, secondary text                |
| Neutral Light   | Slate 100          | `#F1F5F9` | Section backgrounds                      |
| White           | White              | `#FFFFFF` | Card backgrounds, content areas          |

### Typography

**Font Family:** Plus Jakarta Sans (Google Fonts)

| Element         | Size    | Weight | Line Height |
| --------------- | ------- | ------ | ----------- |
| H1 (Hero)       | 48-64px | 700    | 1.1         |
| H2 (Section)    | 32-40px | 700    | 1.2         |
| H3 (Card Title) | 20-24px | 600    | 1.3         |
| Body            | 16px    | 400    | 1.6         |
| Small           | 14px    | 400    | 1.5         |
| Caption         | 12px    | 400    | 1.4         |

### Spacing Scale

Tailwind-based spacing with emphasis on large whitespace:

- Base: 4px, 8px, 12px, 16px
- Section padding: 64px, 96px, 128px
- Element spacing: 24px, 32px, 48px

### Border Radius

- Small: 4px (buttons, badges)
- Medium: 12px (cards - softer, more premium)
- Large: 20px (hero elements)
- Full: 9999px (pills, avatars)

### Shadows (Soft, Premium Feel)

- Subtle: `0 1px 2px rgba(0,0,0,0.05)`
- Card: `0 4px 20px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.05)`
- Elevated: `0 20px 40px rgba(0,0,0,0.1), 0 4px 10px rgba(0,0,0,0.05)`
- Glow: `0 0 40px rgba(4, 120, 87, 0.15)` (for CTAs)

### Gradients (Subtle, Elegant)

- Primary Gradient: `linear-gradient(135deg, #047857 0%, #059669 100%)`
- Soft Background: `linear-gradient(180deg, #F1F5F9 0%, #FFFFFF 100%)`
- Hero Overlay: `linear-gradient(180deg, rgba(15, 23, 42, 0.7) 0%, rgba(15, 23, 42, 0.4) 100%)`
- CTA Gradient: `linear-gradient(135deg, #D97706 0%, #F59E0B 100%)`

---

## Page Structure

### Homepage Sections

```mermaid
graph TD
    A[Header/Navigation] --> B[Hero Section]
    B --> C[Quick Stats/Trust Bar]
    C --> D[About/School Identity]
    D --> E[Academic Programs]
    E --> F[Facilities Showcase]
    F --> G[School Activities]
    G --> H[Student Testimonials]
    H --> I[Admissions CTA]
    I --> J[Footer]
```

### Section Details (Component-Like Blocks)

#### 1. Header/Navigation (`<header id="header">`)

- Sticky on scroll with backdrop blur
- Logo + School Name (left)
- Navigation: Beranda, Tentang, Program, Fasilitas, Kegiatan, Kontak (center)
- Actions: E-Learning (secondary outline), Daftar PPDB (primary filled with glow) (right)
- Mobile hamburger menu with slide-in drawer
- **CMS Data:** logo_url, school_name, nav_links[], cta_buttons[]

#### 2. Hero Section (`<section id="hero">`)

- Full-width cinematic imagery with gradient overlay
- Large whitespace around content
- School tagline: "Mewujudkan Generasi Berbudi Pekerti Luhur dan Berprestasi"
- Primary CTA: "Daftar Sekarang" (large, prominent with glow effect)
- Secondary CTA: "Tentang Sekolah" (outline style)
- Trust badges floating: "Terakreditasi", "Gratis SPP 3 Tahun"
- **CMS Data:** hero_image, hero_title, hero_subtitle, hero_cta_primary, hero_cta_secondary, trust_badges[]

#### 3. Quick Stats/Trust Bar (`<section id="stats">`)

- Full-width with subtle gradient background
- Large numbers with icons
- Years Established, Total Students, Professional Teachers, Successful Graduates
- **CMS Data:** stats[] (label, value, icon)

#### 4. About/School Identity (`<section id="about">`)

- Two-column layout (text + visual)
- Short compelling description
- Vision statement (prominent, large typography)
- Mission (card-based layout, not bullet points)
- School values (IMTAQ + IPTEK) as highlighted badges
- **CMS Data:** about_description, vision_statement, mission_items[], values[]

#### 5. Academic Programs/Excellence (`<section id="programs">`)

- Full-width section with alternating backgrounds
- Program highlights (MIPA, etc.) as large cards
- Curriculum features as icon grid
- Achievement highlights as stats row
- **CMS Data:** programs[] (title, description, icon, features[]), achievements[]

#### 6. Facilities Showcase (`<section id="facilities">`)

- Masonry-style grid of facility cards
- Large images with overlay text
- Computer Lab, Library, Sports Facilities, Classrooms, Mosque, Science Lab
- Hover effects with subtle lift
- **CMS Data:** facilities[] (name, description, image, icon)

#### 7. School Activities/Life (`<section id="activities">`)

- Horizontal scroll or grid layout
- Activity cards with date badges
- ANBK, Student Council, Literacy, Sports, PPDB, Technology
- **CMS Data:** activities[] (title, date, description, image, category)

#### 8. Student Testimonials (`<section id="testimonials">`)

- Card-based testimonials with photos
- Large quote styling
- Student name and program
- **CMS Data:** testimonials[] (name, program, quote, image, rating)

#### 9. Admissions CTA Section (`<section id="cta">`)

- Full-width with gradient background
- Strong call to action
- Benefits as icon list
- Clear next steps
- WhatsApp contact button (prominent)
- **CMS Data:** cta_title, cta_description, benefits[], whatsapp_number

#### 10. Footer (`<footer id="footer">`)

- 4-column grid layout with large spacing
- School Identity, Quick Links, Admissions, Contact Info
- Social media links with hover effects
- Copyright notice
- **CMS Data:** footer_columns[], social_links[], copyright_text

---

## Project Structure

```
sma_compro/
├── index.html              # Main homepage
├── css/
│   └── custom.css          # Custom styles beyond Tailwind
├── js/
│   └── main.js             # Minimal JS for interactions
├── assets/
│   ├── images/
│   │   ├── hero/           # Hero section images
│   │   ├── facilities/     # Facility images
│   │   ├── activities/     # Activity images
│   │   ├── testimonials/   # Student photos
│   │   └── logo/           # School logo
│   └── icons/              # SVG icons
├── components/             # Reference for future Blade conversion
│   ├── hero.html           # Hero section reference
│   ├── about.html          # About section reference
│   ├── programs.html       # Programs section reference
│   ├── facilities.html     # Facilities section reference
│   ├── activities.html     # Activities section reference
│   ├── testimonials.html   # Testimonials section reference
│   └── cta.html            # CTA section reference
└── README.md               # Project documentation
```

---

## Technical Specifications

### HTML Structure (CMS-Driven)

- Semantic HTML5 elements with data attributes for CMS binding
- Accessible ARIA labels
- Proper heading hierarchy
- Skip to main content link
- Component-like section blocks with clear boundaries
- Data attributes: `data-cms-section`, `data-cms-field`

### Tailwind CSS

- CDN-based for prototype
- Custom configuration for brand colors and gradients
- Mobile-first responsive design
- Utility-first approach
- Custom animations for premium feel

### JavaScript

- Mobile menu toggle with smooth animation
- Sticky header with backdrop blur
- Smooth scroll to sections
- Lazy loading for images
- Intersection Observer for scroll animations

### Responsive Breakpoints

- Mobile: < 640px (sm)
- Tablet: 640px - 1024px (md, lg)
- Desktop: > 1024px (xl, 2xl)

### CMS Integration Pattern

Each section follows this pattern:

```html
<section data-cms-section="section-name" class="...">
    <div class="container">
        <h2 data-cms-field="title">Section Title</h2>
        <div data-cms-field="content" data-cms-type="repeatable">
            <!-- Dynamic content items -->
        </div>
    </div>
</section>
```

---

## Accessibility (WCAG 2.1 AA)

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators
- Alt text for images
- Color contrast ratio ≥ 4.5:1
- Skip to main content link
- Proper heading hierarchy

---

## Performance Considerations

- Lazy loading for below-fold images
- Optimized image formats (WebP preferred)
- Minimal external dependencies
- Critical CSS inline for above-fold
- Defer non-critical JS
- Smooth scroll animations with hardware acceleration
- Optimized font loading (display: swap)

---

## CMS-Friendly Design

- Clear section boundaries with semantic IDs
- Reusable card patterns with consistent structure
- Data attributes for dynamic content binding
- Modular component structure for Blade conversion
- Content areas marked with `data-cms-*` attributes
- No hardcoded content - all text/image placeholders
- Repeatable content blocks clearly marked
- Conditional rendering support (optional sections)

---

## Content Strategy

### School Identity

- Name: SMA AL-MANAR CIBARUSAH
- Address: Jl Raya Cibarusah NO 10, Kab. Bekasi 17340
- Phone: 085777492929
- Email: info@smaalmanarcibarusah.sch.id

### Vision

"Mewujudkan insan Indonesia yang berbudi pekerti luhur, berbudaya, berwawasan lingkungan, unggul dalam prestasi, serta kompetitif dalam dunia global."

### Mission

1. Meningkatkan mutu pendidikan yang mengacu pada nilai IMTAQ dan IPTEK
2. Mengoptimalkan seluruh komponen sekolah
3. Mengedepankan pendidikan karakter
4. Menanamkan kedisiplinan
5. Menumbuhkan budaya gemar membaca dengan program literasi

### Key Selling Points

- Gratis SPP 3 Tahun
- Professional Teachers
- Modern Facilities
- Character Education
- Academic Excellence

---

## Premium Design Guidelines

### Visual Hierarchy

- Use large whitespace (64px-128px section padding)
- Strong contrast between headings and body text
- Clear visual flow from top to bottom
- Emphasize CTAs with size, color, and glow effects

### Layout Principles

- Full-width sections for impact
- Centered content containers (max-width: 1280px)
- Generous spacing between elements
- Avoid dense layouts - let content breathe

### Premium Effects

- Subtle gradients on backgrounds and buttons
- Soft shadows with large blur radius
- Smooth transitions (300ms ease)
- Hover effects with lift and glow
- Backdrop blur on sticky elements

### Typography Hierarchy

- H1: 64px (desktop), 40px (mobile)
- H2: 48px (desktop), 32px (mobile)
- H3: 24px (desktop), 20px (mobile)
- Body: 16px with 1.7 line height
- Use letter-spacing for headings

---

## Implementation Checklist

- [x] Analyze current website and gather requirements
- [x] Define UX hierarchy and section flow
- [x] Design color scheme and typography system
- [x] Plan folder structure and technical architecture
- [x] Apply premium design refinements
- [ ] Create project folder structure
- [ ] Set up Tailwind CSS configuration (CDN-based)
- [ ] Create index.html with semantic HTML structure
- [ ] Build Header/Navigation component with sticky behavior
- [ ] Build Hero section with cinematic imagery and CTAs
- [ ] Build Quick Stats/Trust Bar section
- [ ] Build About/School Identity section (Vision & Mission)
- [ ] Build Academic Programs/Excellence section
- [ ] Build Facilities Showcase section with card grid
- [ ] Build School Activities/Life section
- [ ] Build Student Testimonials section
- [ ] Build Admissions CTA section
- [ ] Build Footer with 4-column layout
- [ ] Add custom CSS for animations and transitions
- [ ] Add minimal JavaScript for mobile menu and interactions
- [ ] Create placeholder images and content
- [ ] Add accessibility features (ARIA labels, keyboard nav)
- [ ] Test responsive breakpoints (mobile, tablet, desktop)
- [ ] Create README documentation
- [ ] Review and refine design quality

---

## Next Steps

Once this plan is approved, switch to **Code mode** to implement the static HTML prototype with Tailwind CSS.
