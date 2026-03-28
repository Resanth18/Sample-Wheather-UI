# Weather Dashboard Training UI

This is a lightweight, single-page web application built using React and Tailwind CSS to display weather information for multiple cities in a clean and interactive way.

When a user clicks on any city button, the interface updates instantly and loads the corresponding weather dashboard below using an embedded view—without refreshing or navigating away from the page. The goal of this setup is to demonstrate dynamic UI updates and smooth user interaction.

---

## Project Context

This implementation is created as a **training prototype**.

* The current setup uses embedded weather pages (via iframe) only for demonstration purposes.
* In the actual implementation, this will be replaced with a **Grafana dashboard integration**.
* Real-time weather data, analytics, and monitoring panels will be visualized using Grafana instead of external sites.
* This version focuses on validating UI behavior, state management, and user interaction flow before integrating real data systems.

---

## How the Application Works

The structure of the application can be understood as a simple flow of responsibility across files:

### Entry Point

* **`index.html`**
  Acts as the base container with a root `<div>` where the React app is rendered.

### Project Configuration

* **`package.json`**
  Defines dependencies like React, Vite, and Tailwind CSS.

* **`vite.config.js`**
  Configures Vite for fast development and bundling.

### Styling Layer

* **`tailwind.config.js` & `postcss.config.js`**
  Enable and configure Tailwind CSS.

* **`src/index.css`**
  Imports Tailwind styles globally.

### Core Application Logic

* **`src/main.jsx`**
  Connects the React app to the DOM.

* **`src/App.jsx`**
  Controls:

  * UI rendering
  * City selection logic
  * Dynamic iframe updates
  * Active button styling

---

## Key Features

* Single-page dynamic UI (no reload/navigation)
* Interactive city selection (8 cities)
* Embedded weather dashboard (training purpose)
* Clean and responsive design using Tailwind CSS
* Smooth UI updates using React state

---

## Steps to Recreate the Application

### 1. Initialize Project

```bash
npx create-vite@latest weather-viewer --template react
cd weather-viewer
npm install
```

### 2. Install Tailwind CSS

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 3. Configure Tailwind

Update `tailwind.config.js`:

```javascript
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### 4. Add Tailwind to CSS

Update `src/index.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### 5. Build UI Logic

Update `src/App.jsx`:

* Define city names and their weather URLs
* Render buttons dynamically
* Use state to track selected city
* Update iframe source on button click

### 6. Run the Application

```bash
npm run dev
```

---

## Version Control (GitHub)

```bash
git add .
git commit -m "Update message"
git push origin main
```

---

## Summary

This application demonstrates how a modern frontend can dynamically update content within the same page using React. The current version serves as a UI and interaction prototype, and will be extended with real-time data visualization using Grafana in future iterations.
