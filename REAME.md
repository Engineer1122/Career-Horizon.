# Career Horizon - Personal Growth & Application Tracker
Career Horizon is a premium, glassmorphism-themed **Career Growth Tracker & Kanban Board** designed to help developers, designers, and professionals plan milestones, structure skill building, and manage their job application pipeline.
Built using HTML5, CSS3 Variables, and vanilla ES6+ Javascript, the application operates entirely on the client side—saving all data locally in the browser's `localStorage` (complete with local JSON export/import backups).
## Core Features
- **📊 Growth Metrics Overview**: Quick visual indicators for total active goals, completed benchmarks, applications, and a circular SVG goal success rate indicator.
- **📋 Interactive Kanban Goal Board**: Standard workflow stages (`Backlog`, `To Do`, `In Progress`, `Done`) with native Drag and Drop support.
- **✅ Nested Task Checklists**: Goals support granular sub-steps (e.g. tracking multiple parts of a course or certification) visible directly on board cards.
- **🏆 Milestone Roadmap**: Generates a timeline visualization from tasks flagged as major milestone checkpoints, ordered by target completion dates.
- **💼 Job Search Log**: Track company positions, dates applied, target salaries, follow-up actions, and candidate pipeline stage summaries.
- **🎨 Theme Customizer**: Choose between four glowing modern accent themes: Royal Violet, Neon Emerald, Cyber Amber, or Sunset Rose.
- **💾 JSON Backup & Restore**: Port your data to other devices or store local files safely.
## Project Structure
```text
career-dashboard/
├── index.html   # Application layout, side navigation, tab panels, and edit modals
├── styles.css   # Responsive UI, dark theme palettes, glassmorphism components
├── app.js       # Core state engine, local storage sync, drag/drop API, chart math
└── README.md    # Getting started documentation
```
## How to Run Locally
Since this app is built purely with vanilla frontend technologies, there are zero dependencies to install!
### Option 1: Direct Open
Double-click `index.html` or open it directly in any modern web browser.
### Option 2: Live Server (Recommended)
Running through a local web server enables ideal file pathing and browser caching behaviors:
**Using VS Code:**
Install the **Live Server** extension, open the directory, and click **"Go Live"** in the bottom-right status bar.
**Using Terminal:**
If you have Node.js installed, launch a light development server from the project directory:
```bash
npx live-server
# OR
npx serve
```
Then navigate to the URL provided in the console (usually `http://localhost:8080` or `http://localhost:3000`).
---
*Developed with ❤️ to empower your career growth.*