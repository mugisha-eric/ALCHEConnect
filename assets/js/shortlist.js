
const Shortlist = (function () {
    "use strict";

    const KEY = "alcheShortlist";

    // Retrieve saved activity IDs.
    function getAll() {
        try {
            const saved = JSON.parse(localStorage.getItem(KEY));

            if (!Array.isArray(saved)) {
                return [];
            }

            // Keep valid, unique string IDs.
            return [...new Set(
                saved
                    .filter(id => typeof id === "string" && id.trim() !== "")
            )];

        } catch (error) {
            console.warn("Unable to read shortlist:", error);
            return [];
        }
    }

    // Update the shared navigation badge.
    function updateCount() {
        const badge = document.getElementById("shortlistCount");

        if (!badge) return;

        const count = getAll().length;

        badge.textContent = count;
        badge.setAttribute(
            "aria-label",
            `${count} shortlisted ${count === 1 ? "activity" : "activities"}`
        );
    }

    // Save IDs and notify other components on this page.
    function save(ids) {
        const uniqueIds = [...new Set(ids.map(String))];

        try {
            localStorage.setItem(KEY, JSON.stringify(uniqueIds));
        } catch (error) {
            console.warn("Unable to save shortlist:", error);
        }

        updateCount();

        document.dispatchEvent(
            new CustomEvent("shortlist:change", {
                detail: { ids: uniqueIds }
            })
        );
    }

    // Check whether an activity is saved.
    function has(id) {
        return getAll().includes(String(id));
    }

    // Add an activity ID.
    function add(id) {
        if (id === undefined || id === null) return;

        const activityId = String(id);
        const ids = getAll();

        if (!ids.includes(activityId)) {
            ids.push(activityId);
            save(ids);
        }
    }

    // Remove an activity ID.
    function remove(id) {
        if (id === undefined || id === null) return;

        const activityId = String(id);

        save(
            getAll().filter(savedId => savedId !== activityId)
        );
    }

    // Listen for changes made in another browser tab.
    window.addEventListener("storage", function (event) {
        if (event.key === KEY) {
            updateCount();

            document.dispatchEvent(
                new CustomEvent("shortlist:change", {
                    detail: { ids: getAll() }
                })
            );
        }
    });

    // Initialise the badge.
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", updateCount);
    } else {
        updateCount();
    }

    return {
        getAll,
        has,
        add,
        remove,
        updateCount
    };

})();
