
(function () {
    "use strict";

    const container = document.getElementById("main-activities");
    const searchInput = document.getElementById("activity-search");
    const categoryFilter = document.getElementById("category-filter");
    const sortSelect = document.getElementById("sort-activities");
    const searchForm = document.getElementById("activity-search-form");

    // Check required elements.
    if (
        !container ||
        !searchInput ||
        !categoryFilter ||
        !sortSelect ||
        !searchForm
    ) {
        console.error("Explore page: Required HTML elements are missing.");
        return;
    }

    if (!Array.isArray(data) || typeof Shortlist === "undefined") {
        console.error("Explore page: Data or Shortlist is unavailable.");
        return;
    }

    // Escape HTML before inserting activity text into generated markup.
    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[character]);
    }

    // Highlight search matches safely.
    function highlightText(value, searchTerm) {
        const escapedText = escapeHTML(value);

        if (!searchTerm) {
            return escapedText;
        }

        const escapedTerm = searchTerm.replace(
            /[.*+?^${}()|[\]\\]/g,
            "\\$&"
        );

        const pattern = new RegExp(`(${escapedTerm})`, "gi");

        return escapedText.replace(pattern, "<mark>$1</mark>");
    }

    // Update the visual and accessible state of save buttons.
    function syncSaveButtons() {
        container.querySelectorAll(".save-activity").forEach(button => {
            const saved = Shortlist.has(button.dataset.id);

            button.classList.toggle("is-saved", saved);
            button.setAttribute("aria-pressed", String(saved));

            button.setAttribute(
                "aria-label",
                `${saved ? "Remove" : "Save"} ${
                    button.dataset.title
                } ${saved ? "from" : "to"} your shortlist`
            );

            // Update the visible button title.
            button.title = saved
                ? "Remove from My Activities"
                : "Save to My Activities";
        });
    }

    // Display activity cards.
    function displayActivities(activities, searchTerm = "") {
        if (activities.length === 0) {
            container.innerHTML = `
                <div class="no-results">
                    <h3>No activities found!</h3>
                    <p>
                        We couldn't find any activities matching your search.
                        Try another keyword or category.
                    </p>
                </div>
            `;
            return;
        }

        const html = activities.map(activity => {
            const id = escapeHTML(activity.id);
            const heading = escapeHTML(activity.heading);
            const category = escapeHTML(activity.category);
            const image = escapeHTML(activity.image);
            const alt = escapeHTML(activity.alt);

            const paragraph = highlightText(
                activity.paragraph,
                searchTerm
            );

            const schedule = highlightText(
                activity.paragraph1,
                searchTerm
            );

            const location = highlightText(
                activity.paragraph2,
                searchTerm
            );

            const saved = Shortlist.has(activity.id);

            return `
                <article class="activity-card" id="${id}">
                    <div>
                        <img
                            class="coding-session-image" 
                            src="${image}"
                            alt="${alt}"
                            loading="lazy"
                        >
                    </div>

                    <div class="card-text">
                        <h3>${highlightText(activity.heading, searchTerm)}</h3>

                        <p>${paragraph}</p>

                        <div class="calendar-day">
                            <img
                                src="assets/img/calendar-icon.jpg"
                                alt=""
                                width="20"
                                height="20"
                            >
                            <p>${schedule}</p>

                            <p aria-hidden="true">&nbsp;|&nbsp;</p>

                            <img
                                src="assets/img/location-icon.jpg"
                                alt=""
                                width="20"
                                height="20"
                            >
                            <p>${location}</p>
                        </div>

                        <div class="explore-save-activity">
                            <div class="arrow">
                                <!-- Open the selected activity's details. -->
                                <a href="details.html?id=${encodeURIComponent(activity.id)}">
                                    Explore activity
                                </a>

                                <a
                                    href="details.html?id=${encodeURIComponent(activity.id)}"
                                    aria-label="View ${heading} details"
                                >
                                    &#10132;
                                </a>
                            </div>

                            <div>
                                <!-- Add or remove from My Activities. -->
                                <button
                                    type="button"
                                    class="save-activity ${saved ? "is-saved" : ""}"
                                    data-id="${id}"
                                    data-title="${heading}"
                                    aria-label="${saved ? "Remove" : "Save"} ${heading} ${saved ? "from" : "to"} your shortlist"
                                    aria-pressed="${saved}"
                                    title="${saved ? "Remove from My Activities" : "Save to My Activities"}"
                                >
                                    <img
                                        src="assets/img/save-icon.jpg"
                                        alt=""
                                        width="20"
                                    >
                                </button>
                            </div>
                        </div>
                    </div>
                </article>
            `;
        }).join("");

        container.innerHTML = html;
    }

    // Search, filter and sort activities.
    function filterActivities() {
        const searchTerm = searchInput.value
            .replace(/\s+/g, " ")
            .trim();

        const selectedCategory = categoryFilter.value;
        const selectedSort = sortSelect.value;

        const escapedTerm = searchTerm.replace(
            /[.*+?^${}()|[\]\\]/g,
            "\\$&"
        );

        const pattern = new RegExp(escapedTerm, "i");

        const filtered = data.filter(activity => {
            const searchableContent = [
                activity.heading,
                activity.paragraph,
                activity.paragraph1,
                activity.paragraph2,
                activity.category
            ].join(" ");

            const matchesCategory =
                selectedCategory === "all" ||
                activity.category === selectedCategory;

            const matchesSearch = pattern.test(searchableContent);

            return matchesCategory && matchesSearch;
        });

        const sorted = [...filtered];

        if (selectedSort === "ascending") {
            sorted.sort((a, b) =>
                a.heading.localeCompare(b.heading)
            );
        } else if (selectedSort === "descending") {
            sorted.sort((a, b) =>
                b.heading.localeCompare(a.heading)
            );
        } else if (selectedSort === "category") {
            sorted.sort((a, b) =>
                a.category.localeCompare(b.category)
            );
        }

        displayActivities(sorted, searchTerm);
    }

    // Handle save/remove button clicks.
    container.addEventListener("click", function (event) {
        const button = event.target.closest(".save-activity");

        if (!button || !container.contains(button)) return;

        const id = button.dataset.id;

        if (Shortlist.has(id)) {
            Shortlist.remove(id);
        } else {
            Shortlist.add(id);
        }

        // Update all visible save buttons.
        syncSaveButtons();
    });

    // Listen for search, filter and sort changes.
    searchInput.addEventListener("input", filterActivities);
    categoryFilter.addEventListener("change", filterActivities);
    sortSelect.addEventListener("change", filterActivities);

    searchForm.addEventListener("submit", function (event) {
        event.preventDefault();
        filterActivities();
    });

    // Synchronise buttons when another page or browser tab changes the shortlist.
    document.addEventListener("shortlist:change", syncSaveButtons);

    // Highlight the active navigation link.
    document.querySelectorAll(".highlight").forEach(link => {
        if (link.href === window.location.href) {
            link.classList.add("toggle-class");
        }
    });

    // Initial display.
    displayActivities(data);

})();
