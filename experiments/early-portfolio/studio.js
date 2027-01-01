(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const state = { templates: [], category: "all", selected: new Set(), current: null, query: "", sort: "default" };
  const categories = [
    ["all", "كل القوالب"],
    ["music", "مشغلات موسيقى"],
    ["video", "مشغلات فيديو"],
    ["edit", "محررات واستوديوهات"],
    ["photo", "صور ومعارض"],
    ["pdf", "PDF ومستندات"],
    ["code", "أكواد وأدوات"],
    ["media", "واجهات ميديا"],
    ["app", "تطبيقات كاملة"]
  ];
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const toast = (message) => {
    $("toast").textContent = message;
    $("toast").classList.add("show");
    window.clearTimeout(toast.timer);
    toast.timer = window.setTimeout(() => $("toast").classList.remove("show"), 2200);
  };
  const filtered = () => {
    let list = state.templates.filter((t) => (state.category === "all" || t.category === state.category)
      && (t.title + " " + t.description + " " + t.categoryLabel + " " + t.tags.join(" ")).toLowerCase().includes(state.query.toLowerCase()));
    if (state.sort === "name") list = list.slice().sort((a,b) => a.title.localeCompare(b.title, "ar"));
    if (state.sort === "category") list = list.slice().sort((a,b) => a.categoryLabel.localeCompare(b.categoryLabel, "ar") || a.title.localeCompare(b.title, "ar"));
    return list;
  };
  const renderFilters = () => {
    const counts = new Map(categories.map(([id]) => [id, id === "all" ? state.templates.length : state.templates.filter(t => t.category === id).length]));
    $("filters").innerHTML = categories.filter(([id]) => counts.get(id) > 0 || id === "all").map(([id,label]) =>
      '<button class="filter-btn '+(state.category===id?'active':'')+'" data-category="'+id+'"><span>'+label+'</span><span class="count">'+counts.get(id)+'</span></button>'
    ).join("");
    $("filters").querySelectorAll("[data-category]").forEach(btn => btn.addEventListener("click", () => {
      state.category = btn.dataset.category;
      renderFilters(); renderCards();
    }));
    $("statTemplates").textContent = state.templates.length;
    $("statGroups").textContent = new Set(state.templates.map(t => t.group)).size;
  };
  const renderCards = () => {
    const list = filtered();
    $("templateCount").textContent = list.length;
    $("emptyState").hidden = list.length !== 0;
    $("cards").innerHTML = list.map((t, index) => {
      const selected = state.selected.has(t.id);
      const image = t.screenshot ? '<img loading="lazy" src="'+escapeHtml(t.screenshot)+'" alt="صورة تعريفية لـ '+escapeHtml(t.title)+'" onerror="this.remove()">' : "";
      return '<article class="template-card '+(state.current?.id===t.id?'active ':'')+(selected?'selected':'')+'" data-id="'+escapeHtml(t.id)+'">'
        +'<div class="template-thumb"><div class="fallback">M</div>'+image+'</div>'
        +'<div class="template-meta"><div class="tag">'+escapeHtml(t.categoryLabel)+' · '+escapeHtml(t.kindLabel)+'</div>'
        +'<h3>'+escapeHtml(t.title)+'</h3><p>'+escapeHtml(t.description)+'</p>'
        +'<div class="card-bottom"><span class="number">'+String(index+1).padStart(2,"0")+' / '+String(list.length).padStart(2,"0")+'</span>'
        +'<div class="card-actions"><button class="card-open" data-open="'+escapeHtml(t.id)+'">معاينة</button><input class="card-check" type="checkbox" aria-label="تحديد '+escapeHtml(t.title)+'" data-select="'+escapeHtml(t.id)+'" '+(selected?'checked':'')+'></div></div>'
        +'</div></article>';
    }).join("");
    $("cards").querySelectorAll(".template-card").forEach(card => card.addEventListener("click", (event) => {
      if (event.target.closest("[data-select]") || event.target.closest("[data-open]")) return;
      choose(card.dataset.id);
    }));
    $("cards").querySelectorAll("[data-open]").forEach(button => button.addEventListener("click", (event) => {
      event.stopPropagation(); choose(button.dataset.open);
    }));
    $("cards").querySelectorAll("[data-select]").forEach(check => check.addEventListener("change", () => {
      const id = check.dataset.select;
      if (check.checked) state.selected.add(id); else state.selected.delete(id);
      syncSelection(); renderCards();
    }));
  };
  const choose = (id) => {
    const t = state.templates.find(x => x.id === id);
    if (!t) return;
    state.current = t;
    $("previewName").textContent = t.title;
    $("previewDescription").textContent = t.description;
    $("previewCategory").textContent = t.categoryLabel.toUpperCase()+" · "+t.group;
    $("previewSource").textContent = t.previewMode === "collection" ? "INTERACTIVE COLLECTION PREVIEW" : "ORIGINAL TEMPLATE SOURCE";
    const stage = $("previewStage");
    stage.innerHTML = '<iframe title="'+escapeHtml(t.title)+'" src="'+escapeHtml(t.preview)+'" loading="eager" allow="fullscreen; autoplay; picture-in-picture" referrerpolicy="no-referrer"></iframe>';
    $("openOriginal").href = t.preview;
    $("openOriginal").removeAttribute("aria-disabled");
    $("previewDownload").disabled = !t.download;
    $("downloadCurrent").disabled = !t.download;
    $("previewDownload").onclick = () => downloadOne(t);
    $("downloadCurrent").onclick = () => downloadOne(t);
    renderCards();
  };
  const syncSelection = () => {
    $("selectedCount").textContent = state.selected.size;
    $("downloadSelected").disabled = state.selected.size === 0;
    $("clearSelection").disabled = state.selected.size === 0;
    $("selectionHint").textContent = state.selected.size ? "تم تحديد "+state.selected.size+" قالب" : "اختار قالبًا للمعاينة";
  };
  const downloadOne = (t) => {
    if (!t.download) return toast("ملف التنزيل غير متاح لهذا القالب.");
    const a=document.createElement("a"); a.href=t.download; a.download=""; document.body.appendChild(a); a.click(); a.remove();
  };
  const downloadMany = async () => {
    const selected = state.templates.filter(t => state.selected.has(t.id));
    if (!selected.length) return;
    if (!window.JSZip) {
      selected.forEach((t, i) => window.setTimeout(() => downloadOne(t), i*450));
      return toast("تم بدء تنزيل الحزم المحددة كلٌ على حدة.");
    }
    const zip = new JSZip();
    $("downloadSelected").disabled = true;
    $("downloadSelected").textContent = "تجهيز الحزمة…";
    try {
      for (const t of selected) {
        const response = await fetch(t.download);
        if (!response.ok) throw new Error("Download failed: "+t.id);
        zip.file(t.slug+".zip", await response.blob());
      }
      const blob = await zip.generateAsync({type:"blob",compression:"DEFLATE",compressionOptions:{level:5}}, meta => {
        $("downloadSelected").textContent = "تجهيز "+Math.round(meta.percent)+"%";
      });
      const url=URL.createObjectURL(blob),a=document.createElement("a");
      a.href=url;a.download="Joseph-MR-selected-templates.zip";document.body.appendChild(a);a.click();a.remove();
      URL.revokeObjectURL(url);
      toast("تم تجهيز حزمة القوالب المحددة.");
    } catch (error) {
      console.error(error);
      toast("تعذر تجهيز الحزمة؛ جرّب تنزيل القوالب منفردة.");
    } finally {
      $("downloadSelected").textContent = "تحميل المحدد";
      $("downloadSelected").disabled = state.selected.size === 0;
    }
  };
  const boot = async () => {
    try {
      const response = await fetch("data/templates.json");
      if (!response.ok) throw new Error("Catalog missing");
      const data = await response.json();
      state.templates = data.templates || [];
      renderFilters(); renderCards(); syncSelection();
      $("search").addEventListener("input", e => { state.query=e.target.value.trim(); renderCards(); });
      $("sort").addEventListener("change", e => { state.sort=e.target.value; renderCards(); });
      $("selectVisible").addEventListener("click", () => { filtered().forEach(t=>state.selected.add(t.id)); syncSelection(); renderCards(); });
      $("clearSelection").addEventListener("click", () => { state.selected.clear(); syncSelection(); renderCards(); });
      $("downloadSelected").addEventListener("click", downloadMany);
      const first = state.templates[0];
      if (first) choose(first.id);
    } catch (error) {
      console.error(error);
      $("templateCount").textContent = "—";
      $("cards").innerHTML = '<div class="empty-state">ملف الفهرس غير موجود. شغّل إجراء بناء المعرض أولًا.</div>';
      toast("تعذر تحميل فهرس القوالب.");
    }
  };
  document.addEventListener("DOMContentLoaded", boot);
})();