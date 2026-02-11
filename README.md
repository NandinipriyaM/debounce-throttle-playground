# Debounce & Throttle Interactive Playground

An interactive, educational single-page application that visualizes and demonstrates the differences between Lodash's `debounce` and `throttle` functions. This tool helps developers understand these critical performance optimization techniques through real-time visualization and hands-on experimentation.

![Debounce & Throttle Playground](https://img.shields.io/badge/React-18.2-blue) ![Lodash](https://img.shields.io/badge/Lodash-4.17-green) ![Docker](https://img.shields.io/badge/Docker-Ready-2496ED)

## 🎯 Features

- **Real-time Visualization**: Watch events unfold on an interactive chart as you type
- **Three Execution Modes**:
  - **None**: Execute function on every keystroke
  - **Debounce**: Execute only after typing stops
  - **Throttle**: Execute at most once per time interval
- **Adjustable Delay**: Control timing with a slider (0-2000ms)
- **Detailed Event Logging**: Track both raw input and function execution events
- **Educational Explanations**: Learn the concepts and use cases for each technique
- **Docker Support**: One-command setup and deployment

## 🛠️ Tech Stack

- **Frontend Framework**: React 18.2 (Vite)
- **Styling**: Tailwind CSS with custom design system
- **Utility Library**: Lodash (debounce & throttle)
- **Charting**: Recharts
- **Containerization**: Docker & Docker Compose
- **Fonts**: Space Mono (display) & IBM Plex Sans (body)

## 📁 Project Structure
```
debounce-throttle-playground/
├── .env.example              # Environment variables template
├── .gitignore               # Git ignore rules
├── docker-compose.yml       # Docker Compose configuration
├── Dockerfile              # Docker container definition
├── package.json            # Project dependencies
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind CSS configuration
├── postcss.config.js      # PostCSS configuration
├── index.html             # HTML entry point
├── README.md              # This file
└── src/
    ├── main.jsx           # Application entry point
    ├── App.jsx            # Root component
    ├── index.css          # Global styles
    ├── components/
    │   ├── ControlPanel.jsx        # Input and mode controls
    │   ├── LogPanel.jsx            # Event logging display
    │   ├── VisualizationPanel.jsx  # Chart visualization
    │   └── EducationalPanels.jsx   # Concept explanations
    ├── hooks/
    │   └── useWrappedFunction.js   # Custom hook for debounce/throttle
    └── utils/
        └── chartHelpers.js         # Chart data utilities
```

## 🧠 Understanding Debounce vs Throttle

### Debouncing
Debouncing **delays** function execution until after a period of inactivity. Think of it as "waiting for the user to finish."

**When to use:**
- Search autocomplete (wait for user to stop typing)
- Form validation (validate after user finishes input)
- Auto-save drafts (save when user pauses)
- Window resize handlers

**Example:**
```javascript
// User types: "h" "e" "l" "l" "o" (with 100ms between each)
// With 500ms debounce:
// - No execution until 500ms AFTER the last "o"
// - Result: 1 function call total
```

### Throttling
Throttling **limits** the rate of function execution. It ensures a function runs at most once per specified interval.

**When to use:**
- Scroll event handlers (update UI periodically while scrolling)
- Mouse move tracking (limit position updates)
- Button click prevention (prevent rapid clicking)
- API rate limiting

**Example:**
```javascript
// User types continuously for 1 second (10 keystrokes)
// With 500ms throttle:
// - Executes immediately on first keystroke
// - Executes again at 500ms
// - Possibly once more after 1000ms
// - Result: 2-3 function calls total
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ (for local development)
- Docker & Docker Compose (for containerized deployment)

### Local Development

1. **Clone the repository**
```bash
   git clone <repository-url>
   cd debounce-throttle-playground
```

2. **Install dependencies**
```bash
   npm install
```

3. **Set up environment variables**
```bash
   cp .env.example .env
```

4. **Start development server**
```bash
   npm run dev
```

5. **Open in browser**
```
   http://localhost:3000
```

### Docker Deployment

**One-command setup and launch:**
```bash
docker-compose up --build
```

The application will be available at `http://localhost:3000`

**Stop the application:**
```bash
docker-compose down
```

## 🔧 Environment Variables

Create a `.env` file based on `.env.example`:
```bash
# Server Configuration
PORT=3000
VITE_APP_NAME=Debounce & Throttle Playground

# Optional: Analytics or other services
# VITE_ANALYTICS_ID=your_analytics_id_here
```

## 🧪 Testing & Verification

The application exposes a `window.getChartData()` function for automated testing:
```javascript
// Returns chart data structure
window.getChartData()
// {
//   rawEvents: [{ time: number, value: string }, ...],
//   executedEvents: [{ time: number, value: string }, ...]
// }
```

### Key Test IDs

All interactive elements include `data-testid` attributes for automated testing:

- **Layout**: `control-panel`, `log-panel`, `visualization-panel`
- **Controls**: `text-input`, `mode-selector-none`, `mode-selector-debounce`, `mode-selector-throttle`, `delay-slider`, `delay-label`, `reset-button`
- **Logs**: `log-output`, `log-entry-raw`, `log-entry-executed`
- **Chart**: `visualization-chart`
- **Education**: `debounce-explanation`, `throttle-explanation`

## 📊 How It Works

### Event Flow

1. **User types** in the text input
2. **Raw event** is logged immediately
3. **Wrapped function** is called based on selected mode:
   - **None**: Executes immediately (mirrors raw event)
   - **Debounce**: Waits for inactivity period
   - **Throttle**: Executes at controlled rate
4. **Function execution** is logged when it occurs
5. **Chart updates** in real-time showing both event types

### Architecture Highlights

- **Custom Hook**: `useWrappedFunction` handles mode switching and memoization
- **Proper Memoization**: Uses `useCallback` and `useMemo` to prevent unnecessary re-renders
- **Ref Pattern**: Avoids stale closures with `useRef` for latest callback access
- **Automatic Cleanup**: Lodash debounce/throttle functions are properly recreated when delay changes

## 🎨 Design Philosophy

This application features a **distinctive dark mode aesthetic** with:

- Custom color palette (blue accents, orange highlights)
- Space Mono monospace display font for technical feel
- IBM Plex Sans for readable body text
- Glass morphism effects with backdrop blur
- Animated transitions and micro-interactions
- Grid pattern background for depth
- Custom-styled form controls

## 📝 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

Built as an educational tool for understanding performance optimization in modern web applications.

---
