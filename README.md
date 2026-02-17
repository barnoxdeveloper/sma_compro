# SMA AL-MANAR CIBARUSAH - Website Redesign Prototype

A premium, modern static HTML prototype for SMA AL-MANAR CIBARUSAH, an Indonesian Islamic high school website redesign. This prototype demonstrates visual design, layout structure, and UX architecture before implementation into Laravel 12 + Vue 3.

## 🎨 Design Features

- **Premium Visual Direction:** Whitespace-heavy, elegant design with subtle gradients and soft shadows
- **Modern Color Palette:** Deep emerald green primary, soft green secondary, gold/amber accents
- **Typography:** Plus Jakarta Sans for a clean, professional look
- **Responsive Design:** Mobile-first approach with breakpoints for tablet and desktop
- **Accessibility:** WCAG 2.1 AA compliant with semantic HTML and ARIA labels

## 📁 Project Structure

```
sma_compro/
├── index.html              # Main homepage
├── css/
│   └── custom.css          # Custom styles beyond Tailwind
├── js/
│   └── main.js             # Minimal JS for interactions
├── assets/
│   ├── images/             # Image assets (to be added)
│   └── icons/              # SVG icons (to be added)
├── components/             # Reference for future Blade conversion
├── plans/
│   └── sma-almanar-redesign-plan.md  # Detailed design plan
└── README.md               # This file
```

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No build tools required (uses Tailwind CSS via CDN)

### Running the Prototype

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Alternatively, use a local server:

    ```bash
    # Using Python 3
    python -m http.server 8000

    # Using Node.js (with http-server)
    npx http-server
    ```

4. Navigate to `http://localhost:8000`

## 📄 Page Sections

1. **Header/Navigation** - Sticky header with logo, navigation links, and CTAs
2. **Hero Section** - Cinematic imagery with tagline and primary CTAs
3. **Quick Stats/Trust Bar** - Key credibility numbers
4. **About/School Identity** - Vision, Mission, and Values
5. **Academic Programs** - Program highlights (MIPA, IPS, Tahfidz)
6. **Facilities Showcase** - Grid of facility cards
7. **School Activities** - Activities carousel/grid
8. **Student Testimonials** - Card-based testimonials
9. **Admissions CTA** - Strong call-to-action section
10. **Footer** - 4-column layout with contact info

## 🎯 Design System

### Colors

| Role           | Hex       | Usage                                    |
| -------------- | --------- | ---------------------------------------- |
| Primary        | `#047857` | Brand identity, headers, primary buttons |
| Secondary      | `#10B981` | Accents, secondary elements              |
| Accent         | `#D97706` | CTAs, highlights, important elements     |
| Neutral Dark   | `#0F172A` | Headings, primary text                   |
| Neutral Medium | `#475569` | Body text, secondary text                |
| Neutral Light  | `#F1F5F9` | Section backgrounds                      |
| White          | `#FFFFFF` | Card backgrounds, content areas          |

### Typography

- **Font Family:** Plus Jakarta Sans
- **H1:** 64px (desktop), 40px (mobile)
- **H2:** 48px (desktop), 32px (mobile)
- **H3:** 24px (desktop), 20px (mobile)
- **Body:** 16px with 1.7 line height

### Spacing

- Section padding: 64px, 96px, 128px
- Element spacing: 24px, 32px, 48px
- Base spacing: 4px, 8px, 12px, 16px

## 🔧 Technologies Used

- **HTML5** - Semantic markup
- **Tailwind CSS** - Utility-first CSS framework (via CDN)
- **Vanilla JavaScript** - Minimal interactions
- **Google Fonts** - Plus Jakarta Sans

## ♿ Accessibility Features

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators
- Alt text for images
- Color contrast ratio ≥ 4.5:1
- Skip to main content link
- Proper heading hierarchy
- Reduced motion support
- High contrast mode support

## 📱 Responsive Breakpoints

- **Mobile:** < 640px (sm)
- **Tablet:** 640px - 1024px (md, lg)
- **Desktop:** > 1024px (xl, 2xl)

## 🔄 CMS Integration

This prototype is designed for easy conversion to Laravel Blade components. Each section includes:

- `data-cms-section` - Section identifier
- `data-cms-field` - Field identifier for dynamic content
- `data-cms-type` - Type indicator (repeatable, etc.)

### Example CMS Pattern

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

## 🎨 Premium Design Effects

- **Subtle Gradients:** Primary gradient, soft background, hero overlay, CTA gradient
- **Soft Shadows:** Large blur radius for elegant feel
- **Glow Effects:** For CTAs and interactive elements
- **Smooth Transitions:** 300ms ease animations
- **Backdrop Blur:** On sticky elements
- **Hover Effects:** Lift and glow on cards

## 📊 Performance Considerations

- Lazy loading for below-fold images
- Optimized image formats (WebP preferred)
- Minimal external dependencies
- Critical CSS inline for above-fold
- Defer non-critical JS
- Smooth scroll animations with hardware acceleration
- Optimized font loading (display: swap)

## 🚧 Future Implementation

This prototype will be converted to:

- **Backend:** Laravel 12
- **Frontend:** Vue 3 (admin panel)
- **CMS:** Custom Laravel-based CMS
- **Database:** MySQL/PostgreSQL

## 📝 Content Strategy

### School Identity

- **Name:** SMA AL-MANAR CIBARUSAH
- **Address:** Jl Raya Cibarusah NO 10, Kab. Bekasi 17340
- **Phone:** 085777492929
- **Email:** info@smaalmanarcibarusah.sch.id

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

## 🤝 Contributing

This is a prototype project. For production implementation, please follow the Laravel and Vue 3 best practices.

## 📄 License

This project is proprietary and confidential.

## 👥 Contact

- **School:** SMA AL-MANAR CIBARUSAH
- **Website:** https://smaalmanarcibarusah.sch.id/
- **Email:** info@smaalmanarcibarusah.sch.id
- **Phone:** 085777492929

---

**Built with ❤️ for SMA AL-MANAR CIBARUSAH**
