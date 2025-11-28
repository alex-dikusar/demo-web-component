# Web Component Free2ex

A React component built with Vite that compiles to a web component for integration into other applications. This project demonstrates how to create a reusable, framework-agnostic web component using modern React, TypeScript, and Tailwind CSS.

## 🚀 Tech Stack

- **React 19.2** - UI library
- **Vite 7.1** - Build tool and dev server
- **TypeScript 5.9** - Type safety
- **Tailwind CSS v4.1** - Utility-first CSS framework
- **@r2wc/react-to-web-component** - React to Web Component compiler
- **shadcn/ui** - High-quality component library
- **Radix UI** - Unstyled, accessible component primitives
- **class-variance-authority** - Component variant management
- **tailwindcss-animate** - Animation utilities

## 📦 Installation

```bash
npm install
```

## 🛠️ Development

Start the local development server:

```bash
npm run dev
```

This will start the Vite dev server at `http://localhost:5173` and serve the React app for development.

## 🏗️ Building

Build the web component:

```bash
npm run build
```

This creates:
- `dist/demo-web-component.js` - ES module
- `dist/demo-web-component.umd.cjs` - UMD module (for broader compatibility)
- `dist/demo-web-component.css` - Compiled CSS with Tailwind styles

## 🌐 Using the Web Component

### In HTML

```html
<!DOCTYPE html>
<html>
<head>
    <title>My App</title>
    <!-- Load the web component CSS -->
    <link rel="stylesheet" href="./dist/demo-web-component.css">
</head>
<body>
    <demo-web-component></demo-web-component>
    
    <!-- Load the web component -->
    <script type="module" src="./dist/demo-web-component.js"></script>
</body>
</html>
```

### In React

```jsx
import React from 'react';

function App() {
  return (
    <div>
      <demo-web-component></demo-web-component>
    </div>
  );
}
```

## 🎨 Features

- **Interactive Counter** - Click to increment with smooth animations and reset functionality
- **Enhanced UI** - Modern gradient buttons with hover effects and glow animations
- **Configuration System** - Environment-based configuration with build-time and runtime options
- **Responsive Design** - Works on all screen sizes
- **Modern Styling** - Built with Tailwind CSS v4 and shadcn/ui components
- **Dark Mode Support** - CSS variables for theme switching (ready for implementation)
- **Self-contained** - All dependencies bundled in the build
- **Framework Agnostic** - Works in any web environment (vanilla HTML, React, Vue, Angular, etc.)
- **TypeScript Support** - Full type safety with path aliases (@/*) for clean imports
- **Accessible Components** - Built on Radix UI primitives for accessibility

## 📁 Project Structure

```
src/
├── components/
│   └── ui/
│       └── button.tsx          # shadcn/ui Button component with variants
├── lib/
│   └── utils.ts                # Utility functions (cn helper for class merging)
├── App.tsx                     # Main React component with counter logic
├── main.tsx                    # React entry point (for dev server)
├── web-component.ts            # Web component wrapper and registration
├── config.ts                   # Environment configuration
├── env-examples.ts             # Examples of different config approaches
├── vite-env.d.ts              # Vite type declarations
└── index.css                   # Tailwind CSS v4 styles with custom animations
```

## 🔧 Configuration

### Environment Variables

The component supports the following environment variables (prefixed with `VITE_`):

- `VITE_APP_TITLE` - Application title (default: "Free2ex Component")
- `VITE_API_URL` - API endpoint URL (default: "https://api.example.com")
- `VITE_DEBUG_MODE` - Enable debug mode (default: false)
- `VITE_COMPONENT_VERSION` - Component version (default: "1.0.0")

Create a `.env` file in the root directory:

```env
VITE_APP_TITLE=My Custom Title
VITE_API_URL=https://api.myapp.com
VITE_DEBUG_MODE=true
VITE_COMPONENT_VERSION=1.0.0
```

### Build Configuration

- **Vite Config** - Configured for library build with:
  - Tailwind CSS v4 plugin
  - TypeScript support via Rollup plugin
  - React plugin for JSX transformation
  - ES and UMD output formats
  
- **Tailwind Config** - Using Tailwind CSS v4 with:
  - Custom color system via CSS variables
  - Dark mode support (class-based)
  - Custom animations via tailwindcss-animate
  - shadcn/ui compatible theme tokens

- **TypeScript** - Strict mode enabled with:
  - Path aliases (@/*) for clean imports
  - Separate configs for app and build tools

## 🎯 Component Details

### Main Component (`App.tsx`)

The main component features:
- Stateful counter with increment functionality
- Reset button
- Configuration display showing version, API URL, debug mode, and build time
- Gradient background with card-based layout
- Responsive design

### Button Component

The shadcn/ui Button component includes:
- Multiple variants: default, destructive, outline, secondary, ghost, link
- Size options: default, sm, lg, icon
- Custom gradient styling with glow effects
- Accessibility features via Radix UI

## 🚀 Deployment

The built web component can be deployed to any static hosting service:

1. Run `npm run build`
2. Upload the `dist/` folder contents to your hosting service
3. Include both the CSS and JS files in your HTML pages

### Preview Build

Preview the production build locally:

```bash
npm run preview
```

## 📝 License

ISC
