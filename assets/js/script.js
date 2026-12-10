
const links = document.querySelectorAll('.highlight');

links.forEach(link => {
	if (link.href === window.location.href) {
		link.classList.add('toggle-class');
	}
});

function displayActivities(activities, searchTerm='') {
	let html = '';
	if (activities.length === 0) {
	document.getElementById('main-activities').innerHTML = `
		<div class="no-results">
			<h3>No activities found!</h3>
			<p>We couldn't find any activities matching your search. 
			Try another keyword or category.</p>
		</div>
	`;
	return;
	}
  activities.forEach((activity) => {

		html += `
			<div class="activity-card" id="${activity.id}">
			<div><img class="coding-session-image" src="${activity.image}" alt="${activity.alt}"></div>
			<div class="card-text">
				<h3>${highlightText(activity.heading, searchTerm)}</h3>
				<p>${highlightText(activity.paragraph, searchTerm)}</p>
				<div class="calendar-day">
					<img src="assets/img/calendar-icon.jpg" alt="calendar icon" width="20px" height="20px">
					<p>&nbsp;${highlightText(activity.paragraph1, searchTerm)}</p>
					<p>&nbsp;&vert;&nbsp;</p>
					<img src="assets/img/location-icon.jpg" alt="location icon" width="20px" height="20px">
					<p>&nbsp;${highlightText(activity.paragraph2, searchTerm)}</p>
				</div>
				<div class="explore-save-activity">
					<div class="arrow">
						<a href="details.html?id=${encodeURIComponent(activity.id)}">
							Explore activity
						</a>

						<a
							href="details.html?id=${encodeURIComponent(activity.id)}"
							aria-label="View ${activity.heading} details">
							&#10132;
						</a>
					</div>
					<div>
						<button
							type="button"
							class="save-activity"
							data-activity="${activity.heading}"
							aria-label="Save ${activity.heading}">
							<img src="assets/img/save-icon.jpg" alt="" width="20">
						</button>
					</div>
				</div>
			</div>
		</div>
	`
	});
	document.getElementById('main-activities').innerHTML = html;
}
displayActivities(data);

let searchInput = document.getElementById('activity-search');
let category = document.getElementById('category-filter');
let sortActivities = document.getElementById('sort-activities');


function filterActivities() {
	let searchTerm = searchInput.value.replace(/\s+/g, ' ').trim();;
	let selectedCategory = category.value;
	let selectedSort = sortActivities.value;

	let escapedWord = searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
	let pattern = new RegExp(escapedWord, 'i');
	let filteredActivities = data.filter(activity => {

		let searchableContent = [
			activity.heading,
			activity.paragraph,
			activity.paragraph1,
			activity.paragraph2,
			activity.category
		].join(' ');

		let matchesCategory = selectedCategory === 'all' ||
			activity.category === selectedCategory;

		let matchesSearch = pattern.test(searchableContent);

		return matchesCategory && matchesSearch;
	});

	let sortedActivities = [...filteredActivities];

	if (selectedSort === 'ascending') {
		sortedActivities.sort((a, b) =>
			a.heading.localeCompare(b.heading)
		);
	}
	else if (selectedSort === 'descending') {
		sortedActivities.sort((a, b) =>
			b.heading.localeCompare(a.heading)
		);
	}
	else if (selectedSort === 'category') {
		sortedActivities.sort((a, b) =>
			a.category.localeCompare(b.category)
		);
	}

	displayActivities(sortedActivities, searchTerm);
}


searchInput.addEventListener('input', filterActivities);
category.addEventListener('change', filterActivities);
sortActivities.addEventListener('change', filterActivities);

function highlightText(text, searchTerm) {
	let escapedHTML = text.replace(/[&<>"']/g, character => {
		return {
			'&': '&amp;',
			'<': '&lt;',
			'>': '&gt;',
			'"': '&quot;',
			"'": '&#39;'
		}[character];
	});

	if (!searchTerm) {
		return escapedHTML;
	}

	let escapedWord = searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

	let pattern = new RegExp(`(${escapedWord})`, 'gi');

	return escapedHTML.replace(pattern, '<mark>$1</mark>');
}

let searchForm = document.getElementById('activity-search-form');

searchForm.addEventListener('submit', (event) => {
	event.preventDefault();
	filterActivities();
});
let activitiesContainer = document.getElementById('main-activities');

activitiesContainer.addEventListener('click', (event) => {
    let saveButton = event.target.closest('.save-activity');
	localStorage.setItem(
    'savedActivities',
    JSON.stringify(savedActivities)
	);
	updateSavedCount();

    if (!saveButton) {
        return;
    }

    let activityHeading = saveButton.dataset.activity;

    let activity = data.find(activity =>
        activity.heading === activityHeading
    );

    let alreadySaved = savedActivities.some(activity =>
        activity.heading === activityHeading
    );

    if (alreadySaved) {
        savedActivities = savedActivities.filter(activity =>
            activity.heading !== activityHeading
        );
    } else {
        savedActivities.push(activity);
    }

    localStorage.setItem(
        'savedActivities',
        JSON.stringify(savedActivities)
    );

    saveButton.classList.toggle('is-saved', !alreadySaved);
    saveButton.setAttribute('aria-pressed', String(!alreadySaved));
	updateSavedCount();
});
function updateSavedCount() {
    let savedCount = document.getElementById('saved-count');

    if (savedCount) {
        savedCount.textContent = savedActivities.length;
    }
}
let savedActivities = JSON.parse(
    localStorage.getItem('savedActivities')
) || [];
updateSavedCount();