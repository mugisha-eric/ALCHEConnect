
(function () {
    "use strict";

    const root = document.getElementById("activity-detail");
    const empty = document.getElementById("detail-empty");
    const crumb = document.getElementById("crumb-name");

    // Only these two elements are required.
    if (!root || !empty) {
        console.error("Details page: Required HTML elements are missing.");
        return;
    }

    // Check whether activity data are available.
    if (!Array.isArray(data)) {
        console.error("Details page: Data is unavailable.");
        root.hidden = true;
        empty.hidden = false;
        return;
    }

    // Get the activity ID from the URL.
    const params = new URLSearchParams(window.location.search);
    const id = params.get("activity");

    console.log("id:", id)
    
    // Find the selected activity.
    const activity = data.find(
        item => String(item.id) === String(id)
    );
    console.log("data:", data)
    console.log("activity:", activity)
    
    // Show the empty state if no matching activity exists.
    if (!activity) {
        root.hidden = true;
        empty.hidden = false;
        document.title = "Choose an activity - ALCHE Connect";
        return;
    }

    // Helper for creating safe DOM elements.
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

    // Map the existing data properties.
    const name = activity.heading || "Untitled activity";
    const description = activity.paragraph || "No description available.";
    const schedule = activity.paragraph1 || "Schedule to be announced.";
    const activityLocation = activity.paragraph2 || "Location to be announced.";
    const category = activity.category || "General";

    document.title = `${name} - ALCHE Connect`;

    // Update breadcrumb only if it exists in the HTML.
    if (crumb) {
        crumb.textContent = name;
    }

    // Activity image.
    const image = el("img", "img-fluid rounded-4 mb-4");

    image.src = activity.image || "assets/img/default-activity.jpg";
    image.alt = activity.alt || name;
    image.loading = "lazy";

    // Activity heading.
    const icon = el("div", "service-icon");
    const glyph = el("i", "bi bi-activity");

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

    // Activity facts.
    const facts = el("dl", "detail-facts");

    facts.append(
        el("dt", "", "When"),
        el("dd", "", schedule),

        el("dt", "", "Where"),
        el("dd", "", activityLocation),

        el("dt", "", "Category"),
        el("dd", "", category)
    );

    // Description.
    const about = el("section", "mb-4");

    about.append(
        el("h2", "h4", "About this activity"),
        el("p", "", description)
    );

    // Actions container.
    const actions = el("div", "d-flex flex-wrap gap-2 mt-4");

    // Accessible status message.
    const status = el("p", "visually-hidden");

    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");

    // Insert the activity details.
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

})(); 


