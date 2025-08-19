# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Blendoku - A color-based puzzle game built with React and Vite. The game features touch and mouse compatibility for cross-platform deployment (web and iOS via Xcode).

## Development Commands

- `npm run dev` - Start development server (usually runs on http://localhost:5173)
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint (if configured)

## Project Structure

```
src/
├── App.jsx                 # Main app with React Router setup
├── App.css                 # App-level styles
├── main.jsx                # Entry point
├── index.css               # Global styles and resets
├── components/
│   ├── Menu/
│   │   ├── Menu.jsx        # Main menu with difficulty selection
│   │   └── Menu.css        # Menu component styles
│   └── Game/
│       ├── Game.jsx        # Game scene (currently placeholder)
│       └── Game.css        # Game component styles
└── utils/
    └── inputHandler.js     # Touch/mouse compatibility utilities
```

## Key Technologies

- **React 18** with Vite for fast development
- **React Router DOM** for navigation between menu and game scenes
- **Framer Motion** for smooth animations and transitions
- **CSS3** with modern features (backdrop-filter, CSS Grid, Flexbox)

## Touch/Mouse Input System

The project uses a unified input handling system in `src/utils/inputHandler.js`:

- `createPointerHandler()` - Creates handlers for touch and mouse events
- `getPointerPosition()` - Gets normalized position coordinates
- `isTouchDevice()` - Detects touch capability

All interactive elements use `onPointerDown`, `onPointerMove`, `onPointerUp` events for universal compatibility.

## CSS Architecture

- **Global styles**: `src/index.css` - Resets, typography, accessibility
- **Component styles**: Each component has its own CSS file
- **Responsive design**: Uses clamp(), viewport units, and media queries
- **Touch optimization**: Minimum 44px touch targets, proper touch-action properties

## Navigation Flow

1. **Menu** (`/`) - Title, difficulty selection, start button
2. **Game** (`/game`) - Game scene with back navigation and difficulty display

Difficulty state is passed via React Router's location.state.

## Mobile/Touch Considerations

- All buttons have minimum 44px touch targets
- `touch-action: none` prevents unwanted touch behaviors
- `-webkit-touch-callout: none` disables iOS touch callouts
- Responsive breakpoints at 768px for mobile optimization

## Future Development

The game scene is currently a placeholder. When implementing the actual Blendoku puzzle:

1. Create grid generation logic based on difficulty
2. Implement color blending mechanics
3. Add game state management
4. Include win/lose conditions and scoring
5. Add sound effects and haptic feedback

## iOS Deployment Notes

For future iOS deployment:
- The React build can be wrapped in a WKWebView in Xcode
- Consider using Capacitor for native iOS features
- Test touch interactions thoroughly on actual iOS devices