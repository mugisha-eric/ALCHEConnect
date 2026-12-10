
(function () {
    "use strict";

    const root = document.getElementById("activity-detail");
    const empty = document.getElementById("detail-empty");
    const crumb = document.getElementById("crumb-name");

    // Only these two elements are required.
    if (!root || !empty) {
        console.error("Details page: Required HTML elements are missing.");
        return;
    }

    // Check whether activity data and Shortlist are available.
    if (!Array.isArray(data) || typeof Shortlist === "undefined") {
        console.error("Details page: Data or Shortlist is unavailable.");
        root.hidden = true;
        empty.hidden = false;
        return;
    }

    // Get the activity ID from the URL.
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    // Find the selected activity.
    const activity = data.find(
        item => String(item.id) === String(id)
    );

    // Show the empty state if no matching activity exists.
    if (!activity) {
        root.hidden = true;
        empty.hidden = false;
        document.title = "Choose an activity - ALCHE Connect";
        return;
    }

    // Helper for creating safe DOM elements.
    function el(tag, className, text) {
        const node = document.createElement(tag);

        if (className) {
            node.className = className;
        }

        if (text !== undefined && text !== null) {
            node.textContent = String(text);
        }

        return node;
    }

    // Map the existing data properties.
    const name = activity.heading || "Untitled activity";
    const description = activity.paragraph || "No description available.";
    const schedule = activity.paragraph1 || "Schedule to be announced.";
    const activityLocation = activity.paragraph2 || "Location to be announced.";
    const category = activity.category || "General";

    document.title = `${name} - ALCHE Connect`;

    // Update breadcrumb only if it exists in the HTML.
    if (crumb) {
        crumb.textContent = name;
    }

    // Activity image.
    const image = el("img", "img-fluid rounded-4 mb-4");

    image.src = activity.image || "assets/img/default-activity.jpg";
    image.alt = activity.alt || name;
    image.loading = "lazy";

    // Activity heading.
    const icon = el("div", "service-icon");
    const glyph = el("i", "bi bi-activity");

    glyph.setAttribute("aria-hidden", "true");
    icon.append(glyph);

    const titles = el("div");

    titles.append(
        el("h1", "h2 mb-1", name),
        el("span", "badge text-bg-secondary", category)
    );

    const header = el(
        "header",
        "d-flex align-items-center gap-3 mb-4"
    );

    header.append(icon, titles);

    // Activity facts.
    const facts = el("dl", "detail-facts");

    facts.append(
        el("dt", "", "When"),
        el("dd", "", schedule),

        el("dt", "", "Where"),
        el("dd", "", activityLocation),

        el("dt", "", "Category"),
        el("dd", "", category)
    );

    // Description.
    const about = el("section", "mb-4");

    about.append(
        el("h2", "h4", "About this activity"),
        el("p", "", description)
    );

    // Shortlist button.
    const shortlistBtn = el("button", "btn btn-primary");
    shortlistBtn.type = "button";

    // Register interest link.
    const register = el(
        "a",
        "btn btn-outline-primary",
        "Register interest"
    );

    register.href =
        `register-interests.html?activity=${encodeURIComponent(activity.id)}`;

    // Back to Explore link.
    const back = el(
        "a",
        "btn btn-link",
        "Back to all activities"
    );

    back.href = "explore.html";

    // Actions container.
    const actions = el("div", "d-flex flex-wrap gap-2 mt-4");

    actions.append(shortlistBtn, register, back);

    // Accessible status message.
    const status = el("p", "visually-hidden");

    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");

    // Insert the activity details.
    root.replaceChildren(
        image,
        header,
        facts,
        about,
        actions,
        status
    );

    root.hidden = false;
    empty.hidden = true;

    // Synchronise the button with the shared shortlist.
    function syncButton() {
        const saved = Shortlist.has(activity.id);

        shortlistBtn.textContent = saved
            ? "Remove from shortlist"
            : "Add to shortlist";

        shortlistBtn.setAttribute(
            "aria-pressed",
            String(saved)
        );
    }

    // Add or remove the activity.
    shortlistBtn.addEventListener("click", function () {
        if (Shortlist.has(activity.id)) {
            Shortlist.remove(activity.id);
            status.textContent = `${name} removed from your shortlist.`;
        } else {
            Shortlist.add(activity.id);
            status.textContent = `${name} added to your shortlist.`;
        }

        syncButton();
    });

    // Listen for shortlist changes.
    document.addEventListener("shortlist:change", syncButton);

    // Initial button state.
    syncButton();

})(); 
