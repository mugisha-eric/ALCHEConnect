
(function () {
    "use strict";

    const container = document.getElementById("activitiesContainer");
    const emptyState = document.getElementById("emptyState");
    const statusMessage = document.getElementById("statusMessage");

    if (!container || !emptyState || !statusMessage) {
        console.error("My Activities: Required HTML elements are missing.");
        return;
    }

    if (!Array.isArray(data) || typeof Shortlist === "undefined") {
        console.error("My Activities: Data or Shortlist is unavailable.");
        return;
    }

    // Announce updates to screen readers.
    function announce(message) {
        statusMessage.textContent = message;
    }

    // Retrieve saved IDs and match them with activity objects.
    function getShortlist() {
        const savedIds = Shortlist.getAll();

        return savedIds
            .map(id => data.find(
                activity => String(activity.id) === String(id)
            ))
            .filter(Boolean);
    }

    // Update the shared navigation badge.
    function updateCount(count) {
        const badge = document.getElementById("shortlistCount");

        if (badge) {
            badge.textContent = count;
        }
    }

    // Create an activity card.
    function createActivityCard(activity) {
        const column = document.createElement("div");
        column.className = "col-lg-4 col-md-6";

        const card = document.createElement("article");
        card.className = "activity-card";

        // Image.
        const imageWrapper = document.createElement("div");
        imageWrapper.className = "activity-image";

        const image = document.createElement("img");
        image.src = activity.image || "assets/img/default-activity.jpg";
        image.alt = activity.alt || activity.heading;
        image.loading = "lazy";

        const category = document.createElement("span");
        category.className = "category-badge";
        category.textContent = activity.category || "Activity";

        imageWrapper.append(image, category);

        // Card body.
        const body = document.createElement("div");
        body.className = "activity-body";

        const title = document.createElement("h3");
        title.className = "activity-title";
        title.textContent = activity.heading;

        const description = document.createElement("p");
        description.className = "activity-description";
        description.textContent =
            activity.paragraph || "Discover this campus opportunity.";

        // Schedule.
        const meta = document.createElement("div");
        meta.className = "activity-meta";

        const dateItem = document.createElement("div");
        dateItem.className = "meta-item";

        const dateIcon = document.createElement("span");
        dateIcon.className = "meta-icon";
        dateIcon.setAttribute("aria-hidden", "true");
        dateIcon.textContent = "◷";

        const dateText = document.createElement("span");
        dateText.textContent =
            activity.paragraph1 || "Date to be announced";

        dateItem.append(dateIcon, dateText);

        // Location.
        const locationItem = document.createElement("div");
        locationItem.className = "meta-item";

        const locationIcon = document.createElement("span");
        locationIcon.className = "meta-icon";
        locationIcon.setAttribute("aria-hidden", "true");
        locationIcon.textContent = "⌖";

        const locationText = document.createElement("span");
        locationText.textContent =
            activity.paragraph2 || "Campus location";

        locationItem.append(locationIcon, locationText);

        meta.append(dateItem, locationItem);

        // Actions.
        const actions = document.createElement("div");
        actions.className = "card-actions";

        const detailsLink = document.createElement("a");
        detailsLink.href =
            `details.html?id=${encodeURIComponent(activity.id)}`;
        detailsLink.className = "btn-primary-custom";
        detailsLink.textContent = "View Details";

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "btn-remove remove-activity";
        removeButton.dataset.id = activity.id;
        removeButton.textContent = "Remove ♡";
        removeButton.setAttribute(
            "aria-label",
            `Remove ${activity.heading} from shortlist`
        );

        actions.append(detailsLink, removeButton);

        body.append(title, description, meta, actions);
        card.append(imageWrapper, body);
        column.append(card);

        return column;
    }

    // Render all saved activities.
    function renderActivities() {
        const activities = getShortlist();

        container.replaceChildren();

        updateCount(activities.length);

        if (activities.length === 0) {
            emptyState.classList.remove("d-none");
            return;
        }

        emptyState.classList.add("d-none");

        activities.forEach(activity => {
            container.appendChild(createActivityCard(activity));
        });
    }

    // Remove an activity from the shortlist.
    container.addEventListener("click", function (event) {
        const button = event.target.closest(".remove-activity");

        if (!button) return;

        const id = button.dataset.id;

        Shortlist.remove(id);

        announce("Activity removed from your shortlist.");
    });

    // Update this page when the shortlist changes.
    document.addEventListener("shortlist:change", renderActivities);

    // Initial display.
    renderActivities();

})();
