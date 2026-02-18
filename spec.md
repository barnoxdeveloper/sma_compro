# SMA AL-MANAR CIBARUSAH - Laravel CMS Technical Specification

## Document Information

- **Project**: SMA AL-MANAR CIBARUSAH Website CMS
- **Version**: 1.0.0
- **Date**: 2025-02-18
- **Target Framework**: Laravel 12
- **Admin Panel**: Vue 3
- **Purpose**: Technical specification for converting static HTML to dynamic CMS-driven system

---

## Table of Contents

1. [Executive Summary](#executive-summary)
2. [Content Classification](#content-classification)
3. [Dynamic Content Identification](#dynamic-content-identification)
4. [Database Modeling Strategy](#database-modeling-strategy)
5. [Global Settings Strategy](#global-settings-strategy)
6. [Media Management Strategy](#media-management-strategy)
7. [CMS Architecture Considerations](#cms-architecture-considerations)
8. [Laravel Integration Considerations](#laravel-integration-considerations)
9. [Implementation Roadmap](#implementation-roadmap)

---

## Executive Summary

This specification document outlines the data architecture required to transform the static HTML prototype of SMA AL-MANAR CIBARUSAH into a dynamic, CMS-driven Laravel application. The website is an Indonesian Islamic high school company profile with sections for hero, statistics, about, programs, facilities, activities, testimonials, and contact information.

The analysis identifies **7 fully dynamic sections** requiring dedicated database tables, **4 repeatable content types** requiring relational structures, and **global settings** for school identity and configuration. The design prioritizes maintainability, scalability, and ease of content management for school administrators.

---

## Content Classification

### 1. Fully Dynamic Sections (Require Dedicated Tables)

| Section       | Table Name         | Justification                                                                                                                |
| ------------- | ------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| Hero Section  | `hero_sections`    | Contains multiple editable fields (title, subtitle, badge, CTAs, background image) that change frequently based on campaigns |
| Programs      | `programs`         | Repeatable academic programs with features list, requires CRUD operations                                                    |
| Facilities    | `facilities`       | Repeatable facility items with images, descriptions, and icons                                                               |
| Activities    | `activities`       | Repeatable activity posts with images, categories, dates, and descriptions                                                   |
| Testimonials  | `testimonials`     | Repeatable student testimonials with quotes, names, and programs                                                             |
| Navigation    | `navigation_items` | Dynamic menu structure that may change over time                                                                             |
| Media Library | `media`            | Centralized media management for all images and files                                                                        |

### 2. Repeatable Content (Relational Structure)

| Content Type      | Parent Table     | Child Table         | Relationship |
| ----------------- | ---------------- | ------------------- | ------------ |
| Mission Items     | `about_sections` | `mission_items`     | One-to-Many  |
| Program Features  | `programs`       | `program_features`  | One-to-Many  |
| Achievement Items | `achievements`   | `achievement_items` | One-to-Many  |
| CTA Benefits      | `cta_sections`   | `cta_benefits`      | One-to-Many  |

### 3. Semi-Static (Settings Table)

| Content              | Settings Key                                             | Justification                          |
| -------------------- | -------------------------------------------------------- | -------------------------------------- |
| School Name          | `school_name`                                            | Core identity, rarely changes          |
| School Tagline       | `school_tagline`                                         | Core identity, rarely changes          |
| Contact Address      | `contact_address`                                        | Changes infrequently                   |
| Contact Phone        | `contact_phone`                                          | Changes infrequently                   |
| Contact Email        | `contact_email`                                          | Changes infrequently                   |
| Social Media Links   | `social_facebook`, `social_instagram`, `social_whatsapp` | Links may change but structure remains |
| SEO Meta Title       | `seo_title`                                              | SEO configuration                      |
| SEO Meta Description | `seo_description`                                        | SEO configuration                      |
| E-Learning URL       | `elearning_url`                                          | External service link                  |
| PPDB WhatsApp Number | `ppdb_whatsapp`                                          | Contact configuration                  |

### 4. Fully Static (No Database Required)

| Content                    | Justification                  |
| -------------------------- | ------------------------------ |
| Tailwind CSS Configuration | Design system, not content     |
| Custom CSS                 | Styling, not content           |
| JavaScript Interactions    | Frontend behavior, not content |
| SVG Icons                  | Design assets, not content     |
| Color Scheme               | Design system, not content     |

---

## Dynamic Content Identification

### Hero Section

**Editable Fields:**

- Background image
- Badge text (e.g., "Penerimaan Siswa Baru 2025/2026 Dibuka")
- Main title (multi-line with HTML support)
- Subtitle
- Primary CTA button (text, link)
- Secondary CTA button (text, link)
- Trust badges (array of label + icon)

**Data Model:** Single record table with JSON columns for CTAs and badges

### Statistics Section

**Editable Fields:**

- 4 statistics with values and labels
- Example: "15+ Tahun Berdiri", "500+ Siswa Aktif"

**Data Model:** JSON column in settings table (simple key-value pairs)

### About Section

**Editable Fields:**

- Section title
- Description text
- Vision statement
- Mission items (repeatable)
- Values badges (array of text)

**Data Model:** Main table for about content + separate table for missions

### Programs Section

**Editable Fields:**

- Section title
- Section description
- Program cards (repeatable):
    - Title
    - Description
    - Icon/SVG reference
    - Features list (repeatable)

**Data Model:** Programs table with hasMany relationship to features

### Facilities Section

**Editable Fields:**

- Section title
- Section description
- Facility cards (repeatable):
    - Name
    - Description
    - Image
    - Icon/SVG reference

**Data Model:** Facilities table with media relationship

### Activities Section

**Editable Fields:**

- Section title
- Section description
- Activity cards (repeatable):
    - Title
    - Description
    - Image
    - Category
    - Date

**Data Model:** Activities table with media relationship

### Testimonials Section

**Editable Fields:**

- Section title
- Section description
- Testimonial cards (repeatable):
    - Quote
    - Student name
    - Program (MIPA/IPS)
    - Rating (5 stars)

**Data Model:** Testimonials table

### CTA Section

**Editable Fields:**

- Title
- Description
- Benefits list (repeatable)
- WhatsApp button (number, text)
- Secondary button (text, link)
- Background image

**Data Model:** CTA sections table with hasMany relationship to benefits

### Navigation

**Editable Fields:**

- Menu items (repeatable):
    - Label
    - URL/Anchor
    - Order
    - Parent (for dropdowns)
    - Is active

**Data Model:** Navigation items table with self-referencing relationship

### Footer

**Editable Fields:**

- School description
- Quick links
- Admissions links
- Contact information
- Social media links
- Copyright text

**Data Model:** Mostly settings, quick links can be navigation items

---

## Database Modeling Strategy

### Table: `hero_sections`

Stores hero section content for the homepage.

```sql
CREATE TABLE hero_sections (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    badge_text VARCHAR(255) NULL,
    title TEXT NOT NULL,
    subtitle TEXT NULL,
    background_image_id BIGINT UNSIGNED NULL,
    primary_cta_label VARCHAR(255) NULL,
    primary_cta_url VARCHAR(255) NULL,
    secondary_cta_label VARCHAR(255) NULL,
    secondary_cta_url VARCHAR(255) NULL,
    trust_badges JSON NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (background_image_id) REFERENCES media(id) ON DELETE SET NULL
);
```

**Indexes:**

- `is_active` for filtering active hero

**JSON Structure for `trust_badges`:**

```json
[
    { "icon": "check-circle", "label": "Terakreditasi" },
    { "icon": "star", "label": "Gratis SPP 3 Tahun" }
]
```

---

### Table: `about_sections`

Stores about section content including vision.

```sql
CREATE TABLE about_sections (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    vision_statement TEXT NOT NULL,
    values JSON NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

**JSON Structure for `values`:**

```json
["IMTAQ", "IPTEK", "Karakter", "Prestasi"]
```

---

### Table: `mission_items`

Repeatable mission statements linked to about section.

```sql
CREATE TABLE mission_items (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    about_section_id BIGINT UNSIGNED NOT NULL,
    content TEXT NOT NULL,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (about_section_id) REFERENCES about_sections(id) ON DELETE CASCADE
);
```

**Indexes:**

- `about_section_id` for queries
- `sort_order` for ordering

---

### Table: `programs`

Academic programs offered by the school.

```sql
CREATE TABLE programs (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    description TEXT NOT NULL,
    icon VARCHAR(100) NULL,
    is_active BOOLEAN DEFAULT TRUE,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

**Indexes:**

- `slug` for URL routing
- `is_active` for filtering
- `sort_order` for ordering

---

### Table: `program_features`

Features list for each program.

```sql
CREATE TABLE program_features (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    program_id BIGINT UNSIGNED NOT NULL,
    feature VARCHAR(255) NOT NULL,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (program_id) REFERENCES programs(id) ON DELETE CASCADE
);
```

**Indexes:**

- `program_id` for queries
- `sort_order` for ordering

---

### Table: `facilities`

School facilities with images.

```sql
CREATE TABLE facilities (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    description TEXT NOT NULL,
    image_id BIGINT UNSIGNED NULL,
    icon VARCHAR(100) NULL,
    is_active BOOLEAN DEFAULT TRUE,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (image_id) REFERENCES media(id) ON DELETE SET NULL
);
```

**Indexes:**

- `slug` for URL routing
- `is_active` for filtering
- `sort_order` for ordering

---

### Table: `activities`

School activities and events.

```sql
CREATE TABLE activities (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    description TEXT NOT NULL,
    image_id BIGINT UNSIGNED NULL,
    category VARCHAR(100) NULL,
    activity_date DATE NULL,
    display_date VARCHAR(50) NULL,
    is_active BOOLEAN DEFAULT TRUE,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (image_id) REFERENCES media(id) ON DELETE SET NULL
);
```

**Indexes:**

- `slug` for URL routing
- `category` for filtering
- `activity_date` for chronological ordering
- `is_active` for filtering
- `sort_order` for ordering

---

### Table: `testimonials`

Student testimonials.

```sql
CREATE TABLE testimonials (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    quote TEXT NOT NULL,
    student_name VARCHAR(255) NOT NULL,
    program VARCHAR(50) NULL,
    rating INT DEFAULT 5,
    avatar_id BIGINT UNSIGNED NULL,
    is_active BOOLEAN DEFAULT TRUE,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (avatar_id) REFERENCES media(id) ON DELETE SET NULL
);
```

**Indexes:**

- `is_active` for filtering
- `sort_order` for ordering
- `program` for filtering by program

---

### Table: `cta_sections`

Call-to-action section content.

```sql
CREATE TABLE cta_sections (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    background_image_id BIGINT UNSIGNED NULL,
    whatsapp_number VARCHAR(50) NULL,
    whatsapp_button_label VARCHAR(255) NULL,
    secondary_button_label VARCHAR(255) NULL,
    secondary_button_url VARCHAR(255) NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (background_image_id) REFERENCES media(id) ON DELETE SET NULL
);
```

---

### Table: `cta_benefits`

Benefits list for CTA section.

```sql
CREATE TABLE cta_benefits (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    cta_section_id BIGINT UNSIGNED NOT NULL,
    benefit_text VARCHAR(255) NOT NULL,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (cta_section_id) REFERENCES cta_sections(id) ON DELETE CASCADE
);
```

**Indexes:**

- `cta_section_id` for queries
- `sort_order` for ordering

---

### Table: `achievements`

School achievements section.

```sql
CREATE TABLE achievements (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

---

### Table: `achievement_items`

Individual achievement items.

```sql
CREATE TABLE achievement_items (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    achievement_id BIGINT UNSIGNED NOT NULL,
    value VARCHAR(100) NOT NULL,
    label VARCHAR(255) NOT NULL,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (achievement_id) REFERENCES achievements(id) ON DELETE CASCADE
);
```

---

### Table: `navigation_items`

Dynamic navigation menu structure.

```sql
CREATE TABLE navigation_items (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    label VARCHAR(255) NOT NULL,
    url VARCHAR(255) NOT NULL,
    parent_id BIGINT UNSIGNED NULL,
    sort_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    opens_in_new_tab BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (parent_id) REFERENCES navigation_items(id) ON DELETE CASCADE
);
```

**Indexes:**

- `parent_id` for hierarchical queries
- `sort_order` for ordering
- `is_active` for filtering

---

### Table: `settings`

Global settings for the website.

```sql
CREATE TABLE settings (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `key` VARCHAR(100) NOT NULL UNIQUE,
    value TEXT NULL,
    type ENUM('string', 'text', 'json', 'boolean', 'integer') DEFAULT 'string',
    group_name VARCHAR(50) NULL,
    description TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

**Indexes:**

- `key` for lookups
- `group_name` for grouped queries

**Default Settings:**

| Key              | Type   | Group    | Description              |
| ---------------- | ------ | -------- | ------------------------ |
| school_name      | string | identity | School name              |
| school_tagline   | string | identity | School tagline/location  |
| contact_address  | text   | contact  | Physical address         |
| contact_phone    | string | contact  | Phone number             |
| contact_email    | string | contact  | Email address            |
| social_facebook  | string | social   | Facebook URL             |
| social_instagram | string | social   | Instagram URL            |
| social_whatsapp  | string | social   | WhatsApp number          |
| elearning_url    | string | external | E-Learning platform URL  |
| ppdb_whatsapp    | string | contact  | PPDB WhatsApp number     |
| seo_title        | string | seo      | Default page title       |
| seo_description  | text   | seo      | Default meta description |
| copyright_text   | string | footer   | Copyright notice         |
| stats_data       | json   | content  | Statistics data          |

---

### Table: `media`

Centralized media management using polymorphic relationships.

```sql
CREATE TABLE media (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    file_name VARCHAR(255) NOT NULL,
    file_path VARCHAR(500) NOT NULL,
    file_type VARCHAR(50) NOT NULL,
    file_size BIGINT UNSIGNED NOT NULL,
    mime_type VARCHAR(100) NOT NULL,
    alt_text VARCHAR(255) NULL,
    caption TEXT NULL,
    width INT NULL,
    height INT NULL,
    disk VARCHAR(50) DEFAULT 'public',
    collection_name VARCHAR(100) NULL,
    mediable_type VARCHAR(255) NULL,
    mediable_id BIGINT UNSIGNED NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX mediable_index (mediable_type, mediable_id),
    INDEX collection_index (collection_name)
);
```

**Indexes:**

- `mediable_type`, `mediable_id` for polymorphic queries
- `collection_name` for grouping

---

### Table: `users`

Admin users for CMS access.

```sql
CREATE TABLE users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('super_admin', 'admin', 'editor') DEFAULT 'editor',
    is_active BOOLEAN DEFAULT TRUE,
    email_verified_at TIMESTAMP NULL,
    remember_token VARCHAR(100) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

**Indexes:**

- `email` for authentication
- `is_active` for filtering

---

### Table: `activity_logs`

Audit trail for content changes.

```sql
CREATE TABLE activity_logs (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NULL,
    action VARCHAR(50) NOT NULL,
    model_type VARCHAR(255) NOT NULL,
    model_id BIGINT UNSIGNED NOT NULL,
    old_values JSON NULL,
    new_values JSON NULL,
    ip_address VARCHAR(45) NULL,
    user_agent TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX model_index (model_type, model_id),
    INDEX user_index (user_id),
    INDEX created_at_index (created_at)
);
```

---

## Global Settings Strategy

### Settings Table Design Rationale

The `settings` table uses a key-value pattern for content that:

1. **Changes infrequently** - School identity, contact info, social links
2. **Has no relational requirements** - No need for joins or complex queries
3. **Is globally accessed** - Used across multiple pages/sections
4. **Has simple structure** - Single values or JSON arrays

### Settings Groups

#### Identity Group

- `school_name` - "SMA AL-MANAR"
- `school_tagline` - "CIBARUSAH"

#### Contact Group

- `contact_address` - Full address
- `contact_phone` - Phone number
- `contact_email` - Email address
- `ppdb_whatsapp` - WhatsApp for PPDB

#### Social Group

- `social_facebook` - Facebook URL
- `social_instagram` - Instagram URL
- `social_whatsapp` - WhatsApp link

#### SEO Group

- `seo_title` - Default meta title
- `seo_description` - Default meta description

#### External Group

- `elearning_url` - E-Learning platform URL

#### Content Group

- `stats_data` - JSON array of statistics

#### Footer Group

- `copyright_text` - Copyright notice

### Why Settings vs Dedicated Tables?

| Content      | Settings                          | Dedicated Table                      |
| ------------ | --------------------------------- | ------------------------------------ |
| School name  | ✅ Single value, rarely changes   | ❌ Overkill                          |
| Contact info | ✅ Simple key-value pairs         | ❌ No relationships needed           |
| Statistics   | ✅ JSON array, simple structure   | ❌ No CRUD needed                    |
| Programs     | ❌ Multiple fields, relationships | ✅ Has features, needs CRUD          |
| Facilities   | ❌ Multiple fields, images        | ✅ Has images, needs CRUD            |
| Activities   | ❌ Multiple fields, dates         | ✅ Has dates, categories, needs CRUD |

---

## Media Management Strategy

### Media Table Design

The `media` table uses a polymorphic relationship pattern to support:

1. **Centralized storage** - All media in one table
2. **Multiple associations** - Same image can be used in multiple places
3. **Type safety** - File type, size, dimensions tracked
4. **Collection grouping** - Images can be grouped by collection
5. **Metadata** - Alt text, captions for accessibility

### Media Relationships

```php
// In HeroSection model
public function backgroundImage()
{
    return $this->belongsTo(Media::class, 'background_image_id');
}

// In Facility model
public function image()
{
    return $this->belongsTo(Media::class, 'image_id');
}

// Polymorphic relationship for flexible attachments
public function media()
{
    return $this->morphMany(Media::class, 'mediable');
}
```

### Storage Strategy

1. **Local Storage (Development)**: `storage/app/public`
2. **S3/Cloud Storage (Production)**: AWS S3, DigitalOcean Spaces, or similar
3. **CDN Integration**: CloudFront or similar for image optimization

### Image Optimization

- Use Laravel's intervention/image package for on-the-fly resizing
- Generate multiple sizes (thumbnail, medium, large)
- WebP format support for modern browsers
- Lazy loading for performance

### Media Collections

| Collection  | Purpose                | Sizes               |
| ----------- | ---------------------- | ------------------- |
| hero        | Hero background images | 1920x1080, 1280x720 |
| facility    | Facility images        | 800x600, 400x300    |
| activity    | Activity images        | 800x500, 400x250    |
| testimonial | Avatar images          | 100x100             |
| general     | General uploads        | Original            |

---

## CMS Architecture Considerations

### Content Modularity

The architecture supports modular content management:

1. **Section-based editing** - Each major section has its own CRUD interface
2. **Reusable components** - Programs, facilities, activities can be reused
3. **Preview mode** - Draft content before publishing
4. **Version control** - Track changes with activity logs

### Future Multi-Page Support

The database design supports expansion to multiple pages:

1. **Pages table** - Can be added for additional pages
2. **Page sections** - Sections can be assigned to specific pages
3. **Navigation hierarchy** - Already supports nested menu items
4. **SEO per page** - Settings can be extended for page-specific SEO

### Localization Readiness

For future multi-language support:

1. **Translatable fields** - Use JSON columns or separate translation tables
2. **Language prefix** - Add `locale` column to content tables
3. **Fallback strategy** - Default to Indonesian if translation missing

**Example translation table structure:**

```sql
CREATE TABLE translations (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    translatable_type VARCHAR(255) NOT NULL,
    translatable_id BIGINT UNSIGNED NOT NULL,
    locale VARCHAR(10) NOT NULL,
    field VARCHAR(50) NOT NULL,
    value TEXT NOT NULL,
    UNIQUE KEY unique_translation (translatable_type, translatable_id, locale, field),
    INDEX translatable_index (translatable_type, translatable_id)
);
```

### SEO Metadata Storage

SEO metadata is stored in two ways:

1. **Global defaults** - In `settings` table
2. **Per-section** - Can be added to section tables as needed

**Recommended fields for SEO:**

- `meta_title` - Page title
- `meta_description` - Meta description
- `og_title` - Open Graph title
- `og_description` - Open Graph description
- `og_image_id` - Open Graph image

### Auditability and Maintainability

1. **Activity Logs** - All changes tracked with user, timestamp, and values
2. **Soft Deletes** - Use `deleted_at` instead of hard deletes
3. **Timestamps** - `created_at` and `updated_at` on all tables
4. **User Roles** - Super admin, admin, editor with different permissions
5. **Validation Rules** - Server-side validation for all inputs

---

## Laravel Integration Considerations

### Eloquent Models

```php
// HeroSection.php
class HeroSection extends Model
{
    protected $fillable = [
        'badge_text', 'title', 'subtitle', 'background_image_id',
        'primary_cta_label', 'primary_cta_url',
        'secondary_cta_label', 'secondary_cta_url',
        'trust_badges', 'is_active'
    ];

    protected $casts = [
        'trust_badges' => 'array',
        'is_active' => 'boolean'
    ];

    public function backgroundImage()
    {
        return $this->belongsTo(Media::class, 'background_image_id');
    }
}

// Program.php
class Program extends Model
{
    protected $fillable = [
        'title', 'slug', 'description', 'icon', 'is_active', 'sort_order'
    ];

    public function features()
    {
        return $this->hasMany(ProgramFeature::class)->orderBy('sort_order');
    }

    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }
}
```

### API Controllers

```php
// HeroSectionController.php
class HeroSectionController extends Controller
{
    public function index()
    {
        return HeroSection::with('backgroundImage')
            ->where('is_active', true)
            ->firstOrFail();
    }

    public function update(Request $request, HeroSection $heroSection)
    {
        $validated = $request->validate([
            'title' => 'required|string',
            'subtitle' => 'nullable|string',
            'background_image_id' => 'nullable|exists:media,id',
            // ... other fields
        ]);

        $heroSection->update($validated);

        return response()->json($heroSection->load('backgroundImage'));
    }
}
```

### Vue 3 Admin Panel Structure

```
resources/js/admin/
├── components/
│   ├── HeroSectionEditor.vue
│   ├── ProgramEditor.vue
│   ├── FacilityEditor.vue
│   ├── ActivityEditor.vue
│   ├── TestimonialEditor.vue
│   ├── MediaUploader.vue
│   └── NavigationEditor.vue
├── pages/
│   ├── Dashboard.vue
│   ├── HeroSection.vue
│   ├── Programs.vue
│   ├── Facilities.vue
│   ├── Activities.vue
│   ├── Testimonials.vue
│   ├── Settings.vue
│   └── MediaLibrary.vue
├── composables/
│   ├── useHeroSection.js
│   ├── usePrograms.js
│   ├── useMedia.js
│   └── useSettings.js
└── stores/
    ├── hero.js
    ├── programs.js
    ├── media.js
    └── settings.js
```

### Routes

```php
// routes/api.php
Route::middleware('auth:sanctum')->group(function () {
    // Hero Section
    Route::apiResource('hero-sections', HeroSectionController::class)->only(['index', 'update']);

    // Programs
    Route::apiResource('programs', ProgramController::class);
    Route::apiResource('programs.features', ProgramFeatureController::class)->except(['index', 'show']);

    // Facilities
    Route::apiResource('facilities', FacilityController::class);

    // Activities
    Route::apiResource('activities', ActivityController::class);

    // Testimonials
    Route::apiResource('testimonials', TestimonialController::class);

    // Settings
    Route::get('settings', [SettingController::class, 'index']);
    Route::put('settings', [SettingController::class, 'update']);

    // Media
    Route::post('media/upload', [MediaController::class, 'upload']);
    Route::apiResource('media', MediaController::class)->only(['index', 'show', 'destroy']);

    // Navigation
    Route::apiResource('navigation', NavigationController::class);
});

// Public API routes
Route::get('public/hero', [PublicApiController::class, 'hero']);
Route::get('public/programs', [PublicApiController::class, 'programs']);
Route::get('public/facilities', [PublicApiController::class, 'facilities']);
Route::get('public/activities', [PublicApiController::class, 'activities']);
Route::get('public/testimonials', [PublicApiController::class, 'testimonials']);
Route::get('public/settings', [PublicApiController::class, 'settings']);
```

### Caching Strategy

```php
// Cache hero section for 24 hours
Route::get('public/hero', function () {
    return Cache::remember('hero-section', 86400, function () {
        return HeroSection::with('backgroundImage')
            ->where('is_active', true)
            ->firstOrFail();
    });
});

// Cache settings for 1 hour
Route::get('public/settings', function () {
    return Cache::remember('settings', 3600, function () {
        return Setting::all()->pluck('value', 'key');
    });
});
```

### Validation Rules

```php
// FormRequest classes for validation
class HeroSectionRequest extends FormRequest
{
    public function rules()
    {
        return [
            'title' => 'required|string|max:500',
            'subtitle' => 'nullable|string|max:1000',
            'badge_text' => 'nullable|string|max:255',
            'background_image_id' => 'nullable|exists:media,id',
            'primary_cta_label' => 'nullable|string|max:255',
            'primary_cta_url' => 'nullable|url|max:500',
            'secondary_cta_label' => 'nullable|string|max:255',
            'secondary_cta_url' => 'nullable|url|max:500',
            'trust_badges' => 'nullable|array',
            'trust_badges.*.icon' => 'required|string',
            'trust_badges.*.label' => 'required|string|max:255',
            'is_active' => 'boolean',
        ];
    }
}
```

---

## Implementation Roadmap

### Phase 1: Core Infrastructure (Week 1-2)

- [ ] Set up Laravel 12 project
- [ ] Configure database and migrations
- [ ] Create base models and relationships
- [ ] Set up authentication (Sanctum)
- [ ] Create Media model and storage configuration

### Phase 2: Content Tables (Week 3-4)

- [ ] Create hero_sections table and model
- [ ] Create about_sections and mission_items tables
- [ ] Create programs and program_features tables
- [ ] Create facilities table
- [ ] Create activities table
- [ ] Create testimonials table
- [ ] Create cta_sections and cta_benefits tables
- [ ] Create achievements and achievement_items tables

### Phase 3: Settings and Navigation (Week 5)

- [ ] Create settings table with default values
- [ ] Create navigation_items table
- [ ] Implement settings service
- [ ] Create navigation service

### Phase 4: API Development (Week 6-7)

- [ ] Create API controllers for all content types
- [ ] Implement validation with FormRequest
- [ ] Add authentication middleware
- [ ] Create public API endpoints
- [ ] Implement caching strategy

### Phase 5: Vue 3 Admin Panel (Week 8-10)

- [ ] Set up Vue 3 project with Vite
- [ ] Create layout and navigation
- [ ] Build HeroSectionEditor component
- [ ] Build ProgramEditor component
- [ ] Build FacilityEditor component
- [ ] Build ActivityEditor component
- [ ] Build TestimonialEditor component
- [ ] Build Settings page
- [ ] Build MediaLibrary component
- [ ] Build NavigationEditor component

### Phase 6: Frontend Integration (Week 11-12)

- [ ] Convert static HTML to Blade templates
- [ ] Integrate API data into templates
- [ ] Implement dynamic content rendering
- [ ] Add loading states and error handling
- [ ] Optimize performance

### Phase 7: Testing and Deployment (Week 13-14)

- [ ] Write unit tests for models
- [ ] Write feature tests for API
- [ ] Write component tests for Vue
- [ ] Set up CI/CD pipeline
- [ ] Configure production environment
- [ ] Deploy to production
- [ ] Monitor and optimize

---

## Appendix

### Database Schema Summary

| Table               | Purpose              | Records   |
| ------------------- | -------------------- | --------- |
| `users`             | Admin users          | ~5-10     |
| `hero_sections`     | Hero content         | 1         |
| `about_sections`    | About content        | 1         |
| `mission_items`     | Mission statements   | ~4        |
| `programs`          | Academic programs    | ~3-5      |
| `program_features`  | Program features     | ~9-15     |
| `facilities`        | School facilities    | ~6-10     |
| `activities`        | School activities    | ~10-20    |
| `testimonials`      | Student testimonials | ~4-10     |
| `cta_sections`      | CTA content          | 1         |
| `cta_benefits`      | CTA benefits         | ~4        |
| `achievements`      | Achievement sections | 1         |
| `achievement_items` | Achievement items    | ~4        |
| `navigation_items`  | Menu items           | ~6-10     |
| `settings`          | Global settings      | ~15-20    |
| `media`             | Media files          | ~50-100   |
| `activity_logs`     | Audit trail          | Unlimited |

### Technology Stack

- **Backend**: Laravel 12, PHP 8.3+
- **Frontend**: Vue 3, Vite, Tailwind CSS
- **Database**: MySQL 8.0+ / PostgreSQL 14+
- **Storage**: Local (dev), S3 (prod)
- **Authentication**: Laravel Sanctum
- **Image Processing**: intervention/image
- **API Documentation**: OpenAPI/Swagger

### Security Considerations

1. **Authentication**: Sanctum tokens for API access
2. **Authorization**: Role-based access control
3. **Validation**: Server-side validation on all inputs
4. **CSRF Protection**: Enabled for web routes
5. **XSS Prevention**: Blade auto-escaping, Vue v-html caution
6. **SQL Injection**: Eloquent ORM with parameter binding
7. **File Upload**: Validate file types, sizes, and scan for malware
8. **Rate Limiting**: API rate limiting for public endpoints

---

**Document Version**: 1.0.0
**Last Updated**: 2025-02-18
**Status**: Ready for Implementation
