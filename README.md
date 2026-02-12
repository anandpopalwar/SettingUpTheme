🎨 Theme Management System

A simple and scalable Light / Dark theme implementation using:

CSS Variables

JavaScript

localStorage

Device prefers-color-scheme

📌 Overview

This theme system follows a priority-based approach:

✅ Check if a theme exists in localStorage

✅ If found → Apply saved theme

✅ If not found → Detect device preferred color scheme

✅ Apply detected theme

✅ Save detected theme to localStorage

✅ Allow user to toggle between themes

🏗 Architecture Flow

Page Load
↓
Check localStorage
↓
If theme exists → Apply it
Else
↓
Detect device preference (prefers-color-scheme)
↓
Apply theme
↓
Save to localStorage

Theme

First check default or preferred color scheme
& apply on CSS file.

Change variables according to device preferred-color-scheme.

1.  Initial load set CSS theme using JS

2.  If theme present in localStorage
    → then set class to HTML accordingly.

    If theme not present
    → check the preferred-color-scheme
    → set to HTML class name
    → also update it in localStorage.

3.  Change theme from this to this.

⚙️ Implementation

1️⃣ CSS Setup (Using CSS Variables)
/_ Default Light Theme _/
:root {
--bg-color: #ffffff;
--text-color: #000000;
}

/_ Dark Theme _/
.dark {
--bg-color: #000000;
--text-color: #ffffff;
}

/_ Apply variables _/
body {
background-color: var(--bg-color);
color: var(--text-color);
}

2️⃣ Initial Theme Setup (On Page Load)

This script ensures correct theme is applied before the UI renders.

(function () {
const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
document.documentElement.classList.add(savedTheme);
} else {
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const theme = prefersDark ? "dark" : "light";

    document.documentElement.classList.add(theme);
    localStorage.setItem("theme", theme);

}
})();

3️⃣ Theme Toggle Function
function toggleTheme() {
const html = document.documentElement;
const isDark = html.classList.contains("dark");

html.classList.toggle("dark", !isDark);
html.classList.toggle("light", isDark);

const newTheme = isDark ? "light" : "dark";
localStorage.setItem("theme", newTheme);
}

🧠 Key Concepts Used
localStorage for persistence

window.matchMedia() for detecting system preference

CSS custom properties (variables)

Class-based theming on <html> element

🚀 Features
Persistent theme across sessions

Automatic system preference detection

No external libraries required

Lightweight and scalable

Easy to extend for multiple themes

📦 Future Improvements
Add multiple themes (Blue, Green, Custom)

Sync theme across tabs

Store theme in backend for authenticated users

Implement in React / TypeScript

Add animation transitions

🏁 Conclusion
This implementation provides a clean and scalable way to manage theming in modern web applications while maintaining performance and simplicity.
