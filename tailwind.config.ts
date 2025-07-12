import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /* ShadcnUI Color System */
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))'
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))'
        },
        primary: {
          50: '#fffef0',
          100: '#fefcbf', 
          200: '#fef08a',
          300: '#fde047',
          400: '#facc15',
          500: '#eab308',
          600: '#ca8a04',
          700: '#a16207',
          800: '#854d0e',
          900: '#713f12',
          DEFAULT: 'hsl(var(--primary))', /* Yellow #ECE03A */
          foreground: 'hsl(var(--primary-foreground))'
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))', /* Off-white */
          foreground: 'hsl(var(--secondary-foreground))'
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))'
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))'
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))'
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',

        /* Custom Portfolio Theme */
        neutral: {
          50: 'hsl(var(--neutral-50))', /* Dynamic based on theme */
          100: '#f9fafb', /* Light grey */
          200: '#f3f4f6', 
          300: '#e5e7eb',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: 'hsl(var(--neutral-800))', /* Dynamic based on theme */
          900: 'hsl(var(--neutral-900))', /* Dynamic based on theme */
          950: '#111827', /* Very dark */
          DEFAULT: 'hsl(var(--neutral-900))',
        },
        text: {
          primary: 'hsl(var(--text-primary))', /* Dynamic based on theme */
          secondary: 'hsl(var(--text-secondary))', /* Dynamic based on theme */
          accent: 'hsl(var(--primary))', /* Yellow */
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)'
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--primary) / 0.8) 100%)',
      },
      animation: {
        'slide-in': 'slideIn 1s forwards',
        'slide-out': 'slideOut 1s forwards',
      }
    }
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
