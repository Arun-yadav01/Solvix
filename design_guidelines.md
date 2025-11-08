# Solvix Healthcare Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from trusted healthcare and enterprise brands (Cleveland Clinic, Philips Healthcare, Medtronic) combined with modern SaaS aesthetics for credibility and approachability.

## Core Design Principles
- **Trust & Professionalism**: Clean layouts, ample whitespace, structured information hierarchy
- **Compassion**: Warm, welcoming tone balanced with clinical precision
- **Accessibility**: Clear contrast, readable typography, intuitive navigation

## Typography

**Font Stack**: 
- Primary: Inter or System fonts for clean, professional readability
- Headings: Font weight 700 (bold), sizes ranging from text-3xl to text-6xl
- Body: Font weight 400 (regular), text-base to text-lg
- Line height: leading-relaxed for body text

**Hierarchy**:
- H1 (Hero): text-4xl md:text-6xl, font-bold
- H2 (Section Headers): text-3xl, font-bold
- H3 (Subsections): text-2xl, font-semibold
- Body: text-base md:text-lg

## Layout System

**Spacing Primitives**: Tailwind units of 4, 6, 8, 10, 20
- Section padding: py-20 (desktop), py-12 (mobile)
- Card padding: p-6 md:p-8
- Element spacing: space-y-4, space-y-6, gap-8
- Container max-width: max-w-7xl (navigation), max-w-6xl (content sections), max-w-4xl (centered content)

## Color Palette

**Primary Colors**:
- Navy Blue: #1E40AF (primary brand, headers, CTAs)
- White: #FFFFFF (backgrounds, cards)
- Healthcare Green: #10B981 (accents, trust indicators)
- Light Gray: #F9FAFB (alternating section backgrounds)

**Supporting Colors**:
- Gray-700: #374151 (body text)
- Gray-400: #9CA3AF (footer, subtle text)
- Gray-100: #F3F4F6 (testimonial cards)

## Component Library

### Navigation
- Fixed header: bg-white, shadow, z-50
- Logo: text-2xl, font-bold, navy blue
- Links: hover:text-blue-600 transition
- Mobile: Hidden menu on small screens

### Hero Section
**Large Hero Image**: Yes - Use an authentic healthcare image showing compassionate care
- Image: Professional photo of medical equipment in modern healthcare setting or caregiver assisting patient
- Overlay: Gradient from navy blue (rgba(30, 64, 175, 0.9)) to transparent
- Minimum height: min-h-screen or pt-32 pb-20
- Content: Centered, white text on image overlay
- CTA Button: White background with navy text, blurred backdrop (backdrop-blur-sm bg-white/90)

### Sections

**About Section**:
- White background
- Two-column layout for vision/values (grid md:grid-cols-2)
- List items with bold headings
- Generous spacing between paragraphs (mb-6)

**Services Section**:
- Light gray background (bg-gray-50)
- Grid layout: grid md:grid-cols-2 gap-8
- Service cards: white background, shadow-lg, rounded-lg, p-6
- Icons/Emojis for visual interest in service categories

**Testimonials Section**:
- White background
- Grid: grid md:grid-cols-2 gap-8
- Cards: Light gray background (bg-gray-100), rounded-lg, shadow, p-6
- Italic quotes, bold attribution with navy accent

**Contact Section**:
- Navy blue background with white text
- Centered form: max-w-xl
- Input fields: white background, rounded-lg, p-3
- Submit button: White with navy text, hover:bg-gray-100

### Forms
- Input fields: Full width, p-3, rounded-lg, white background
- Textarea: rows-4 minimum
- Submit button: Prominent, contrasting color
- Required fields marked

### Cards
- White background with shadow-lg
- Rounded corners: rounded-lg
- Padding: p-6 md:p-8
- Hover effect: subtle transform or shadow increase

## Images

**Hero Section**:
- Full-width hero image showing compassionate healthcare environment
- Options: Medical professional with patient, modern medical equipment in use, family care scenario
- Overlay with gradient for text readability
- Minimum resolution: 1920x1080

**About Section** (Optional enhancement):
- Team photo or facility image
- Placed alongside mission text
- Rounded corners, shadow

**Service Icons**:
- Use emoji or simple icon graphics
- Consistent sizing across all service cards

## Animations & Interactions

**Subtle Transitions**:
- Link hovers: transition-colors duration-200
- Button hovers: smooth background changes
- Card hovers: subtle shadow or scale (transform scale-105)
- Scroll animations: Minimal - fade-in on scroll for sections

**Navigation**:
- Smooth scroll: scroll-smooth on html
- Anchor links for all sections

## Responsive Behavior

**Breakpoints**:
- Mobile: Base styles, single column
- Tablet: md: (768px) - Two columns for grids
- Desktop: lg: (1024px) - Full layout

**Key Responsive Changes**:
- Navigation: Hidden menu on mobile
- Hero text: text-4xl mobile → text-6xl desktop
- Grids: Single column mobile → 2 columns tablet/desktop
- Padding: py-12 mobile → py-20 desktop

## Footer
- Dark background (bg-gray-900)
- Light gray text (text-gray-400)
- Copyright and basic info
- Centered, py-6