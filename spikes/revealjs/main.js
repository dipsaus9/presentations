import Reveal from "reveal.js";
import Highlight from "reveal.js/plugin/highlight";
import Notes from "reveal.js/plugin/notes";
import "reveal.js/reveal.css";
import "reveal.js/theme/black.css";
import "reveal.js/plugin/highlight/monokai.css";
import "./styles.css";

const deck = new Reveal({
  hash: true,
  width: 1280,
  height: 720,
  transition: "slide",
  plugins: [Highlight, Notes],
});

// Zoom on the last fragment of the code slide.
deck.on("fragmentshown", (e) => {
  if (e.fragment.id === "zoom-trigger")
    document.querySelector(".zoom").classList.add("on");
});
deck.on("fragmenthidden", (e) => {
  if (e.fragment.id === "zoom-trigger")
    document.querySelector(".zoom").classList.remove("on");
});

// Live coding: no plugin exists, so a textarea is evaluated by hand (workaround).
const live = document.getElementById("live");
const out = document.getElementById("live-out");
document.getElementById("run").addEventListener("click", () => {
  const logs = [];
  const log = (...a) => logs.push(a.map(String).join(" "));
  try {
    new Function("console", live.value)({ log });
  } catch (err) {
    log("Error: " + err.message);
  }
  out.textContent = logs.join("\n");
});

// Media on click.
for (const [btn, el] of [
  ["play-audio", "aud"],
  ["play-video", "vid"],
]) {
  document
    .getElementById(btn)
    .addEventListener("click", () => document.getElementById(el).play());
}

deck.initialize();
