<div align="center">

# 🎯 Eyes On Target

### Focus. Progress. Win.

A responsive, gamified productivity dashboard that helps you organize daily tasks, build consistent habits, and stay motivated through XP, levels, streaks, achievements, and daily challenges.

</div>

---

## Overview

**Eyes On Target** is a front-end productivity application built with **Vanilla HTML, CSS, and JavaScript**. It turns everyday planning into a simple progression system: complete tasks, check in on habits, earn experience points, and track your progress over time.

The interface supports both **English and Arabic**, includes right-to-left layout support, and offers dark and light themes. Your demo data is saved in the browser using `localStorage`, so it remains available when you reopen the app in the same browser.

## Features

- **Dashboard** — Get an overview of your progress, XP, current level, streak, completed tasks, and weekly activity.
- **Task management** — Create and manage daily tasks, then earn XP when you complete them.
- **Goals & habits** — Track recurring habits and build consistency through check-ins.
- **Statistics** — Review your activity and productivity progress.
- **Achievements** — Unlock badges as you reach milestones.
- **Daily challenges** — Take on short challenges for an extra motivation boost.
- **Gamification** — Progress through levels, collect XP, maintain streaks, and celebrate milestones.
- **Bilingual interface** — Switch between English and Arabic with RTL support.
- **Theme switcher** — Choose between dark mode and light mode.
- **Local persistence** — Keep demo account and app data in browser `localStorage`.
- **Responsive layout** — Use the application on desktop, tablet, and mobile screens.
- **UI animations** — Intro animation, hover feedback, and smooth page transitions.

## Tech Stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Application structure and content |
| CSS3 | Styling, responsive layouts, themes, and animations |
| Vanilla JavaScript | Application logic and interactive features |
| LocalStorage | Local demo data persistence |
| Google Fonts | DM Sans and Space Grotesk typography |

> This project does not require React, a package manager, or a build tool.

## Project Structure

```text
eyes-on-target/
├── assets/
│   └── favicon.svg       # Browser tab icon
├── css/
│   └── style.css         # Main styles, themes, and responsive rules
├── js/
│   └── app.js            # Application logic and interactions
├── index.html            # Main application page
└── README.md             # Project documentation
```

## Getting Started

### 1. Download or clone the project

Download the ZIP archive and extract it, or clone the repository if you have it hosted on GitHub:

```bash
git clone <repository-url>
```

### 2. Open the project

Open the project folder and launch `index.html` in your browser.

For a smoother development workflow, you can open the folder in **Visual Studio Code** and run it with the **Live Server** extension.

### 3. Start using the app

Create a local demo account or sign in, then start adding tasks and habits. Complete activities to earn XP and follow your progress through the dashboard, statistics, and achievements sections.

## Data & Authentication Notice

Eyes On Target is currently a **front-end demo**, not a production authentication system.

- Account information and application data are stored locally in the browser.
- Data is not synchronized between browsers or devices.
- LocalStorage is not secure storage for passwords or sensitive information.
- Clearing browser site data may remove the locally saved application data.

Before using this project in production, connect it to a backend and implement secure authentication, password hashing, server-side validation, and appropriate data storage.

## Customization

- Update the visual design and responsive behavior in `css/style.css`.
- Modify application behavior, translations, and interactions in `js/app.js`.
- Update the page structure and metadata in `index.html`.
- Replace `assets/favicon.svg` to use a different browser tab icon.

## Future Improvements

Potential next steps for the project include:

- Backend integration and secure user authentication.
- Cloud synchronization across devices.
- Notifications and reminders.
- More detailed analytics and progress reports.
- Customizable XP rewards and challenge settings.

## Author

**Assem Karam** — Front-End Developer

---

<div align="center">

**Eyes On Target — Stay consistent. Keep progressing.**

</div>
