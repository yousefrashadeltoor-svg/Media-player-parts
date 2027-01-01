import React from "react";
import { createRoot } from "react-dom/client";
import "../../Templates/Extracted/archive-02-templates-31/src/index.css";
import "./preview.css";

const modules = import.meta.glob("../../Templates/Extracted/archive-02-templates-31/src/templates/*.tsx", { eager: true });
const params = new URLSearchParams(window.location.search);
const requested = params.get("id") || "T01Lisso";
const entry = Object.entries(modules).find(([path]) => path.endsWith("/" + requested + ".tsx"));
const Component = entry && entry[1] && entry[1].default;

function Failure() {
  return <main className="preview-error"><strong>Template preview unavailable</strong><p>The selected component could not be loaded.</p></main>;
}

document.title = requested + " — Isolated Template Preview";
createRoot(document.getElementById("root")).render(
  Component ? <Component /> : <Failure />
);

function fitCanvas() {
  const canvas = document.querySelector(".tpl");
  if (!canvas) return;
  canvas.style.transform = "none";
  canvas.style.transformOrigin = "top center";
  const naturalWidth = canvas.offsetWidth || 1200;
  const naturalHeight = canvas.offsetHeight || 900;
  const scale = Math.min(1, Math.max(0.35, (window.innerWidth - 24) / naturalWidth));
  canvas.style.transform = "scale(" + scale + ")";
  canvas.style.marginBottom = (naturalHeight * scale - naturalHeight) + "px";
}
const observer = new MutationObserver(() => {
  if (document.querySelector(".tpl")) {
    fitCanvas();
    observer.disconnect();
  }
});
observer.observe(document.getElementById("root"), {childList:true,subtree:true});
window.addEventListener("resize", fitCanvas, {passive:true});
