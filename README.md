# CyberLearn Platform

> **The Future of Education** — Master cutting-edge technologies with immersive, gamified learning experiences.

[![Live Demo](https://img.shields.io/badge/Live-Demo-cyan)](https://your-demo-link-here)
[![License](https://img.shields.io/badge/License-MIT-magenta)](LICENSE)

![CyberLearn Preview](https://via.placeholder.com/1200x600/0a0a14/00f3ff?text=CyberLearn+Platform+Preview)

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Pages](#pages)
- [Animations & Effects](#animations--effects)
- [Theming](#theming)
- [GitHub Repository Details](#github-repository-details)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

**CyberLearn** is a modern, cyberpunk-themed educational platform designed to deliver cutting-edge technology courses. Built with enterprise-grade architecture, it features:

- 🎨 **Dual Theme System** — Seamless dark/light mode switching
- ⚡ **Trending Animations** — Parallax effects, 3D card tilts, scroll reveals
- 📱 **Fully Responsive** — Optimized for all devices
- 🎮 **Gamified Experience** — XP points, achievements, leaderboards
- 🔧 **MNC Architecture** — Professional folder structure and code organization

---

## Features

### Core Functionality
- ✅ 250+ expert-led courses across AI/ML, Blockchain, Quantum Computing, Cybersecurity, Cloud, and Full Stack Development
- ✅ Interactive 3D course cards with tilt effects
- ✅ Real-time dashboard with progress tracking
- ✅ Community forums, study groups, and mentorship
- ✅ Responsive navigation with mobile menu
- ✅ Course filtering and search functionality
- ✅ Contact forms with validation
- ✅ FAQ accordion sections

### User Experience
- ✅ Smooth page transitions and scroll animations
- ✅ Parallax background effects
- ✅ Typewriter hero text animation
- ✅ Animated counters and statistics
- ✅ Interactive tab switching
- ✅ Ripple button effects

---

## Tech Stack

| Category | Technology |
|----------|------------|
| **Frontend** | HTML5, CSS3, Vanilla JavaScript |
| **Styling** | CSS Variables, Flexbox, Grid, Custom Properties |
| **Animations** | CSS Animations, Intersection Observer API, requestAnimationFrame |
| **Fonts** | Google Fonts (Inter, Orbitron) |
| **Icons** | Emoji + CSS-based icons |

---

## Project Structure

```
CyberLearn/
├── index.html                          # Main landing page
├── README.md                           # Project documentation
├── .gitignore                          # Git ignore rules
├── src/
│   ├── pages/
│   │   ├── about.html                  # About Us page
│   │   ├── courses.html                # Course catalog with filtering
│   │   ├── dashboard.html              # User dashboard & progress
│   │   ├── community.html              # Community forums & groups
│   │   ├── contact.html                # Contact form & FAQ
│   │   └── careers.html                 # Job listings & culture
│   ├── styles/
│   │   └── main.css                    # Unified stylesheet
│   └── scripts/
│       └── main.js                     # Core JavaScript functionality
├── assets/
│   ├── images/                         # Image assets
│   └── fonts/                          # Custom fonts
├── components/                          # Reusable components (future)
└── public/                             # Static files
```

### Architecture Highlights

- **MNC-Style Organization**: Clean separation of concerns
- **Modular CSS**: Single source of truth for all styling
- **Component-Ready**: Prepared for future component extraction
- **Scalable**: Easy to add new pages and features

---

## Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (recommended: VS Code Live Server)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/cyberlearn-platform.git
   cd cyberlearn-platform
   ```

2. **Open in browser**
   
   Option A — Using VS Code:
   ```
   - Install "Live Server" extension
   - Right-click on index.html
   - Select "Open with Live Server"
   ```
   
   Option B — Direct file open:
   ```
   - Simply open index.html in your browser
   ```

3. **Explore the pages**
   - Home: `index.html`
   - About: `src/pages/about.html`
   - Courses: `src/pages/courses.html`
   - Dashboard: `src/pages/dashboard.html`
   - Community: `src/pages/community.html`
   - Contact: `src/pages/contact.html`
   - Careers: `src/pages/careers.html`

---

## Pages

| Page | Description | Key Features |
|------|-------------|--------------|
| **Home** | Landing page | Hero with typewriter, stats, featured courses, testimonials |
| **About** | Company info | Mission, values, team, timeline, partners |
| **Courses** | Course catalog | 6 category sections, filtering, search, course cards |
| **Dashboard** | User dashboard | Stats, progress tracking, achievements, activity, leaderboard |
| **Community** | Social platform | Discussions, study groups, events, mentors |
| **Contact** | Contact & FAQ | Contact form, methods, FAQ accordion |
| **Careers** | Job listings | Open positions, benefits, culture, hiring process |

---

## Animations & Effects

### Implemented Animations

| Animation | Description | Location |
|-----------|-------------|----------|
| **Page Loader** | Spinning loader with text | All pages |
| **Scroll Reveal** | Fade-in elements on scroll | All sections |
| **3D Card Tilt** | Mouse-move parallax on cards | Course cards |
| **Typewriter** | Typing text effect | Hero section |
| **Animated Background** | Rotating gradient blobs | All pages |
| **Counter Animation** | Number counting animation | Stats sections |
| **Tab Switching** | Smooth content transitions | Community page |
| **FAQ Accordion** | Expand/collapse animation | Contact page |
| **Parallax Grid** | Moving grid background | Hero sections |
| **Stagger Reveals** | Sequential element appearance | Card grids |

### CSS Effects

- Glass morphism with backdrop blur
- Gradient text overlays
- Glow shadows on hover
- Smooth transitions throughout

---

## Theming

### Dark Theme (Default)
- Background: `#0a0a14`
- Primary Accent: `#00f3ff` (Cyan)
- Secondary Accent: `#ff00ff` (Magenta)
- Text: `#e0e0e0`

### Light Theme
- Background: `#ffffff`
- Primary Accent: `#0066cc` (Professional Blue)
- Secondary Accent: `#cc0066` (Deep Pink)
- Text: `#1a1a2e`

### Theme Toggle
- Click the sun/moon icon in the navbar
- Preference saved to localStorage
- Smooth transition between themes

---

## GitHub Repository Details

### Suggested Repository Name
```
cyberlearn-platform
```

### Repository Description
```
CyberLearn: An immersive cyberpunk-themed educational platform featuring 250+ cutting-edge technology courses. Built with enterprise-grade architecture, dual theme support, and trending animations. The future of online learning, today.
```

### Topics/Tags
```
educational-platform, e-learning, cyberpunk, html-css-javascript, responsive-design, animations, dark-theme, light-theme, frontend, web-development, ai-ml, blockchain, quantum-computing, cybersecurity
```

---

## Contributing

We welcome contributions! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Coding Standards
- Use semantic HTML5 elements
- Follow CSS naming conventions (BEM-like)
- Ensure responsive design for all breakpoints
- Test animations for performance
- Maintain WCAG accessibility guidelines

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Acknowledgments

- Fonts: [Google Fonts](https://fonts.google.com/)
- Icons: Emoji + Custom CSS
- Inspiration: Cyberpunk aesthetic, modern education platforms

---

## Contact

For questions or support:
- Email: hello@cyberlearn.io
- Website: [www.cyberlearn.io](https://www.cyberlearn.io)
- Twitter: [@CyberLearn](https://twitter.com/cyberlearn)

---

<p align="center">
  <strong>Built with 💙 by the CyberLearn Team</strong>
  <br>
  <em>Empowering the architects of tomorrow</em>
</p>
