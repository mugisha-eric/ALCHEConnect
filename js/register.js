
$(function () {
    "use strict";

    // Form elements
    const $form = $("#registerForm");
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

        // Validate interests.
        const $checkedInterests = $interests.filter(":checked");

        const interestsMessage = $checkedInterests.length
            ? ""
            : "Please choose at least one interest.";

        $("#interestsError").text(interestsMessage);

        if (interestsMessage && !firstInvalid) {
            firstInvalid = $interests.first();
        }

        // Focus the first invalid field.
        if (firstInvalid) {
            firstInvalid.trigger("focus");
            return;
        }

        // Get selected interests.
        const interests = $checkedInterests.map(function () {
            return $(this).parent().text().trim();
        }).get();

        // Get the user's first name.
        const firstName = $fullName.val().trim().split(/\s+/)[0];

        // Build the local confirmation.
        $("#confirmationText").text(
            `Thanks, ${firstName}! We've noted your interest in: ` +
            `${interests.join(", ")}. ` +
            `You selected Year ${$year.val()} ` +
            `${selectedProgramme.name}. ` +
            "This is a demo, so nothing was sent anywhere."
        );

        // Hide the form and display confirmation.
        $form.prop("hidden", true);
        $confirmation.prop("hidden", false);

        // Move keyboard focus to the confirmation.
        $confirmation.trigger("focus");
    });

});
