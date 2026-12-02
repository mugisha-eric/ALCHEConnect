
let html = '';
data.forEach((activity) => {
	html += `
		<div class="activity-card">
		<div><img class="coding-session-image" src="${activity.image}" alt="${activity.alt}"></div>
		<div class="card-text">
			<h3>${activity.heading}</h3>
			<p>${activity.paragraph}</p>
			<div class="calendar-day">
				<img src="images/calendar-icon.jpg" alt="calendar icon" width="20px" height="20px">
				<p>&nbsp;${activity.paragraph1}</p>
				<p>&nbsp;&vert;&nbsp;</p>
				<img src="images/location-icon.jpg" alt="location icon" width="20px" height="20px">
				<p>&nbsp;${activity.paragraph2}</p>
			</div>
			<div class="explore-save-activity">
				<div class="arrow">
					<a href="#">Explore activity</a>
					<a style="text-decoration: none; margin-left: 5px;" href="#">&#10132;</a>
				</div>
				<div><img src="images/save-icon.jpg" alt="save icon" width="20px"></div>
			</div>
		</div>
	</div>
	`
});

document.getElementById('main-activities').innerHTML = html;

const links = document.querySelectorAll('.highlight');

links.forEach(link => {
	if (link.href === window.location.href) {
		link.classList.add('toggle-class');
	}
});