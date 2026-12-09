
const Shortlist = (function () {
    const KEY = "alcheShortlist";

    function getAll() {
        try {
            const saved = JSON.parse(localStorage.getItem(KEY));
            return Array.isArray(saved) ? saved : [];
        } catch (error) {
            return [];
        }
    }

    function updateCount() {
        const count = getAll().length;
        const badge = document.getElementById("shortlistCount");

        if (badge) {
            badge.textContent = count;
            badge.setAttribute(
                "aria-label",
                count + (count === 1
                    ? " shortlisted activity"
                    : " shortlisted activities")
            );
        }
    }

    function save(ids) {
        try {
            localStorage.setItem(KEY, JSON.stringify(ids));
        } catch (error) {
            console.warn("Could not save shortlist:", error);
        }

        updateCount();

        document.dispatchEvent(
            new CustomEvent("shortlist:change", {
                detail: { ids: ids }
            })
        );
    }

    function has(id) {
        return getAll().includes(id);
    }

    function add(id) {
        const ids = getAll();

        if (!ids.includes(id)) {
            ids.push(id);
            save(ids);
        }
    }

    function remove(id) {
        save(getAll().filter(savedId => savedId !== id));
    }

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
