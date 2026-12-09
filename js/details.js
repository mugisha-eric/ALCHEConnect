(function () {
  const root  = document.getElementById("activity-detail");
  const empty = document.getElementById("detail-empty");
  const crumb = document.getElementById("crumb-name");

  // Validate the id before using it: digits only, otherwise treat as missing
  const raw = new URLSearchParams(location.search).get("id");
  const id = /^\d+$/.test(raw ?? "") ? Number(raw) : null;
  const activity = id === null ? undefined : activities.find(a => a.id === id);

  if (!activity) {
    root.hidden = true;
    empty.hidden = false;
    document.title = "Choose an activity - ALCHE Connect";
    return;
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  document.title = `${activity.name} - ALCHE Connect`;
  crumb.textContent = activity.name;

  // Header: icon, name, category
  const icon = el("div", "service-icon");
  const glyph = el("i", `bi ${activity.icon || "bi-star"}`);
  glyph.setAttribute("aria-hidden", "true");
  icon.append(glyph);
  const titles = el("div");
  titles.append(el("h1", "h2 mb-1", activity.name),
                el("span", "badge text-bg-secondary", activity.category));
  const header = el("header", "d-flex align-items-center gap-3 mb-4");
  header.append(icon, titles);

  // Key facts
  const facts = el("dl", "detail-facts");
  facts.append(el("dt", "", "When"),     el("dd", "", activity.schedule),
               el("dt", "", "Where"),    el("dd", "", activity.location),
               el("dt", "", "Category"), el("dd", "", activity.category));

  // Description
  const about = el("section");
  about.append(el("h2", "h4", "About this activity"), el("p", "", activity.description));

  const parts = [header, facts, about];

  // "Good to know" (only if the data has it)
  if (Array.isArray(activity.info) && activity.info.length) {
    const info = el("section");
    const list = el("ul");
    activity.info.forEach(item => list.append(el("li", "", item)));
    info.append(el("h2", "h4", "Good to know"), list);
    parts.push(info);
  }

  // Actions
  const shortlistBtn = el("button", "btn btn-primary");
  shortlistBtn.type = "button";
  const register = el("a", "btn btn-outline-primary", "Register interest");
  register.href = `register-interests.html?activity=${activity.id}`;
  const back = el("a", "btn btn-link", "Back to all activities");
  back.href = "explore.html";
  const actions = el("div", "d-flex flex-wrap gap-2 mt-4");
  actions.append(shortlistBtn, register, back);

  const status = el("p", "visually-hidden");
  status.setAttribute("role", "status");
  parts.push(actions, status);

  function syncButton() {
    shortlistBtn.textContent =
      isShortlisted(activity.id) ? "Remove from shortlist" : "Add to shortlist";
  }
  shortlistBtn.addEventListener("click", () => {
    if (isShortlisted(activity.id)) {
      removeFromShortlist(activity.id);
      status.textContent = `${activity.name} removed from your shortlist.`;
    } else {
      addToShortlist(activity.id);
      status.textContent = `${activity.name} added to your shortlist.`;
    }
  });
  document.addEventListener("shortlist:changed", syncButton);
  syncButton();

  root.replaceChildren(...parts);
})();