$(function () {
    "use strict";

    // Form elements
    const $form = $("#registerForm");
    const $formContainer = $(".form-container");
    const $fullName = $("#fullName");
    const $email = $("#email");
    const $studentId = $("#studentId");
    const $programme = $("#programme");
    const $year = $("#year");
    const $interests = $("input[name='interests']");
    const $confirmation = $("#confirmation");

    // Programme information
    const PROGRAMMES = {
        cs: {
            name: "Computer Science",
            years: 4
        },
        ibt: {
            name: "International Business Trade",
            years: 4
        },
        bel: {
            name: "Business Entrepreneurial Leadership",
            years: 3
        },
        se: {
            name: "Software Engineering",
            years: 3
        }
    };

    // Validation rules
    function validateName(value) {
        const name = value.trim();

        if (!name) {
            return "Please enter your full name.";
        }

        if (name.length < 2) {
            return "Your name must contain at least 2 characters.";
        }

        if (!/^[\p{L}][\p{L}\s'-]*$/u.test(name)) {
            return "Please enter a valid name.";
        }

        return "";
    }

    function validateEmail(value) {
        const email = value.trim();

        if (!email) {
            return "Please enter your student email.";
        }

        if (!/^[a-zA-Z0-9._%+-]+@alustudent\.com$/i.test(email)) {
            return "Use your student email (e.g. firstname.lastname@alustudent.com).";
        }

        return "";
    }

    function validateStudentId(value) {
        const studentId = value.trim();

        if (!studentId) {
            return "Please enter your student ID.";
        }

        if (!/^\d{10}$/.test(studentId)) {
            return "Your student ID must contain exactly 10 digits.";
        }

        return "";
    }

    // Display or clear a field's validation error.
    function showError($field, $error, message) {
        $error.text(message);

        $field.attr("aria-invalid", message ? "true" : "false");
    }

    // Validate a single field.
    function validateField($field, $error, validator) {
        const message = validator($field.val());

        showError($field, $error, message);

        return message;
    }

    // Field validation configuration.
    const textFields = [
        {
            field: $fullName,
            error: $("#fullNameError"),
            validator: validateName
        },
        {
            field: $email,
            error: $("#emailError"),
            validator: validateEmail
        },
        {
            field: $studentId,
            error: $("#studentIdError"),
            validator: validateStudentId
        }
    ];

    // Populate programme options.
    Object.entries(PROGRAMMES).forEach(function ([key, programme]) {
        $("<option>")
            .val(key)
            .text(programme.name)
            .appendTo($programme);
    });

    // Populate year options based on the selected programme.
    $programme.on("change", function () {
        const selectedProgramme = PROGRAMMES[$programme.val()];
        const previousYear = $year.val();

        $year.empty();

        if (!selectedProgramme) {
            $year
                .append(
                    $("<option>")
                        .val("")
                        .text("Choose your programme first")
                )
                .prop("disabled", true);

            showError($year, $("#yearError"), "");
            return;
        }

        $year.append(
            $("<option>")
                .val("")
                .text("Choose your year")
        );

        for (let year = 1; year <= selectedProgramme.years; year++) {
            $year.append(
                $("<option>")
                    .val(year)
                    .text("Year " + year)
            );
        }

        $year.prop("disabled", false);

        // Preserve the year if it is valid for the new programme.
        if (previousYear && Number(previousYear) <= selectedProgramme.years) {
            $year.val(previousYear);
        }

        showError($programme, $("#programmeError"), "");
        showError($year, $("#yearError"), "");
    });

    // Validate text fields when the user leaves them.
    textFields.forEach(function (item) {
        item.field.on("blur", function () {
            validateField(
                item.field,
                item.error,
                item.validator
            );
        });

        // Clear the error once the field becomes valid.
        item.field.on("input", function () {
            if (item.field.attr("aria-invalid") === "true") {
                validateField(
                    item.field,
                    item.error,
                    item.validator
                );
            }
        });
    });

    // Clear select errors when the user makes a selection.
    $programme.add($year).on("change", function () {
        if ($(this).val()) {
            const errorId = $(this).attr("id") + "Error";
            showError($(this), $("#" + errorId), "");
        }
    });

    // Clear interest error when at least one option is selected.
    $interests.on("change", function () {
        if ($interests.is(":checked")) {
            $("#interestsError").text("");
        }
    });

    // One short confetti burst. Skipped for people who ask their device to reduce motion.
    function launchConfetti($container) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const colours = ["#009b83", "#007e6b", "#7fd6c4", "#f4b942", "#ff7a59"];
    const layer = document.createElement("div");
    layer.className = "confetti";
    layer.setAttribute("aria-hidden", "true");   // decoration only, hidden from screen readers

    for (let i = 0; i < 36; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "%";
    piece.style.background = colours[i % colours.length];
    piece.style.setProperty("--delay", Math.random() * 0.5 + "s");
    piece.style.setProperty("--dur", 1.6 + Math.random() * 1.2 + "s");
    piece.style.setProperty("--drift", Math.random() * 160 - 80 + "px");
    piece.style.setProperty("--spin", Math.random() * 720 - 360 + "deg");
    layer.appendChild(piece);
    }

    $container.append(layer);
    setTimeout(function () { layer.remove(); }, 3500);   // clean up when finished
    }

    // Form submission.
    $form.on("submit", function (event) {
        event.preventDefault();

        let firstInvalid = null;

        // Validate text fields.
        textFields.forEach(function (item) {
            const message = validateField(
                item.field,
                item.error,
                item.validator
            );

            if (message && !firstInvalid) {
                firstInvalid = item.field;
            }
        });

        // Validate programme.
        const programmeMessage = PROGRAMMES[$programme.val()]
            ? ""
            : "Please choose your programme.";

        showError(
            $programme,
            $("#programmeError"),
            programmeMessage
        );

        if (programmeMessage && !firstInvalid) {
            firstInvalid = $programme;
        }

        // Validate year.
        const selectedProgramme = PROGRAMMES[$programme.val()];

        const validYear = selectedProgramme &&
            Number.isInteger(Number($year.val())) &&
            Number($year.val()) >= 1 &&
            Number($year.val()) <= selectedProgramme.years;

        const yearMessage = validYear
            ? ""
            : "Please choose a valid year of study.";

        showError(
            $year,
            $("#yearError"),
            yearMessage
        );

        if (yearMessage && !firstInvalid) {
            firstInvalid = $year;
        }

        // Focus the first invalid field.
        if (firstInvalid) {
            firstInvalid.trigger("focus");
            return;
        }

        // Get the user's first name.
        const firstName = $fullName.val().trim().split(/\s+/)[0];

        // Build the local confirmation.
        $("#confirmationText").text(
            `Thanks, ${firstName}! Registered successfully 🥳.` +
            "This is a demo, so nothing was sent anywhere."
        );

        // Hide the form and display confirmation.
        $formContainer.prop("hidden", true);
        $confirmation.prop("hidden", false);
        launchConfetti($confirmation);

        // Move keyboard focus to the confirmation.
        $confirmation.trigger("focus");
    });

});
