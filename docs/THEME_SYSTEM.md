# Theme System Documentation

## Overview
This portfolio supports a comprehensive theme system with automatic system preference detection and manual override options.

## Theme Modes
- **System (Default)**: Automatically follows the user's operating system theme preference
- **Light**: Forces light theme regardless of system preference
- **Dark**: Forces dark theme regardless of system preference

## How It Works

### 1. System Theme Detection
The theme provider automatically detects the user's system preference using:
```css
@media (prefers-color-scheme: dark) {
  /* Dark theme variables applied automatically */
}
```

### 2. Manual Override
Users can manually override the system preference using the theme toggle button in the header:
- ☀️ Light mode
- 🌙 Dark mode  
- 🖥️ System mode (follows OS preference)

### 3. Persistence
The user's theme preference is saved in localStorage and persists across sessions.

## Theme Variables

### Light Theme
- Background: Pure white (#FFFFFF)
- Foreground: Very dark grey
- Cards: White with light borders
- Text: Dark colors for good contrast

### Dark Theme  
- Background: Pure black (#000000)
- Foreground: Off-white
- Cards: Very dark grey with dark borders
- Text: Light colors for good contrast

## Implementation Details

### CSS Custom Properties
All theme colors are implemented using CSS custom properties that automatically update based on the theme:

```css
:root {
  --background: 0 0% 100%; /* Light theme */
  --foreground: 0 0% 3.9%;
  /* ... other light theme variables */
}

.dark {
  --background: 0 0% 0%; /* Dark theme */
  --foreground: 0 0% 95%;
  /* ... other dark theme variables */
}
```

### React Context
The theme system is managed through a React context provider that:
- Detects system preferences
- Manages theme state
- Provides theme switching functions
- Handles localStorage persistence

### Component Usage
Components can access theme information using the `useTheme` hook:

```tsx
import { useTheme } from '@/components/providers/ThemeProvider';

const MyComponent = () => {
  const { mode, effectiveTheme, toggleTheme, setTheme } = useTheme();
  
  return (
    <div>
      Current mode: {mode}
      Effective theme: {effectiveTheme}
    </div>
  );
};
```

## Accessibility
- All theme-dependent elements maintain WCAG AA contrast ratios
- Theme toggle includes proper ARIA labels
- Keyboard navigation is preserved across themes
- Focus indicators are visible in both themes

## Performance
- Theme switching is instantaneous with no flash
- CSS custom properties ensure efficient theme updates
- System theme changes are detected automatically
- Minimal JavaScript overhead for theme management
