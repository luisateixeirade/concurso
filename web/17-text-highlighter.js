/* Ferramenta global de marcação de trechos — funciona nas páginas públicas do site.
 * As marcações são privadas e ficam no localStorage deste navegador/dispositivo.
 */
(() => {
  "use strict";
  const STORAGE = "concursos-highlights-v1";
  const COLORS = [
    { id: "yellow", label: "Amarelo", color: "#ffe66d" },
    { id: "green", label: "Verde", color: "#b7efc5" },
    { id: "blue", label: "Azul", color: "#b9ddff" },
    { id: "pink", label: "Rosa", color: "#ffc4dc" }
  ];
  const pageKey = () => location.pathname + location.hash;
  let savedRange = null;
  let toolbar = null;
  let status = null;
  let restoreQueued = false;

  const readAll = () => {
    try {
      const data = JSON.parse(localStorage.getItem(STORAGE) || "{}");
      return data && typeof data === "object" ? data : {};
    } catch (_) { return {}; }
  };
  const writeAll = data => {
    try { localStorage.setItem(STORAGE, JSON.stringify(data)); return true; }
    catch (_) { announce("Não foi possível salvar. Verifique o espaço disponível no navegador."); return false; }
  };
  const announce = message => {
    if (status) status.textContent = message;
  };
  const root = () => document.body;
  const ignored = node => {
    const el = node.parentElement;
    return !el || !!el.closest("script,style,noscript,textarea,input,select,button,[contenteditable=true],#study-highlight-tools");
  };
  const textNodes = () => {
    const walker = document.createTreeWalker(root(), NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim() || ignored(node)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    return nodes;
  };
  const snapshot = range => {
    const nodes = textNodes();
    let full = "", start = -1, end = -1, offset = 0;
    for (const node of nodes) {
      const value = node.nodeValue;
      if (node === range.startContainer) start = offset + range.startOffset;
      if (node === range.endContainer) end = offset + range.endOffset;
      full += value;
      offset += value.length;
    }
    if (start < 0 || end <= start) return null;
    return { quote: full.slice(start, end), prefix: full.slice(Math.max(0, start - 48), start), suffix: full.slice(end, end + 48) };
  };
  const locate = record => {
    const nodes = textNodes();
    const starts = [];
    let text = "", offset = 0;
    for (const node of nodes) { starts.push({ node, start: offset, end: offset + node.nodeValue.length }); text += node.nodeValue; offset += node.nodeValue.length; }
    let at = -1, from = 0;
    while ((from = text.indexOf(record.quote, from)) !== -1) {
      const before = text.slice(Math.max(0, from - record.prefix.length), from);
      const after = text.slice(from + record.quote.length, from + record.quote.length + record.suffix.length);
      if ((!record.prefix || before.endsWith(record.prefix)) && (!record.suffix || after.startsWith(record.suffix))) { at = from; break; }
      from += 1;
    }
    if (at < 0) return null;
    const point = absolute => {
      const item = starts.find(x => absolute >= x.start && absolute <= x.end) || starts[starts.length - 1];
      return item ? { node: item.node, offset: Math.min(item.node.nodeValue.length, absolute - item.start) } : null;
    };
    const a = point(at), b = point(at + record.quote.length);
    if (!a || !b) return null;
    const range = document.createRange();
    range.setStart(a.node, a.offset); range.setEnd(b.node, b.offset);
    return range;
  };
  const wrap = (range, color, id) => {
    const mark = document.createElement("mark");
    mark.className = "study-highlight";
    mark.dataset.highlightId = id || "";
    mark.dataset.highlightColor = color || "yellow";
    mark.style.backgroundColor = COLORS.find(c => c.id === mark.dataset.highlightColor)?.color || COLORS[0].color;
    mark.style.color = "#242018";
    mark.style.borderRadius = ".16em";
    mark.style.padding = "0 .04em";
    try { mark.appendChild(range.extractContents()); range.insertNode(mark); return mark; }
    catch (_) { return null; }
  };
  const saveCurrent = (record, color) => {
    const data = readAll(), key = pageKey();
    data[key] = Array.isArray(data[key]) ? data[key] : [];
    const id = (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(36).slice(2));
    data[key].push({ ...record, color, id });
    return writeAll(data) ? id : null;
  };
  const applyHighlight = color => {
    if (!savedRange || savedRange.collapsed) return;
    const record = snapshot(savedRange);
    if (!record || !record.quote.trim()) { announce("Selecione um trecho de texto para destacar."); return; }
    const id = saveCurrent(record, color);
    if (!id) return;
    const mark = wrap(savedRange, color, id);
    if (!mark) { announce("Não foi possível aplicar a marcação neste trecho."); return; }
    savedRange = null;
    window.getSelection()?.removeAllRanges();
    announce("Destaque salvo neste navegador.");
    hideToolbar();
  };
  const removeSelected = () => {
    const selection = window.getSelection();
    const mark = selection?.anchorNode?.parentElement?.closest("mark.study-highlight")
      || selection?.focusNode?.parentElement?.closest("mark.study-highlight");
    if (!mark) { announce("Selecione um trecho já destacado para removê-lo."); return; }
    const id = mark.dataset.highlightId;
    const data = readAll(), key = pageKey();
    data[key] = (data[key] || []).filter(item => item.id !== id);
    writeAll(data);
    const parent = mark.parentNode;
    while (mark.firstChild) parent.insertBefore(mark.firstChild, mark);
    mark.remove(); parent.normalize();
    announce("Destaque removido.");
  };
  const clearPage = () => {
    const data = readAll(), key = pageKey(), count = (data[key] || []).length;
    if (!count) { announce("Não há destaques salvos nesta página."); return; }
    if (!window.confirm("Remover todos os destaques desta página?")) return;
    delete data[key]; writeAll(data);
    document.querySelectorAll("mark.study-highlight").forEach(mark => {
      const parent = mark.parentNode;
      while (mark.firstChild) parent.insertBefore(mark.firstChild, mark);
      mark.remove(); parent.normalize();
    });
    announce("Destaques desta página removidos.");
  };
  const hideToolbar = () => { if (toolbar) toolbar.hidden = true; };
  const makeButton = (label, title, action, className = "") => {
    const button = document.createElement("button");
    button.type = "button"; button.textContent = label; button.title = title;
    button.className = "study-highlight-tools__button " + className;
    button.addEventListener("mousedown", event => event.preventDefault());
    button.addEventListener("click", action);
    return button;
  };
  const buildToolbar = () => {
    if (toolbar) return;
    const style = document.createElement("style");
    style.textContent = `
      #study-highlight-tools{position:fixed;z-index:10050;left:50%;bottom:22px;transform:translateX(-50%);display:flex;align-items:center;gap:7px;flex-wrap:wrap;max-width:calc(100vw - 24px);padding:10px 12px;background:var(--surface-raised,#202020);color:var(--text,#fff);border:1px solid var(--accent-blue,#f59e0b);border-radius:12px;box-shadow:0 8px 32px #0005;font:13px/1.3 Archivo,Arial,sans-serif}
      #study-highlight-tools[hidden]{display:none}#study-highlight-tools .study-highlight-tools__label{font-weight:700;margin:0 3px}
      #study-highlight-tools button{font:inherit;cursor:pointer;border:1px solid color-mix(in srgb,currentColor 25%,transparent);border-radius:7px;padding:7px 9px;background:transparent;color:inherit}
      #study-highlight-tools button:focus-visible{outline:2px solid var(--accent-blue,#f59e0b);outline-offset:2px}
      #study-highlight-tools .study-highlight-tools__swatch{width:25px;height:25px;padding:0;border:2px solid #0002}
      #study-highlight-tools .study-highlight-tools__status{flex-basis:100%;font-size:11px;color:var(--muted,#aaa);min-height:1em}
      mark.study-highlight{color:#242018!important;border-radius:.16em;padding:0 .04em;box-decoration-break:clone;-webkit-box-decoration-break:clone}
      @media(max-width:520px){#study-highlight-tools{bottom:12px;gap:5px;padding:8px}#study-highlight-tools .study-highlight-tools__label{display:none}}
    `;
    document.head.appendChild(style);
    toolbar = document.createElement("div");
    toolbar.id = "study-highlight-tools"; toolbar.hidden = true;
    toolbar.setAttribute("role", "group"); toolbar.setAttribute("aria-label", "Ferramenta de destaque de texto");
    const label = document.createElement("span"); label.className = "study-highlight-tools__label"; label.textContent = "Destacar:";
    toolbar.appendChild(label);
    COLORS.forEach(color => {
      const button = makeButton("", "Destacar em " + color.label.toLowerCase(), () => applyHighlight(color.id), "study-highlight-tools__swatch");
      button.style.background = color.color; button.setAttribute("aria-label", color.label);
      toolbar.appendChild(button);
    });
    toolbar.appendChild(makeButton("Remover", "Remover o destaque selecionado", removeSelected));
    toolbar.appendChild(makeButton("Limpar página", "Remover todos os destaques desta página", clearPage));
    status = document.createElement("span"); status.className = "study-highlight-tools__status"; status.setAttribute("aria-live", "polite");
    toolbar.appendChild(status); document.body.appendChild(toolbar);
  };
  const restore = () => {
    const data = readAll(), records = data[pageKey()] || [];
    if (!records.length) return;
    records.forEach(record => {
      if (!record || !record.quote) return;
      const range = locate(record);
      if (range && !range.collapsed) wrap(range, record.color, record.id);
    });
  };
  const queueRestore = () => {
    if (restoreQueued) return;
    restoreQueued = true;
    requestAnimationFrame(() => { restoreQueued = false; restore(); });
  };
  const onSelection = () => {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed || !selection.toString().trim()) { hideToolbar(); return; }
    const range = selection.getRangeAt(0);
    if (toolbar?.contains(range.commonAncestorContainer)) return;
    savedRange = range.cloneRange();
    buildToolbar(); toolbar.hidden = false;
  };
  document.addEventListener("mouseup", onSelection);
  document.addEventListener("keyup", event => { if (["Shift","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(event.key)) onSelection(); });
  document.addEventListener("mousedown", event => { if (toolbar && !toolbar.contains(event.target)) setTimeout(() => { if (!window.getSelection()?.toString().trim()) hideToolbar(); }, 0); });
  window.addEventListener("hashchange", () => { savedRange = null; hideToolbar(); queueRestore(); });
  const observer = new MutationObserver(() => {
    if (!document.querySelector("mark.study-highlight") && (readAll()[pageKey()] || []).length) queueRestore();
  });
  observer.observe(document.body, { childList: true, subtree: true });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", queueRestore, { once: true });
  else queueRestore();
})();
