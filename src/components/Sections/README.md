# Reusable Section Components

This directory contains fully functional and responsive React components extracted from the WebsiteDevelopment page. Each component is designed to be reusable across 60-80 pages with props-based content updates.

## Components Overview

### 1. Breadcrumbs
**File:** `Breadcrumbs.jsx`
**Purpose:** Navigation breadcrumb component with customizable items and styling.

**Props:**
- `items` (array): Array of breadcrumb items with `label`, `path`, `showIcon`, `isCurrent`
- `className` (string): Additional CSS classes
- `iconColor` (string): Color for the home icon
- `backgroundColor` (string): Background color for the home icon
- `textColor` (string): Text color for the home icon

**Example:**
```jsx
<Breadcrumbs 
  items={[
    { label: "Home", path: "/", showIcon: true },
    { label: "Services", path: "/services" },
    { label: "Website Development", path: null, isCurrent: true }
  ]}
/>
```

### 2. Hero
**File:** `Hero.jsx`
**Purpose:** Main hero section with title, subtitle, buttons, and stats.

**Props:**
- `badge` (object): Badge configuration with icon, text, and colors
- `title` (string): Main heading text
- `subtitle` (string): Subtitle text
- `primaryButton` (object): Primary CTA button configuration
- `secondaryButton` (object): Secondary CTA button configuration
- `stats` (array): Array of statistics to display
- `className` (string): Additional CSS classes
- `titleColor` (string): Gradient colors for title
- `primaryButtonColor` (string): Primary button background color
- `secondaryButtonColor` (string): Secondary button border/text color
- `statsIconColor` (string): Color for stat icons

**Example:**
```jsx
<Hero 
  title="Website Development"
  subtitle="We craft digital experiences that don't just look stunning—they perform flawlessly and drive real results."
  primaryButton={{
    text: "Start Your Project",
    onClick: () => {},
  }}
  secondaryButton={{
    text: "View Portfolio",
    onClick: () => {},
  }}
  stats={[
    { value: "500+", label: "Projects", icon: BarChart3 },
    { value: "98%", label: "Satisfaction", icon: Smile },
  ]}
/>
```

### 3. WhyUs
**File:** `WhyUs.jsx`
**Purpose:** Section highlighting key features and benefits.

**Props:**
- `title` (string): Section title
- `subtitle` (string): Section subtitle
- `features` (array): Array of feature objects with icon, title, description
- `stats` (array): Array of statistics
- `ctaButton` (object): Call-to-action button configuration
- `className` (string): Additional CSS classes
- `primaryColor` (string): Primary brand color
- `ringColor` (string): Ring color for icons
- `titleColor` (string): Gradient colors for title

**Example:**
```jsx
<WhyUs 
  title="Why work with us?"
  subtitle="We're not just developers — we're your digital partners"
  features={[
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Sub‑3s loads via smart assets, caching & code‑splitting."
    }
  ]}
/>
```

### 4. ClientList
**File:** `ClientList.jsx`
**Purpose:** Display client logos with optional country tags.

**Props:**
- `badge` (object): Badge configuration
- `title` (string): Section title
- `subtitle` (string): Section subtitle
- `clients` (array): Array of client objects with name, countries, image
- `ctaButton` (object): CTA button configuration
- `backgroundImage` (string): Background image URL
- `className` (string): Additional CSS classes
- `titleColor` (string): Gradient colors for title
- `primaryColor` (string): Primary brand color

**Example:**
```jsx
<ClientList 
  title="Client List"
  subtitle="Loved By 3000+ Customers All Over The World"
  clients={[
    { name: 'Client 1', countries: ['UK', 'SGP', 'IND'], image: clientImage1 },
    { name: 'Client 2', countries: ['Canada'], image: clientImage2 }
  ]}
/>
```

### 5. VideoFAQ
**File:** `VideoFAQ.jsx`
**Purpose:** Video section with FAQ-style information overlay.

**Props:**
- `badge` (object): Badge configuration
- `title` (string): Section title
- `subtitle` (string): Section subtitle
- `videoId` (string): YouTube video ID
- `videoTitle` (string): Video title for accessibility
- `videoInfo` (object): Video information overlay
- `features` (array): Array of feature highlights
- `watchButton` (object): Watch button configuration
- `className` (string): Additional CSS classes
- `primaryColor` (string): Primary brand color
- `ringColor` (string): Ring color for icons

**Example:**
```jsx
<VideoFAQ 
  title="Everything Explained"
  subtitle="Watch our comprehensive guide covering common concerns"
  videoId="M7lc1UVf-VE"
  videoTitle="Comprehensive FAQ - Website Development Process"
  features={[
    {
      icon: Clock,
      title: "Project Timelines",
      description: "Detailed breakdown of development phases"
    }
  ]}
/>
```

### 6. Technologies
**File:** `Technologies.jsx`
**Purpose:** Display technology stack with brand colors and hover effects.

**Props:**
- `title` (string): Section title
- `subtitle` (string): Section subtitle
- `technologies` (array): Array of technology names
- `techBrandColors` (object): Color mapping for each technology
- `className` (string): Additional CSS classes
- `backgroundColor` (string): Section background color
- `defaultColor` (string): Default color for technologies without brand colors

