import "./styles.css";
import { zipSync } from "fflate";

const $ = (selector) => document.querySelector(selector);
const grid = $("#template-grid");
const categoryList = $("#category-list");
const search = $("#search-input");
const selected = new Set();
const categoryNames = {
  productivity:"الإنتاجية", music:"مشغلات موسيقى", video:"مشغلات فيديو",
  "video-editing":"تحرير الفيديو", photos:"الصور", documents:"المستندات",
  code:"الأكواد", media:"مساحات الوسائط", gallery:"معارض الصور"
};
let catalog = [];
let category = "all";
let view = "grid";
let current = null;
let toastTimer = 0;

function showToast(message, error = false) {
  const node = $("#toast");
  node.textContent = message;
  node.classList.toggle("error", error);
  node.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => node.classList.remove("show"), 2800);
}

function safeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);
}

function filteredItems() {
  const query = search.value.trim().toLocaleLowerCase();
  const rows = catalog.filter((item) =>
    (category === "all" || item.category === category) &&
    (!query || [
      item.title, item.description, item.categoryLabel,
      item.categoryLabelAr, item.id
    ].join(" ").toLocaleLowerCase().includes(query))
  );
  const sort = $("#sort-select").value;
  if (sort === "az") rows.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === "za") rows.sort((a, b) => b.title.localeCompare(a.title));
  if (sort === "category") rows.sort((a, b) => a.category.localeCompare(b.category) || a.title.localeCompare(b.title));
  return rows;
}

function categoryCounts() {
  const counts = {all:catalog.length};
  for (const item of catalog) counts[item.category] = (counts[item.category] || 0) + 1;
  return counts;
}

function renderCategories() {
  const counts = categoryCounts();
  $("#count-all").textContent = counts.all;
  categoryList.innerHTML = Object.entries(categoryNames)
    .filter(([key]) => counts[key])
    .map(([key, label]) =>
      '<button class="category-option ' + (category === key ? "is-active" : "") +
      '" data-category="' + key + '"><span>' + label + '</span><b>' + counts[key] + '</b></button>'
    ).join("");
  document.querySelectorAll("[data-category]").forEach((button) => {
    button.addEventListener("click", () => setCategory(button.dataset.category));
  });
  document.querySelectorAll(".filter-option[data-category]").forEach((button) => {
    button.classList.toggle("is-active", category === "all");
  });
}

function cardMarkup(item) {
  const checked = selected.has(item.id);
  const thumb = item.screenshot
    ? '<img class="card-thumb" src="' + safeText(item.screenshot) + '" alt="" loading="lazy" onerror="this.outerHTML=\'<div class=&quot;card-thumb fallback&quot;>M</div>\'">'
    : '<div class="card-thumb fallback">M</div>';
  return '<article class="template-card ' + (current && current.id === item.id ? "is-current" : "") + '" data-id="' + safeText(item.id) + '">' +
    thumb +
    '<button class="card-select" data-select="' + safeText(item.id) + '" aria-pressed="' + checked + '" aria-label="تحديد ' + safeText(item.title) + '">' + (checked ? "✓" : "") + '</button>' +
    '<div class="card-body"><h3 class="card-title">' + safeText(item.title) + '</h3><div class="card-meta"><span class="card-category">' +
    safeText(item.categoryLabelAr) + '</span><span class="card-type">' +
    (item.kind === "html" ? "HTML" : item.kind === "react" ? "React" : item.kind === "project" ? "Project" : "Source") +
    '</span></div></div></article>';
}

function renderGrid() {
  const rows = filteredItems();
  $("#visible-count").textContent = rows.length;
  $("#footer-count").textContent = "عرض " + rows.length + " من " + catalog.length + " قالب";
  grid.classList.toggle("list-view", view === "list");
  grid.innerHTML = rows.length
    ? rows.map(cardMarkup).join("")
    : '<div class="loading-state">لا توجد نتائج</div>';
  $("#empty-state").hidden = rows.length !== 0;
  grid.hidden = rows.length === 0;

  grid.querySelectorAll(".template-card").forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest("[data-select]")) return;
      const item = catalog.find((entry) => entry.id === card.dataset.id);
      if (item) selectTemplate(item);
    });
  });
  grid.querySelectorAll("[data-select]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleSelect(button.dataset.select);
    });
  });
  updateSelectionUI();
}

function updateSelectionUI() {
  const count = selected.size;
  $("#selected-count").textContent = count;
  $("#bulk-download").disabled = count === 0;
  $("#selection-strip").hidden = count === 0;
  $("#selection-label").textContent = "تم تحديد " + count + " قالب";
  if (current) $("#preview-select").textContent = selected.has(current.id) ? "إلغاء التحديد" : "تحديد";
}

function toggleSelect(id) {
  if (selected.has(id)) selected.delete(id);
  else selected.add(id);
  renderGrid();
}

