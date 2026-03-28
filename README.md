# Weather Dashboard Training UI

Welcome! This is a simple, single-page web application built to display weather forecasts for major cities. It was designed to be fast and visually appealing using React and Tailwind CSS. 

Every time you click a city button, the application seamlessly updates a window at the bottom of the screen with a live AccuWeather widget—without ever navigating or reloading the web page!

---

## 🏗️ How the Pieces Fit Together (For Beginners)

If you're not a programmer, looking at a folder full of code can be incredibly overwhelming. Here is a human-readable explanation of exactly how our files connect to build the website you see on your screen.

Think of building this website exactly like building a house.

### The Foundation
- **`index.html`**
  This is the absolute foundation of the website. When your browser opens the project, this is the very first file it looks at. Inside of it is a single, empty box (a `<div>` with the ID "root"). Everything else we build will be dynamically poured into this empty box.

### The Moving Trucks (Configuration)
- **`package.json`**
  This file is simply a shopping list of all the tools we need from the internet to build our house (like React for building things, and Tailwind for painting things). When we type `npm install`, the terminal looks at this file to know what to download.
- **`vite.config.js`**
  Vite is a tool that takes all of our code, bundles it up lightning fast, and serves it to your browser. This file just tells Vite that we are using React pieces.

### The Painters (Styling)
- **`tailwind.config.js` & `postcss.config.js`**
  We use a tool called Tailwind CSS to cleanly style our website. Instead of writing long CSS files, Tailwind lets us snap styles together using short words (like `text-white` or `bg-orange-500`). These configuration files tell Tailwind where to look for those words so it can paint the screen.
- **`src/index.css`**
  This is the global paint bucket. Our code injects all of the Tailwind styles into this file so the entire app can access them.

### The Construction Workers
- **`src/main.jsx`**
  This file is the foreman. It grabs the empty box from `index.html` and says, "Hey, take all of the visual work built inside the app and place it right here." It connects the logic to the foundation.
- **`src/App.jsx`** *(The most important file)*
  This is the actual house! This single file contains all the buttons you click, the "Weather Dashboard" title, the orange colors, and the empty window (`<iframe>`) that loads the AccuWeather website. 
  When a user clicks a button, this file remembers which city was clicked and tells the `<iframe>` to load a new link. It is the absolute brain of the website.

---

## 🚀 Step-by-Step Recreation Guide

If you ever need to rebuild this exact project from scratch as an engineer, follow these instructions:

### Step 1: Initialize the Project
Open your terminal and create a new project folder using the Vite generator:
```bash
npx create-vite@latest weather-viewer --template react
cd weather-viewer
npm install
```

### Step 2: Install Styling Tools (Tailwind CSS)
Next, install the required packages to handle our styling:
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### Step 3: Configure Tailwind CSS
Open the `tailwind.config.js` file generated in the previous step, and update it to look exactly like this:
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

### Step 4: Inject Tailwind into the Global CSS
Open your global styling file at `src/index.css`. Delete whatever sample code is inside it and paste these directives:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Step 5: Build the Interface Logic
Open `src/App.jsx`. Overwrite everything inside it with the finalized React code from this repository. Our code creates an array of 8 distinct cities alongside their exact AccuWeather widget URLs and dynamically maps them as click-able buttons.

### Step 6: Start the Server
Run the local development server to test your changes live on your browser:
```bash
npm run dev
```

---

## 🌍 Pushing to GitHub

We are keeping this code safe by connecting it directly to a remote GitHub repository. To push updates here whenever you make changes in the future:

```bash
git add .
git commit -m "Your updated message"
git push origin main
```
