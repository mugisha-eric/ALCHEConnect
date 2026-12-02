
let html = '';
data.forEach((activity) => {
	html += `
		<div class="activity-card">
		<div><img class="coding-session-image" src="${activity.image}" alt="${activity.alt}"></div>
		<div class="card-text">
			<h3>${activity.heading}</h3>
			<p>${activity.paragraph}</p>
			<div>
				<img src="images/calendar-icon.jpg" alt="calendar icon" width="20px" height="20px">
				<p>${activity.paragraph1}</p>
				<p> &vert; </p>
				<img src="images/location-icon.jpg" alt="location icon" width="20px" height="20px">
				<p>${activity.paragraph2}</p>
			</div>
			<div>
				<div>
					<a href="#">Explore activity <img src="images/arrow-icon.jpg" alt="save logo" width="20px"></a>
				</div>
				<div><img src="images/save-icon.jpg" alt="save icon" width="20px"></div>
			</div>
		</div>
	</div>
	`
});

document.getElementById('main-activities').innerHTML = html;