function selectTemplate(item) {
  current = item;
  $("#preview-title").textContent = item.title;
  $("#preview-description").textContent = item.description;
  $("#preview-index").textContent = String(catalog.findIndex((entry) => entry.id === item.id) + 1).padStart(2, "0") + " / " + catalog.length;
  $("#preview-category").textContent = item.categoryLabelAr;
  $("#preview-type").textContent = item.kind === "html" ? "HTML مستقل" : item.kind === "react" ? "مكوّن React" : item.kind === "project" ? "مشروع كامل" : "ملفات مصدر";

  const frame = $("#preview-frame");
  const empty = $("#preview-empty");
  const source = $("#preview-source");
  frame.hidden = true;
  empty.hidden = true;
  source.hidden = true;

  if (item.preview) {
    frame.src = new URL(item.preview, document.baseURI).href;
    frame.hidden = false;
  } else {
    source.hidden = false;
    source.textContent = "المشروع موجود في المستودع، لكن صفحة معاينة مستقلة لم تُجهّز له بعد. حزمة المصدر متاحة عند اكتمال تجهيزها.";
  }

  $("#preview-select").disabled = false;
  $("#preview-select").onclick = () => toggleSelect(item.id);

  const download = $("#download-one");
  download.href = item.download || "#";
  download.setAttribute("aria-disabled", item.download ? "false" : "true");
  download.classList.toggle("is-disabled", !item.download);

  const sourceLink = $("#source-link");
  if (item.source) {
    sourceLink.href = "https://github.com/yousefrashadeltoor-svg/Media-player-parts/tree/media-template-studio/" + encodeURI(item.source);
    sourceLink.hidden = false;
  } else {
    sourceLink.hidden = true;
  }
  renderGrid();
}

async function createBulkZip() {
  const items = catalog.filter((item) => selected.has(item.id));
  if (!items.length) return;
  const button = $("#bulk-download");
  const oldLabel = button.innerHTML;
  button.disabled = true;
  button.textContent = "جاري تجهيز الملفات...";
  try {
    const archiveFiles = {};
    for (let index = 0; index < items.length; index++) {
      const item = items[index];
      if (!item.download) throw new Error("حزمة التنزيل غير جاهزة: " + item.title);
      const response = await fetch(item.download);
      if (!response.ok) throw new Error("تعذر تحميل حزمة: " + item.title);
      archiveFiles[item.id + ".zip"] = new Uint8Array(await response.arrayBuffer());
      button.textContent = "تجهيز " + (index + 1) + " / " + items.length;
    }
    const archive = zipSync(archiveFiles, {level:6});
    const objectUrl = URL.createObjectURL(new Blob([archive], {type:"application/zip"}));
    const anchor = document.createElement("a");
    anchor.href = objectUrl;
    anchor.download = "Media-Template-Studio-selected.zip";
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 15000);
    showToast("تم تجهيز " + items.length + " حزمة مستقلة داخل ملف واحد.");
  } catch (error) {
    showToast(error.message || "فشل تجهيز التنزيل الجماعي", true);
  } finally {
    button.innerHTML = oldLabel;
    button.disabled = selected.size === 0;
    $("#selected-count").textContent = selected.size;
  }
}

function resetFilters() {
  search.value = "";
  $("#sort-select").value = "default";
  setCategory("all");
}

function setupEvents() {
  search.addEventListener("input", renderGrid);
  $("#sort-select").addEventListener("change", renderGrid);
  $("#select-all").addEventListener("click", () => {
    for (const item of filteredItems()) selected.add(item.id);
    renderGrid();
  });
  $("#clear-selection").addEventListener("click", () => { selected.clear(); renderGrid(); });
  $("#download-selection").addEventListener("click", createBulkZip);
  $("#bulk-download").addEventListener("click", createBulkZip);
  $("#reset-filters").addEventListener("click", resetFilters);
  document.querySelectorAll("[data-view]").forEach((button) => {
    button.addEventListener("click", () => {
      view = button.dataset.view;
      document.querySelectorAll("[data-view]").forEach((node) => node.classList.toggle("is-active", node === button));
      renderGrid();
    });
  });
  window.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      search.focus();
    }
    if (event.key === "Escape") search.blur();
  });
}

function setCategory(next) {
  category = next;
  renderCategories();
  renderGrid();
}

async function start() {
  try {
    const response = await fetch("./catalog.json");
    if (!response.ok) throw new Error("Catalog is missing");
    catalog = await response.json();
    setupEvents();
    renderCategories();
    renderGrid();
    const firstPreview = catalog.find((item) => item.kind !== "source-project" && item.preview);
    if (firstPreview) selectTemplate(firstPreview);
  } catch (error) {
    grid.innerHTML = '<div class="loading-state">فشل تحميل فهرس القوالب: ' + safeText(error.message) + '</div>';
  }
}

start();
