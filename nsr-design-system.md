# NSR IT International — Design System Migration Guide
### Laravel → Next.js + Tailwind CSS

---

## 🎨 1. Design Tokens (Extracted)

### Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `brand-blue` | `#0000FF` | Primary CTAs, headings, nav active states |
| `brand-sky` | `#1CBCE8` | Secondary CTAs, hover states, icons, borders |
| `brand-cyan` | `#00FFFF` | Accents, glows, gradient ends, animated dots |
| `slate-950` | `#020617` | Footer background |
| `slate-900` | `#0f172a` | Contact panel, dark backgrounds |
| `slate-800` | `#1e293b` | Body text |
| `slate-600` | `#475569` | Paragraph / body copy |
| `slate-500` | `#64748b` | Labels, captions, meta |
| `slate-400` | `#94a3b8` | Muted text (footer) |
| `slate-300` | `#cbd5e1` | Borders (light) |
| `slate-200` | `#e2e8f0` | Card borders |
| `slate-100` | `#f1f5f9` | Dividers |
| `slate-50` | `#f8fafc` | Alt section backgrounds |
| `white` | `#FFFFFF` | Main body background, card backgrounds |

### Typography

| Property | Value |
|----------|-------|
| Primary Font | `Cairo` (Google Fonts) — weights 200–900 |
| Fallback Font | `Instrument Sans`, `ui-sans-serif`, `system-ui`, `sans-serif` |
| Font Feature | `antialiased` |
| Direction | RTL (`dir="rtl"`, `lang="ar"`) |

### Spacing & Layout

| Property | Value |
|----------|-------|
| Container horizontal padding | `px-6` (1.5rem) |
| Section vertical padding | `py-24` (6rem) large, `py-16` (4rem) medium |
| Navbar height | `h-20` (80px) |
| Body top padding | `pt-20` (offset for fixed nav) |
| Card padding | `p-6 sm:p-8` (1.5rem → 2rem) |
| Gap system | 4, 6, 8, 12 (Tailwind scale) |

### Border Radii

| Element | Class | Value |
|---------|-------|-------|
| Cards (primary) | `rounded-2xl` | 1rem |
| Cards (secondary) | `rounded-3xl` | 1.5rem |
| Buttons (pill) | `rounded-full` | 9999px |
| Buttons (block) | `rounded-xl` | 0.75rem |
| Icon containers | `rounded-2xl` | 1rem |
| Inputs | `rounded-xl` | 0.75rem |
| Badges | `rounded-full` | 9999px |

### Gradients

| Name | Value |
|------|-------|
| `gradient-text` | `linear-gradient(135deg, #0000FF 0%, #1CBCE8 50%, #00FFFF 100%)` |
| Section divider | `linear-gradient(to right, brand-blue, brand-cyan)` |
| Stats background | `linear-gradient(to bottom, white, slate-50)` |

### Shadows

| Class | Usage |
|-------|-------|
| `shadow-lg` | Primary CTA buttons |
| `shadow-xl` | Dark contact panel |
| `shadow-sm` | Cards, form container |
| `hover:shadow-2xl` | Project cards on hover |
| `hover:shadow-brand-blue/30` | Blue button glow on hover |
| `hover:shadow-brand-sky/30` | Sky button glow on hover |

---

## ⚙️ 2. Generated Configuration Files

### `tailwind.config.ts`

```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue:  '#0000FF',
          sky:   '#1CBCE8',
          cyan:  '#00FFFF',
        },
      },
      fontFamily: {
        sans:  ['Cairo', 'Instrument Sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        cairo: ['Cairo', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #0000FF 0%, #1CBCE8 50%, #00FFFF 100%)',
        'gradient-divider': 'linear-gradient(to right, #0000FF, #00FFFF)',
      },
      boxShadow: {
        'brand-blue': '0 0 25px rgba(0, 0, 255, 0.3)',
        'brand-sky':  '0 0 25px rgba(28, 188, 232, 0.3)',
        'brand-cyan': '0 0 25px rgba(0, 255, 255, 0.3)',
        'card-hover': '0 20px 40px -15px rgba(28, 188, 232, 0.15)',
      },
      keyframes: {
        'marquee-left': {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-right': {
          '0%':   { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'reveal-up': {
          '0%':   { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)',    opacity: '1' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%':      { transform: 'translateY(-8px) rotate(2deg)' },
        },
      },
      animation: {
        'marquee-left':  'marquee-left 40s linear infinite',
        'marquee-right': 'marquee-right 40s linear infinite',
        'reveal-up':     'reveal-up 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'float':         'float 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

export default config
```

