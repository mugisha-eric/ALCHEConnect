
(function () {
    "use strict";

    const root = document.getElementById("activity-detail");
    const empty = document.getElementById("detail-empty");
    const crumb = document.getElementById("crumb-name");

    // Check that the required HTML elements exist.
    if (!root || !empty || !crumb) {
        console.error("Details page: Required HTML elements are missing.");
        return;
    }

    // Get and validate the activity ID from the URL.
    const params = new URLSearchParams(window.location.search);
    const rawId = params.get("id");

    const id = /^[a-z0-9-]+$/i.test(rawId || "")
        ? rawId
        : null;

    // Find the selected activity.
    if (!Array.isArray(data)) {
        console.error("Details page: The activity data array is unavailable.");
        root.hidden = true;
        empty.hidden = false;
        return;
    }

    const activity = id === null
        ? undefined
        : data.find(item => String(item.id) === id);

    // Display the empty state if the activity does not exist.
    if (!activity) {
        root.hidden = true;
        empty.hidden = false;
        document.title = "Choose an activity - ALCHE Connect";
        return;
    }

    if (typeof Shortlist === "undefined") {
        console.error("Details page: Shortlist.js has not loaded.");
        return;
    }

    // Helper for safely creating DOM elements.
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

    // Map existing activity properties.
    const name = activity.heading || "Untitled activity";
    const description = activity.paragraph || "No description available.";
    const schedule = activity.paragraph1 || "Schedule to be announced.";
    const activityLocation = activity.paragraph2 || "Location to be announced.";
    const category = activity.category || "General";

    document.title = `${name} - ALCHE Connect`;
    crumb.textContent = name;

    // Activity image.
    const image = el("img", "img-fluid rounded-4 mb-4");

    image.src = activity.image || "img/default-activity.jpg";
    image.alt = activity.alt || name;
    image.loading = "lazy";

    // Activity heading and category.
    const icon = el("div", "service-icon");
    const glyph = el("i", "bi bi-stars");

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

    // Activity information.
    const facts = el("dl", "detail-facts");

    facts.append(
        el("dt", "", "When"),
        el("dd", "", schedule),

        el("dt", "", "Where"),
        el("dd", "", activityLocation),

        el("dt", "", "Category"),
        el("dd", "", category)
    );

    // Activity description.
    const about = el("section", "mb-4");

    about.append(
        el("h2", "h4", "About this activity"),
        el("p", "", description)
    );

    // Shortlist button.
    const shortlistBtn = el("button", "btn btn-primary");

    shortlistBtn.type = "button";
    shortlistBtn.setAttribute("aria-pressed", "false");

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

    // Group the action buttons.
    const actions = el("div", "d-flex flex-wrap gap-2 mt-4");

    actions.append(shortlistBtn, register, back);

    // Accessible status message.
    const status = el("p", "visually-hidden");

    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");

    // Display all activity details.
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

    // Synchronise the shortlist button with localStorage.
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

    // Add or remove this activity from the shortlist.
    shortlistBtn.addEventListener("click", function () {
        if (Shortlist.has(activity.id)) {
            Shortlist.remove(activity.id);

            status.textContent =
                `${name} removed from your shortlist.`;
        } else {
            Shortlist.add(activity.id);

            status.textContent =
                `${name} added to your shortlist.`;
        }

        syncButton();
    });

    // Listen for shortlist changes from other page components.
    document.addEventListener("shortlist:change", syncButton);

    // Set the initial button state.
    syncButton();

})();
