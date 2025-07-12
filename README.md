# 🚀 Professional Portfolio - Muneeb Ahmed

A modern, responsive portfolio website built with Next.js 15, TypeScript, and Tailwind CSS. Features a professional design system, smooth animations, and optimized performance.

## ✨ Features

### 🎨 Design System
- **Unified Theme System**: Consistent colors, typography, and spacing using CSS custom properties
- **Component Library**: Reusable UI components with variants and consistent styling
- **Professional Typography**: Semantic HTML elements with proper font weights and sizing
- **Responsive Design**: Mobile-first approach with Tailwind CSS utilities

### 🎭 Interactive Elements
- **Custom Cursor**: Hardware-accelerated smooth cursor animation
- **Page Transitions**: Smooth slide transitions between pages
- **Hover Effects**: Subtle animations and state changes
- **Accessibility**: Proper ARIA labels and keyboard navigation

### 🏗️ Technical Architecture
- **Next.js 15**: Latest React framework with App Router
- **TypeScript**: Full type safety and developer experience
- **Tailwind CSS**: Utility-first styling with custom design tokens
- **Component Composition**: Modular, reusable components
- **Performance Optimized**: Image optimization, code splitting, and animation performance

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd work-portfolio

# Install dependencies
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

### Development

```bash
# Start the development server
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build for Production

```bash
# Build the application
npm run build
# or
yarn build

# Start the production server
npm start
# or
yarn start
```

## 📁 Project Structure

```
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles and CSS variables
│   ├── layout.tsx         # Root layout component
│   ├── page.tsx          # Home page
│   └── about/            # About page
├── components/           # React components
│   ├── ui/              # Reusable UI components
│   │   ├── Typography.tsx
│   │   ├── Card.tsx
│   │   ├── Section.tsx
│   │   └── ...
│   ├── CustomCursor.tsx
│   ├── Header.tsx
│   ├── Hero.tsx
│   └── ...
├── lib/                 # Utility functions and constants
│   ├── constants.ts     # Application constants
│   ├── theme-constants.ts # Theme-related constants
│   └── utils.ts         # Utility functions
├── data/               # Static data
│   ├── projects.ts
│   ├── testimonials.ts
│   └── works.ts
├── hooks/              # Custom React hooks
│   └── useUtils.ts
├── public/             # Static assets
└── tailwind.config.ts  # Tailwind CSS configuration
```

## 🎨 Design System

### Color Palette
- **Primary**: `#ECE03A` (Signature Yellow)
- **Neutral**: Shades from `#171717` to `#fafafa`
- **Text**: Primary `#dfd3c3`, Secondary `#a3a3a3`

### Typography Scale
- **Headings**: H1 (6xl) to H6 (xl) with proper semantic structure
- **Body Text**: Multiple sizes for different content types
- **Font Weights**: Light to Bold with appropriate usage

### Components
- **Card**: Multiple variants with consistent styling
- **Typography**: Semantic components with design system integration
- **Section**: Layout components with consistent spacing
- **Buttons**: Accessible with proper focus states

## 🔧 Customization

### Theme Configuration
The theme system is built on CSS custom properties and Tailwind CSS. You can customize:

1. **Colors**: Modify CSS variables in `app/globals.css`
2. **Typography**: Update font sizes in `tailwind.config.ts`
3. **Spacing**: Adjust spacing scale in theme constants
4. **Animations**: Customize animation durations and easings

### Adding New Components
Follow the established patterns:

1. Create components in appropriate directories
2. Use the `Typography` component for text
3. Leverage the `Card` component for containers
4. Follow the design system constants

## 📱 Responsive Design

The portfolio is built with a mobile-first approach:

- **Mobile**: Optimized layouts and touch interactions
- **Tablet**: Balanced layouts with appropriate spacing
- **Desktop**: Full-featured layouts with hover states

## ⚡ Performance

- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Automatic route-based code splitting
- **Animation Performance**: Hardware-accelerated animations
- **Bundle Size**: Optimized imports and tree shaking

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes following the established patterns
4. Ensure TypeScript compliance
5. Test responsive design
6. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

**Muneeb Ahmed**
- Portfolio: [Your Portfolio URL]
- LinkedIn: [Your LinkedIn]
- GitHub: [Your GitHub]
- Email: muneeb.aidev@gmail.com

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
