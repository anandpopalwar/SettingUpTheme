import { useEffect } from "react";
import "./App.css";

function App() {
  function initTheme() {
    if (!localStorage.getItem("theme")) {
      console.log("no theme");
      let deviceTheme = window.matchMedia(
        "(prefers-color-scheme: dark)",
      ).matches;

      if (deviceTheme) {
        document.documentElement.className = "dark";
        localStorage.setItem("theme", "dark");
      } else {
        document.documentElement.className = "light";
        localStorage.setItem("theme", "light");
      }
    } else {
      document.documentElement.className = localStorage.getItem("theme");
      console.log("theme");
    }
  }
  useEffect(() => {
    initTheme();
  }, []);
  function changeTheme() {
    let localtheme = localStorage.getItem("theme");
    let nextTheme = localtheme === "dark" ? "light" : "dark";
    document.documentElement.className = nextTheme;
    localStorage.setItem("theme", nextTheme);
  }
  return (
    <div className="main" onClick={changeTheme}>
      <div className="card">
        <h1>Hello World</h1>
      </div>
    </div>
  );
}

export default App;
