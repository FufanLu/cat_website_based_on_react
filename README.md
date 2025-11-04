# React Single Page Application

A modern, accessible Single Page Application built with React and Vite, featuring multiple interactive components and responsive design.

## Features

### Core Functionality
- **Multi-page Navigation**: Seamless SPA navigation without page reloads
- **Custom Form Validation**: Real-time validation with user-friendly error messages
- **Responsive Design**: Optimized for viewport sizes from 360px to 1200px+
- **Fully Accessible**: WCAG AA compliant with keyboard navigation support

### Interactive Components
- Adaptive hamburger menu for mobile devices
- Drop-down navigation menus
- Accordion/Tab interfaces
- Theme switcher (light/dark mode)
- Interactive cards/panels with images
- Modal dialogs with form integration
- Filterable/sortable gallery view
- Complex form interactions

## Technologies Used

- **React 18+**: Component-based UI library
- **Vite**: Fast build tool and dev server
- **Vanilla CSS**: Custom styling without preprocessors
- **ES6+ JavaScript**: Modern JavaScript features

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

Visit: `http://localhost:5173/`

### Production Build
```bash
npm run build
npx serve -s dist
```

## Project Structure
```
src/
├── components/          # React components
│   ├── Navigation.jsx
│   ├── Modal.jsx
│   ├── Card.jsx
│   └── ...
├── pages/              # Page components
│   ├── Home.jsx
│   ├── About.jsx
│   └── ...
├── styles/             # CSS files
│   ├── main.css
│   ├── navigation.css
│   └── ...
├── App.jsx             # Main app component
└── main.jsx            # Entry point
```

## Key Features Explained

### Navigation System
- Multi-page SPA without browser refresh
- Skip link for keyboard accessibility
- Adaptive menu (desktop horizontal, mobile hamburger)
- Focus management for keyboard users

### Form Validation
- Custom validation logic (no HTML5 validation UI)
- Real-time error feedback
- Accessible error messages
- Clear required field indicators

### Responsive Behavior
- Fluid typography using rem units
- Adaptive breakpoints for layout changes
- Touch-friendly interactive elements
- Zoom support up to 200%

### Accessibility Features
- Semantic HTML5 landmarks
- ARIA labels where appropriate
- Keyboard navigation throughout
- Screen reader friendly
- High contrast ratios (WCAG AA)
- Skip link to main content
- Descriptive alt text for images
- Focus indicators on interactive elements

## Color Palette

[Customize with your actual colors]
- Primary: [color]
- Secondary: [color]
- Background: [color]
- Text: [color]
- Accent: [color]

## Component Architecture

### State Management
- Component-level state using React hooks
- Props passed down component tree
- Event handlers for user interactions

### Styling Approach
- Modular CSS files per component/feature
- Semantic class naming (kebab-case/BEM)
- No inline styles or CSS-in-JS
- Organized for maintainability

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Accessibility Compliance

This project meets WCAG 2.1 Level AA standards:
- ✅ Perceivable: Text alternatives, adaptable content
- ✅ Operable: Keyboard accessible, enough time
- ✅ Understandable: Readable, predictable
- ✅ Robust: Compatible with assistive technologies

## Image Credits

All images sourced from:
- Unsplash (https://unsplash.com) - Free license
- Google Material Icons (https://fonts.google.com/icons) - Apache 2.0
- Personal copyright

See `licenses.txt` for detailed attribution.

## Development Best Practices

- MixedCase component names
- camelCase variable/function names
- Semantic kebab-case CSS classes
- Consistent indentation (2 spaces)
- ESLint for code quality
- Component-based architecture
- Separation of concerns

## Performance Considerations

- Vite for fast builds and HMR
- Code splitting ready
- Optimized image formats
- Minimal dependencies
- Production build optimization

## Future Enhancements

[Optional section - add your planned features]
- [ ] Deep linking support
- [ ] Additional theme options
- [ ] Enhanced animations
- [ ] More interactive components

## License

Personal project - All rights reserved