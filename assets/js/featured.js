
document.addEventListener("DOMContentLoaded", function () {
  const container = document.getElementById("featured-activities");
  const emptyMessage = document.getElementById("featured-empty");

  if (!container || !Array.isArray(data)) {
    console.error("Featured activities: required elements or data are missing.");
    return;
  }

  // Display only the first three activities.
  const featuredActivities = data.slice(0, 3);

  if (featuredActivities.length === 0) {
    if (emptyMessage) {
      emptyMessage.hidden = false;
    }
    return;
  }

  function createActivityCard(activity) {
    const column = document.createElement("div");
    column.className = "col-md-4";

    const article = document.createElement("article");
    article.className = "feature-card h-100";

    const image = document.createElement("img");
    image.className = "feature-img";
    image.src = activity.image;
    image.alt = activity.alt || activity.heading;
    image.loading = "lazy";

    const content = document.createElement("div");
    content.className = "p-4";

    const category = document.createElement("span");
    category.className = "category-pill";
    category.textContent = activity.category;

    const heading = document.createElement("h3");
    heading.className = "card-title mt-3";
    heading.textContent = activity.heading;

    const description = document.createElement("p");
    description.className = "card-copy";
    description.textContent = activity.paragraph;

    const link = document.createElement("a");
    link.className = "text-link small";
    link.href = `details.html?id=${encodeURIComponent(activity.id)}`;
    link.append("View activity ");

    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";

    link.appendChild(arrow);

    content.append(category, heading, description, link);
    article.append(image, content);
    column.appendChild(article);

    return column;
  }

  featuredActivities.forEach(function (activity) {
    container.appendChild(createActivityCard(activity));
  });
});