---

### `src/app/globals.css`

```css
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@200;300;400;500;600;700;800;900&display=swap');
@tailwind base;
@tailwind components;
@tailwind utilities;

/* ============================================
   LAYER: BASE — Global resets & root styles
   ============================================ */
@layer base {
  html {
    scroll-behavior: smooth;
  }

  body {
    @apply bg-white text-slate-800 font-sans antialiased overflow-x-hidden;
    /* RTL support — add dir="rtl" on <html> for Arabic pages */
  }

  /* Custom scrollbar */
  ::-webkit-scrollbar       { width: 8px; }
  ::-webkit-scrollbar-track { background: #FFFFFF; }
  ::-webkit-scrollbar-thumb {
    background: #1CBCE8;
    border-radius: 4px;
  }
  ::-webkit-scrollbar-thumb:hover { background: #0000FF; }
}

/* ============================================
   LAYER: COMPONENTS — Reusable UI classes
   ============================================ */
@layer components {

  /* --- Glassmorphism Navbar --- */
  .glass-nav {
    background: rgba(255, 255, 255, 0.75);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-bottom: 1px solid rgba(28, 188, 232, 0.1);
  }

  /* --- Glassmorphism Cards --- */
  .glass-card {
    background: rgba(255, 255, 255, 0.8);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(28, 188, 232, 0.15);
  }

  .glass-card-dark {
    background: rgba(15, 23, 42, 0.9);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(0, 255, 255, 0.1);
  }

  /* --- Gradient Text --- */
  .gradient-text {
    background: linear-gradient(135deg, #0000FF 0%, #1CBCE8 50%, #00FFFF 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  /* --- Gradient Border Button skeleton --- */
  .gradient-border-btn {
    position: relative;
    background: transparent;
    @apply transition-all duration-300;
  }

  /* --- Glow on hover --- */
  .glow-hover:hover {
    box-shadow: 0 0 25px rgba(0, 255, 255, 0.3);
  }

  /* --- Interactive card with mouse-tracking glow --- */
  .interactive-card {
    position: relative;
    overflow: hidden;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  }
  .interactive-card::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(
      300px circle at var(--mouse-x, 0) var(--mouse-y, 0),
      rgba(0, 255, 255, 0.12),
      transparent 50%
    );
    z-index: 1;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  .interactive-card:hover::before  { opacity: 1; }
  .interactive-card:hover {
    transform: translateY(-6px);
    border-color: rgba(28, 188, 232, 0.4);
    box-shadow: 0 20px 40px -15px rgba(28, 188, 232, 0.15);
  }

  /* --- Dotted grid background --- */
  .grid-bg {
    background-image:
      radial-gradient(rgba(28, 188, 232, 0.1) 1.5px, transparent 1.5px),
      radial-gradient(rgba(0, 0, 255, 0.05) 1.5px, transparent 1.5px);
    background-size: 40px 40px;
    background-position: 0 0, 20px 20px;
  }

  /* --- Marquee ribbon --- */
  .marquee-container {
    display: flex;
    overflow: hidden;
    user-select: none;
    mask-image: linear-gradient(to right, transparent, white 15%, white 85%, transparent);
    -webkit-mask-image: linear-gradient(to right, transparent, white 15%, white 85%, transparent);
  }
  .marquee-content {
    display: flex;
    flex-shrink: 0;
    gap: 3rem;
    min-width: 100%;
    justify-content: space-around;
  }
  .marquee-container:hover .marquee-content {
    animation-play-state: paused;
  }

  /* --- Scroll reveal --- */
  .scroll-reveal {
    opacity: 0;
    transform: translateY(50px) scale(0.95);
    transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1),
                transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .scroll-reveal.visible {
    opacity: 1;
    transform: translateY(0) scale(1);
  }

  /* --- 3D Partner card --- */
  .partner-card-3d {
    transform-style: preserve-3d;
    perspective: 1000px;
    transition: border-color 0.4s ease, box-shadow 0.4s ease, transform 0.1s ease;
  }
  .partner-card-3d::after {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(
      400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
      rgba(28, 188, 232, 0.08),
      transparent 60%
    );
    z-index: 0;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.5s ease;
  }
  .partner-card-3d:hover::after { opacity: 1; }

  /* --- Text mask (reveal animation wrapper) --- */
  .text-mask {
    display: inline-block;
    overflow: hidden;
    vertical-align: bottom;
  }
  .reveal-up {
    transform: translateY(100%);
    opacity: 0;
    animation: revealUp 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }
  @keyframes revealUp {
    0%   { transform: translateY(100%); opacity: 0; }
    100% { transform: translateY(0);    opacity: 1; }
  }

  /* --- Float animation (partner logos) --- */
  .float-logo { animation: custom-float 4s ease-in-out infinite; }
  @keyframes custom-float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50%      { transform: translateY(-8px) rotate(2deg); }
  }

  /* --- Nav link with animated underline --- */
  .nav-link {
    @apply text-slate-600 hover:text-brand-sky active:text-brand-blue
           transition-colors duration-300 relative py-2;
  }
  .nav-link::after {
    content: '';
    @apply absolute bottom-0 right-0 w-0 h-0.5 bg-brand-cyan
           transition-all duration-300;
  }
  .nav-link:hover::after { @apply w-full; }
  .nav-link-active {
    @apply text-brand-sky font-bold;
  }
  .nav-link-active::after { @apply w-full; }

  /* --- Section heading group --- */
  .section-header {
    @apply text-center max-w-3xl mx-auto mb-16 space-y-4;
  }
  .section-label {
    @apply text-brand-blue font-bold tracking-widest uppercase text-sm;
  }
  .section-title {
    @apply text-3xl md:text-4xl font-extrabold text-slate-900;
  }
  .section-divider {
    @apply w-20 h-1.5 bg-gradient-to-r from-brand-blue to-brand-cyan mx-auto rounded-full;
  }
}
```

