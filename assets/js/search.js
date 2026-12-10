const SEARCH_FIELDS = [           
  ["name", 3], ["category", 2], ["location", 1], ["schedule", 1], ["description", 1]
];
const WORD_START = "(?<![\\p{L}\\p{N}])";   // match at the start of a word only

function escapeRegex(text) {                // user text must never act as regex syntax
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function parseQuery(query) {               
  return (query.match(/"[^"]+"|\S+/g) || [])
    .map(t => t.replace(/^"|"$/g, "").trim())
    .filter(Boolean);
}

function tokenRegex(token) {
  const body = escapeRegex(token).replace(/\s+/g, "\\s+");
  return new RegExp(WORD_START + body, "iu");
}

// ---- core search ----
function scoreActivity(activity, regexes) {
  let total = 0;
  for (const rx of regexes) {
    let best = 0;
    for (const [field, weight] of SEARCH_FIELDS) {
      if (rx.test(String(activity[field] ?? ""))) best = Math.max(best, weight);
    }
    if (best === 0) return 0;              
    total += best;
  }
  return total;
}


function searchActivities(query, list) {
  const tokens = parseQuery(query);
  if (!tokens.length) return list.slice();
  const regexes = tokens.map(tokenRegex);
  return list.filter(a => scoreActivity(a, regexes) > 0);
}

// For an optional "Best match" sort option
function relevanceScore(activity, query) {
  const tokens = parseQuery(query);
  return tokens.length ? scoreActivity(activity, tokens.map(tokenRegex)) : 0;
}


function highlightInto(target, text, query) {
  target.textContent = "";
  const tokens = parseQuery(query).sort((a, b) => b.length - a.length);
  if (!tokens.length) { target.textContent = text; return; }

  const pattern = tokens.map(t => escapeRegex(t).replace(/\s+/g, "\\s+")).join("|");
  const rx = new RegExp(WORD_START + "(?:" + pattern + ")", "giu");

  let last = 0;
  for (const m of text.matchAll(rx)) {
    if (m.index > last) target.append(text.slice(last, m.index));
    const mark = document.createElement("mark");
    mark.textContent = m[0];
    target.append(mark);
    last = m.index + m[0].length;
  }
  target.append(text.slice(last));
}


function debounce(fn, ms) {
  let timer;
  return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), ms); };
}

function initLiveSearch(input, onChange, delay = 150) {
  input.addEventListener("input", debounce(() => onChange(input.value), delay));
  input.addEventListener("keydown", e => {
    if (e.key === "Escape" && input.value) { input.value = ""; onChange(""); }
  });
}
