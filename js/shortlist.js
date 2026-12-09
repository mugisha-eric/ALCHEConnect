// Shortlist: saves activity ids in localStorage under 'alcheShortlist'
// and keeps the nav count badge in sync. Used by Explore, Details and My Activities.

const Shortlist = (function () {
  const KEY = "alcheShortlist";

  // Read the saved list. If storage is empty, broken or blocked, start with an empty array.
  function getAll() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(saved) ? saved : [];
    } catch (error) {
      return [];
    }
  }

  function save(ids) {
    try {
      localStorage.setItem(KEY, JSON.stringify(ids));
    } catch (error) {
      // Storage can be full or blocked; the page still works, the list just won't persist.
    }
    updateCount();
    // Tell the current page the list changed (the browser's "storage" event only fires in other tabs).
    $(document).trigger("shortlist:change", [ids]);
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
    save(getAll().filter(function (savedId) { return savedId !== id; }));
  }

  // Update the badge text, and give screen readers a full sentence instead of a bare number.
  function updateCount() {
    const count = getAll().length;
    $("#shortlistCount")
      .text(count)
      .attr("aria-label", count + (count === 1 ? " shortlisted activity" : " shortlisted activities"));
  }

  // Keep the badge in sync if the shortlist changes in another tab.
  window.addEventListener("storage", function (event) {
    if (event.key === KEY) updateCount();
  });

  $(updateCount); // run once when the page loads

  return { getAll: getAll, has: has, add: add, remove: remove, updateCount: updateCount };
})();