---

## 🧩 3. Core Component Styling (Next.js / TSX)

### Button Components

```tsx
// src/components/ui/Button.tsx
import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'sky'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
}

const variantClasses = {
  primary:  'bg-brand-blue hover:bg-brand-blue/90 text-white shadow-lg hover:shadow-brand-blue/30',
  sky:      'bg-brand-sky  hover:bg-brand-sky/90  text-white shadow-lg hover:shadow-brand-sky/30',
  outline:  'border-2 border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white',
  secondary:'border border-slate-300 hover:border-brand-sky hover:text-brand-sky text-slate-600',
  ghost:    'bg-transparent text-brand-blue hover:text-brand-sky',
}

const sizeClasses = {
  sm:  'px-4 py-2 text-xs rounded-lg',
  md:  'px-6 py-2.5 text-sm rounded-full',
  lg:  'px-8 py-4 text-base rounded-full',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className, children, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center font-bold transition-all duration-300',
        'hover:scale-[1.02] active:scale-95',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
)
Button.displayName = 'Button'
```

### Card Component

```tsx
// src/components/ui/Card.tsx
import { cn } from '@/lib/utils'

interface CardProps {
  variant?: 'glass' | 'solid' | 'dark'
  interactive?: boolean
  className?: string
  children: React.ReactNode
}

const variantClasses = {
  glass:  'glass-card',
  solid:  'bg-white border border-slate-200 shadow-sm',
  dark:   'glass-card-dark',
}

export function Card({ variant = 'glass', interactive = false, className, children }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl p-6 sm:p-8',
        variantClasses[variant],
        interactive && 'interactive-card',
        className
      )}
    >
      {children}
    </div>
  )
}

// Icon container inside cards
export function CardIcon({ children, color = 'blue' }: { children: React.ReactNode; color?: 'blue' | 'sky' | 'cyan' }) {
  const colorClasses = {
    blue: 'bg-brand-blue/10 text-brand-blue',
    sky:  'bg-brand-sky/10  text-brand-sky',
    cyan: 'bg-brand-cyan/10 text-brand-sky',
  }
  return (
    <div className={cn('w-14 h-14 rounded-2xl flex items-center justify-center mb-6', colorClasses[color])}>
      {children}
    </div>
  )
}
```

### Input Component

```tsx
// src/components/ui/Input.tsx
import { cn } from '@/lib/utils'

// Light variant (main contact form — white background)
export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        'px-4 py-3 bg-white border border-slate-300 rounded-xl outline-none',
        'focus:border-brand-sky focus:ring-1 focus:ring-brand-sky',
        'transition-all text-sm text-slate-800 w-full',
        className
      )}
      {...props}
    />
  )
}

// Dark variant (footer feedback form — dark background)
export function InputDark({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        'px-4 py-3 bg-slate-900/60 border border-slate-800 rounded-xl',
        'text-sm text-white placeholder-slate-500 outline-none',
        'focus:border-brand-sky focus:ring-1 focus:ring-brand-sky/20',
        'transition-all w-full',
        className
      )}
      {...props}
    />
  )
}

export function Textarea({ className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        'px-4 py-3 bg-white border border-slate-300 rounded-xl outline-none',
        'focus:border-brand-sky focus:ring-1 focus:ring-brand-sky',
        'transition-all text-sm text-slate-800 resize-none w-full',
        className
      )}
      {...props}
    />
  )
}

export function Select({ className, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        'px-4 py-3 bg-white border border-slate-300 rounded-xl outline-none',
        'focus:border-brand-sky focus:ring-1 focus:ring-brand-sky',
        'transition-all text-sm text-slate-800 w-full',
        className
      )}
      {...props}
    />
  )
}
```

