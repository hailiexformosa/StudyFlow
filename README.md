# StudyFlow OS

**Your academic life, rebooted.**

StudyFlow OS is a React-based academic productivity application inspired by retro desktop operating systems. It transforms conventional assignment management into an interactive desktop experience through vintage computer interfaces, pastel colours, pixel typography and application-style windows.

## Project Overview

Developed by Hailie Jade Formosa, a Creative Computing student, as a supporting React project for the Advanced Front-End Development professional portfolio.

The project explores how nostalgic interface design can be combined with modern front-end technologies to create a distinctive and functional student productivity application.

## Features

- Animated system startup screen.
- Interactive desktop and application shortcuts.
- Start menu and taskbar with a live clock.
- Reusable application windows.
- Assignment creation, editing and completion tracking.
- Assignment searching and filtering.
- Subject-based folder organisation.
- Interactive academic calendar.
- Academic progress visualisation.
- Recycle Bin with restoration and permanent deletion.
- Persistent assignment data using Local Storage.
- Responsive layouts.
- Reduced-motion accessibility support.

## Technologies

| Technology | Purpose |
|---|---|
| React | Component-based interface development |
| TypeScript | Type safety |
| Vite | Development and production builds |
| CSS | Retro styling and responsive layouts |
| Lucide React | Interface icons |
| Fontsource | Locally hosted typography |
| Local Storage | Persistent assignment data |
| Session Storage | Startup animation session tracking |
| ESLint | Code quality |
| Git and GitHub | Version control |

## Design Direction

StudyFlow OS takes inspiration from vintage desktop operating systems while incorporating a modern lavender, cream and pastel pink colour palette.

The interface uses pixel typography, raised buttons, application windows, folder icons and a retro taskbar to establish a consistent visual identity.

## Project Architecture

The application follows a feature-based structure:

- `components/desktop` — Desktop, startup screen and taskbar.
- `components/windows` — Reusable application windows.
- `components/common` — Shared interface components.
- `features/assignments` — Assignment management.
- `features/subjects` — Subject organisation.
- `features/calendar` — Academic calendar.
- `features/progress` — Academic statistics.
- `features/recycle-bin` — Deleted assignment management.
- `hooks` — Reusable state and persistence logic.
- `types` — TypeScript interfaces.
- `utils` — Shared utility functions.
- `styles` — Global styles and design tokens.

## Installation

Clone the repository:

```bash
git clone https://github.com/hailiexformosa/StudyFlow.git
cd StudyFlow
npm ci
```

Start the development server:

```bash
npm run dev
```

## Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run lint` | Check code quality |
| `npm run preview` | Preview the production build |

## Verification

- ESLint: Passed.
- TypeScript compilation: Passed.
- Production build: Passed.
- Startup animation: Manually verified.

## Limitations

StudyFlow OS is a client-side application. Assignment data is stored locally within the browser and is not synchronised across devices.

The application includes demonstration assignments for showcasing its functionality.

## AI Assistance

AI-assisted guidance was used during development for learning, implementation support and troubleshooting.

## Author

**Hailie Jade Formosa**

Creative Computing Student

Academic Year 2026/2027