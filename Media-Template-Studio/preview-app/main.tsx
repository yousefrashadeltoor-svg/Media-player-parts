import React from "react";
import { createRoot } from "react-dom/client";
import "./src/index.css";
import "./preview.css";

type PreviewModule = {
  default?: React.ComponentType;
};

const modules = import.meta.glob<PreviewModule>("./src/templates/*.tsx");
const params = new URLSearchParams(window.location.search);
const requested = params.get("id") || "T01Lisso";
const rootElement = document.getElementById("root");

function Failure() {
  return (
    <main className="preview-error">
      <strong>تعذّر تحميل معاينة القالب</strong>
      <p>لم يتم العثور على المكوّن المطلوب أو حدث خطأ أثناء تحميله.</p>
    </main>
  );
}

if (!rootElement) {
  throw new Error("React preview root element is missing.");
}

const root = createRoot(rootElement);

async function mountPreview() {
  const modulePath = "./src/templates/" + requested + ".tsx";
  const loadModule = modules[modulePath];

  if (!loadModule) {
    root.render(<Failure />);
    return;
  }

  try {
    const module = await loadModule();
    if (!module.default) throw new Error("Template has no default component export.");
    root.render(React.createElement(module.default));
  } catch (error) {
    console.error("Template preview failed:", requested, error);
    root.render(<Failure />);
  }
}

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
void mountPreview();