### Navigation Component

```tsx
// src/components/layout/Navbar.tsx
'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/Button'

const navLinks = [
  { href: '/#services', label: 'الخدمات' },
  { href: '/#projects', label: 'المشاريع' },
  { href: '/#about',    label: 'من نحن' },
  { href: '/#jobs',     label: 'الوظائف' },
  { href: '/#contact',  label: 'اتصل بنا' },
  { href: '/partners',  label: 'الشركاء' },
]

export function Navbar({ activePage = 'home' }: { activePage?: string }) {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 glass-nav transition-all duration-300 ${
        scrolled ? 'shadow-md border-b border-brand-sky/20' : ''
      }`}
    >
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group flex items-center">
          <Image
            src="/img/nsr-logo.png"
            alt="NSR Global Information Technology"
            width={140} height={56}
            className="h-12 md:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8 font-medium">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={link.href === `/${activePage}` || (activePage === 'partners' && link.href === '/partners')
                ? 'nav-link nav-link-active'
                : 'nav-link'
              }
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA + Hamburger */}
        <div className="flex items-center gap-4">
          <Button variant="primary" size="md" className="hidden sm:inline-flex glow-hover">
            ابدأ مشروعك
          </Button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 text-slate-700 hover:text-brand-blue transition-colors"
            aria-label="Toggle Menu"
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden w-full bg-white/95 border-b border-brand-sky/20 backdrop-blur-lg px-6 py-6">
          <div className="flex flex-col gap-4 font-medium text-lg">
            {navLinks.map(link => (
              <Link key={link.href} href={link.href}
                className="text-slate-700 hover:text-brand-sky py-2 border-b border-slate-100 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button variant="primary" size="lg" className="w-full mt-2 rounded-xl">
              ابدأ مشروعك
            </Button>
          </div>
        </div>
      )}
    </nav>
  )
}
```

### Section Header Component

```tsx
// src/components/ui/SectionHeader.tsx
interface SectionHeaderProps {
  label: string
  title: string
  description?: string
}

export function SectionHeader({ label, title, description }: SectionHeaderProps) {
  return (
    <div className="section-header">
      <span className="section-label">{label}</span>
      <h2 className="section-title">{title}</h2>
      <div className="section-divider" />
      {description && <p className="text-slate-500 text-sm">{description}</p>}
    </div>
  )
}
```

### Interactive Card Mouse Tracker Hook

```tsx
// src/hooks/useInteractiveCard.ts
import { useCallback } from 'react'

export function useInteractiveCard() {
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`)
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`)
  }, [])

  return { handleMouseMove }
}
```

---

## 📁 4. Complete File Structure for New Project

```
src/
├── app/
│   ├── layout.tsx          ← Root layout with RTL, font, meta
│   ├── globals.css         ← ✅ Paste the generated globals.css here
│   └── page.tsx            ← Home page
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      ← ✅ Generated above
│   │   └── Footer.tsx
│   └── ui/
│       ├── Button.tsx      ← ✅ Generated above
│       ├── Card.tsx        ← ✅ Generated above
│       ├── Input.tsx       ← ✅ Generated above
│       └── SectionHeader.tsx ← ✅ Generated above
├── hooks/
│   └── useInteractiveCard.ts ← ✅ Generated above
└── lib/
    └── utils.ts            ← cn() helper (see below)
tailwind.config.ts          ← ✅ Generated above
```

### `src/lib/utils.ts`

```typescript
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

### `src/app/layout.tsx` (Root Layout)

```tsx
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'شركة نسر العالمية لتقنية المعلومات | حلول التكنولوجيا ونظم المعلومات',
  description: 'شريكك التقني الاستراتيجي لبناء البرمجيات المتكاملة، البنية التحتية وحلول الأمن السيبراني.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@200;300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-slate-800 font-sans antialiased overflow-x-hidden pt-20">
        {children}
      </body>
    </html>
  )
}
```

