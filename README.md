# Eyewear Shop

Modern, high-performance eyewear and optician website built with Next.js 15.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS + shadcn/ui
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Data Fetching**: TanStack Query (React Query)
- **Image Optimization**: Next/Image

## Project Structure

```
├── app/                    # Next.js app router pages
├── components/            # Shared UI components
│   ├── layout/           # Layout components (Navbar, Footer)
│   ├── providers/        # Context providers
│   └── ui/               # shadcn/ui components (to be added)
├── lib/                  # Utility functions and configs
├── styles/               # Global styles and Tailwind setup
└── public/               # Static assets
```

## Getting Started

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## Features

- ✅ Next.js 15 with App Router
- ✅ TypeScript configured
- ✅ TailwindCSS with custom color palette (light, neutral tones)
- ✅ shadcn/ui ready to use
- ✅ Framer Motion for animations
- ✅ React Query (TanStack Query) global provider
- ✅ Absolute imports (`@/components`, `@/lib`, etc.)
- ✅ SEO metadata configured
- ✅ ESLint + Prettier for code quality
- ✅ Vercel deployment ready

## Configuration

### Absolute Imports

Configured in `tsconfig.json`:
- `@/components` → `./components`
- `@/lib` → `./lib`
- `@/styles` → `./styles`
- `@/app` → `./app`

### shadcn/ui

To add components:

```bash
npx shadcn@latest add button
npx shadcn@latest add card
# etc.
```

## Deployment

This project is optimized for deployment on Vercel:

1. Push your code to GitHub
2. Import project in Vercel
3. Deploy with zero configuration

## Next Steps

The base architecture is ready. You can now:

1. Add shadcn/ui components as needed
2. Build out the Navbar and Footer
3. Create product pages and sections
4. Add authentication if needed
5. Set up your data fetching logic with React Query

## License

Private project.

