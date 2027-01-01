import React from "react";
import { createRoot } from "react-dom/client";
import "./src/index.css";
import "./preview.css";

type PreviewModule = {
  default?: React.ComponentType;
};

const modules = import.meta.glob<PreviewModule>("./src/templates/*.tsx", { eager: true });
const params = new URLSearchParams(window.location.search);
const requested = params.get("id") || "T01Lisso";
const modulePath = "./src/templates/" + requested + ".tsx";
const Component = modules[modulePath]?.default;
const rootElement = document.getElementById("root");

function Failure() {
  return (
    <main className="preview-error" role="alert">
      <strong>تعذّر تحميل معاينة القالب</strong>
      <p>لم يتم العثور على المكوّن المطلوب أو حدث خطأ أثناء تحميله.</p>
    </main>
  );
}

if (!rootElement) {
  throw new Error("React preview root element is missing.");
}

const root = createRoot(rootElement);
root.render(Component ? React.createElement(Component) : <Failure />);

function fitCanvas() {
  const canvas = document.querySelector<HTMLElement>(".tpl");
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
observer.observe(rootElement, { childList: true, subtree: true });
window.addEventListener("resize", fitCanvas, { passive: true });