**Example:**
```jsx
<Technologies 
  title="Tools we love"
  subtitle="Modern tech stack for modern problems"
  technologies={["PHP", "MySQL", "PostgreSQL", "MongoDB", "AWS"]}
  techBrandColors={{
    PHP: '#777BB4',
    MySQL: '#4479A1',
    PostgreSQL: '#336791'
  }}
/>
```

### 7. MaintenanceMigration
**File:** `MaintenanceMigration.jsx`
**Purpose:** Two-column section for maintenance and migration services.

**Props:**
- `badge` (object): Badge configuration
- `title` (string): Section title
- `subtitle` (string): Section subtitle
- `maintenance` (object): Maintenance service configuration
- `migration` (object): Migration service configuration
- `ctaButton` (object): CTA button configuration
- `className` (string): Additional CSS classes
- `primaryColor` (string): Primary brand color
- `ringColor` (string): Ring color for icons

**Example:**
```jsx
<MaintenanceMigration 
  title="Website Maintenance & Migration"
  subtitle="Keep your site secure, fast, and up-to-date"
  maintenance={{
    icon: Wrench,
    title: "Ongoing Maintenance",
    description: "Proactive updates and monitoring",
    features: [
      { icon: CheckCircle, text: "Core, plugin & dependency updates" }
    ]
  }}
/>
```

### 8. Testimonials
**File:** `Testimonials.jsx`
**Purpose:** Video testimonials with infinite scroll marquee.

**Props:**
- `title` (string): Section title
- `subtitle` (string): Section subtitle
- `testimonials` (array): Array of testimonial objects with video URLs
- `defaultReviews` (array): Fallback review texts
- `videoMeta` (object): Video metadata for titles
- `className` (string): Additional CSS classes
- `backgroundColor` (string): Section background color
- `minTestimonials` (number): Minimum number of testimonials to display

**Example:**
```jsx
<Testimonials 
  title="Client Love"
  subtitle="Success stories from amazing partnerships"
  testimonials={[
    { text: "", author: "", company: "", video: "https://www.youtube.com/embed/VIDEO_ID" }
  ]}
  videoMeta={videoMeta}
/>
```

### 9. FAQ
**File:** `FAQ.jsx`
**Purpose:** Accordion-style FAQ section.

**Props:**
- `title` (string): Section title
- `faqs` (array): Array of FAQ objects with question and answer
- `className` (string): Additional CSS classes
- `primaryColor` (string): Primary brand color
- `backgroundColor` (string): Background color for active items

**Example:**
```jsx
<FAQ 
  title="Website Design & Development FAQs"
  faqs={[
    {
      question: "What Is The Cost Of Web Design Services?",
      answer: "Our website design packages cater to both small and large businesses..."
    }
  ]}
/>
```

### 10. CTA
**File:** `CTA.jsx`
**Purpose:** Call-to-action section with gradient background and dual buttons.

**Props:**
- `badge` (object): Badge configuration
- `title` (string): Main title
- `titleHighlight` (string): Highlighted part of title
- `subtitle` (string): Section subtitle
- `primaryButton` (object): Primary CTA button configuration
- `secondaryButton` (object): Secondary CTA button configuration
- `className` (string): Additional CSS classes
- `backgroundGradient` (string): Background gradient classes
- `titleGradient` (string): Title gradient classes
- `patternOpacity` (string): Pattern overlay opacity

**Example:**
```jsx
<CTA 
  title="Let's Build Something"
  titleHighlight="Extraordinary"
  subtitle="Transform your digital presence with a website that delivers measurable business results."
  primaryButton={{
    text: "Get A Project Quote",
    onClick: () => {},
  }}
  secondaryButton={{
    text: "Book A 15‑min Call",
    onClick: () => {},
  }}
/>
```

## Usage Guidelines

### Importing Components
```jsx
import {
  Breadcrumbs,
  Hero,
  WhyUs,
  ClientList,
  VideoFAQ,
  Technologies,
  MaintenanceMigration,
  Testimonials,
  FAQ,
  CTA
} from "../Sections";
```

### Responsive Design
All components are fully responsive and include:
- Mobile-first design approach
- Breakpoint-specific styling
- Touch-friendly interactions
- Optimized typography scaling
- Flexible grid layouts

### Styling
- Components use Tailwind CSS classes
- Custom CSS is included for complex animations and interactions
- All components maintain the original design system
- Color schemes are customizable via props

### Performance
- Lazy loading for YouTube embeds
- Optimized image handling
- Efficient state management
- Minimal re-renders

### Accessibility
- ARIA labels and roles
- Keyboard navigation support
- Screen reader compatibility
- Focus management
- Semantic HTML structure

## Customization

Each component accepts extensive props for customization:
- Colors and themes
- Content and text
- Icons and images
- Layout and spacing
- Interactive behaviors

## Future Extensions

These components are designed to be easily extended for:
- Additional page types
- New content variations
- Enhanced interactions
- Additional responsive breakpoints
- New animation effects

## Maintenance

When updating components:
1. Maintain backward compatibility
2. Update prop documentation
3. Test across all breakpoints
4. Verify accessibility compliance
5. Update this documentation
