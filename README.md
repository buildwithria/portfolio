# Rhumb-Style Portfolio

A modern, minimal portfolio inspired by [Rhumb Studio](https://www.rhumb.co/).

## Features

- Clean, minimal design with lots of whitespace
- Large typography
- Smooth scrolling
- Responsive layout
- Built with Next.js 15 + Tailwind CSS

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Customization

### Update Content

Edit the following files to customize your portfolio:

- `src/components/Hero.tsx` - Main headline and intro
- `src/components/Services.tsx` - Your services/skills
- `src/components/RecentWork.tsx` - Your projects
- `src/components/Testimonials.tsx` - Client testimonials
- `src/components/Contact.tsx` - Contact information

### Add Project Images

Replace the placeholder divs in `RecentWork.tsx` with actual images:

```tsx
<img 
  src="/images/project1.jpg" 
  alt="Project name"
  className="w-full h-96 object-cover rounded-lg"
/>
```

### Deploy

Deploy easily with Vercel:

```bash
npm i -g vercel
vercel
```

## Design Principles (Rhumb Style)

- Minimal layout
- Large, readable typography
- Generous whitespace
- Subtle animations
- Professional color palette
- Focus on content over decoration