---

## 🚀 5. Migration Guide — Step by Step

### Prerequisites
```bash
# Install required dependencies
npm install clsx tailwind-merge
npm install -D @types/node
```

### Step 1 — Create Next.js Project
```bash
npx create-next-app@latest my-nsr-nextjs \
  --typescript --tailwind --eslint --app --src-dir \
  --import-alias "@/*" --no-turbopack
cd my-nsr-nextjs
```

### Step 2 — Replace `tailwind.config.ts`
Copy the generated `tailwind.config.ts` and **replace** the default one at the project root.

> **Key additions:** `brand.blue`, `brand.sky`, `brand.cyan` colors · Cairo font family · Custom keyframes & animations · Custom box shadows

### Step 3 — Replace `src/app/globals.css`
Paste the generated `globals.css`. This file:
- Imports the Cairo font from Google Fonts
- Uses `@tailwind base/components/utilities`
- Defines all global CSS custom classes (`.glass-card`, `.gradient-text`, `.interactive-card`, etc.)

### Step 4 — Create `src/lib/utils.ts`
Create the `cn()` helper. Install deps:
```bash
npm install clsx tailwind-merge
```

### Step 5 — Copy Components
Create the directory structure and copy:
- `src/components/ui/Button.tsx`
- `src/components/ui/Card.tsx`
- `src/components/ui/Input.tsx`
- `src/components/ui/SectionHeader.tsx`
- `src/components/layout/Navbar.tsx`
- `src/hooks/useInteractiveCard.ts`

### Step 6 — Update `src/app/layout.tsx`
Replace the generated layout with the one above to configure:
- `lang="ar" dir="rtl"` on `<html>`
- Cairo Google Font `<link>` tags in `<head>`
- Body classes matching the original

### Step 7 — Copy Public Assets
Copy the `public/img/` folder (especially `nsr-logo.png`) to your Next.js `public/img/` directory.

### Step 8 — Verify Color System
Test these Tailwind classes work in your components:
- `bg-brand-blue` / `text-brand-blue`
- `bg-brand-sky`  / `text-brand-sky`
- `bg-brand-cyan` / `text-brand-cyan`
- `glass-card`, `glass-nav`, `gradient-text`, `interactive-card`

### Step 9 — Add Mouse-Tracking Interaction
For any component using `interactive-card` or `partner-card-3d`, attach the hook:
```tsx
import { useInteractiveCard } from '@/hooks/useInteractiveCard'

function MyCard() {
  const { handleMouseMove } = useInteractiveCard()
  return (
    <div className="interactive-card glass-card" onMouseMove={handleMouseMove}>
      ...
    </div>
  )
}
```

### Step 10 — Run & Verify
```bash
npm run dev
```
Open `http://localhost:3000` and compare visually against the Laravel site.

---

## ✅ Design Match Checklist

| Element | Laravel Source | Next.js Target |
|---------|---------------|----------------|
| Font: Cairo | `@import url(...)` in CSS | Google Fonts `<link>` in `layout.tsx` |
| RTL layout | `lang="ar" dir="rtl"` | Same on `<html>` |
| Color: `brand-blue` | `--color-brand-blue: #0000FF` | `theme.extend.colors.brand.blue` |
| Color: `brand-sky` | `--color-brand-sky: #1CBCE8` | `theme.extend.colors.brand.sky` |
| Color: `brand-cyan` | `--color-brand-cyan: #00FFFF` | `theme.extend.colors.brand.cyan` |
| Glassmorphism nav | `.glass-nav` custom CSS | `.glass-nav` in `globals.css` |
| Glass cards | `.glass-card` custom CSS | `.glass-card` in `globals.css` |
| Gradient text | `.gradient-text` custom CSS | `.gradient-text` in `globals.css` |
| Interactive card glow | JS + CSS `::before` | Hook + `globals.css` |
| Marquee animation | Custom `@keyframes` | `globals.css` + `tailwind.config.ts` |
| Scrollbar styling | Inline CSS | `globals.css @layer base` |
| Section divider | `bg-gradient-to-r from-brand-blue to-brand-cyan` | Same Tailwind class |
| Stats section | `bg-gradient-to-b from-white to-slate-50` | Same Tailwind class |
| Footer | `bg-slate-950` | Same Tailwind class |
| Inputs | Custom focus classes | `Input` component variants |
| Buttons | Multiple inline variants | `Button` component with `variant` prop |
