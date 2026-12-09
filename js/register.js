// Register Interest form: runs the validators, shows accessible errors,
// and displays a local confirmation (nothing is sent anywhere).

$(function () {
  const $form = $("#registerForm");
  const $programme = $("#programme");
  const $year = $("#year");

  // Show or clear one field's error, and tell screen readers whether it's invalid.
  function showError($field, $errorEl, message) {
    $errorEl.text(message);
    $field.attr("aria-invalid", message ? "true" : "false");
  }

  // Each entry links a field to its validator and its error element.
  const textFields = [
    { $field: $("#fullName"),  $error: $("#fullNameError"),  validate: validateName },
    { $field: $("#email"),     $error: $("#emailError"),     validate: validateEmail },
    { $field: $("#studentId"), $error: $("#studentIdError"), validate: validateStudentId }
  ];

  // Re-check a field when the user leaves it, so they get feedback before submitting.
  textFields.forEach(function (item) {
    item.$field.on("blur", function () {
      showError(item.$field, item.$error, item.validate(item.$field.val()));
    });
  });

  // Programme data: each programme and how many years it lasts.
  const PROGRAMMES = {
    cs:  { name: "Computer Science",                    years: 4 },
    ibt: { name: "International Business Trade",        years: 4 },
    bel: { name: "Business Entrepreneurial Leadership", years: 3 },
    se:  { name: "Software Engineering",                years: 3 }
  };

  // Fill the programme dropdown from the data.
  Object.keys(PROGRAMMES).forEach(function (key) {
    $("<option>").val(key).text(PROGRAMMES[key].name).appendTo($programme);
  });

  // When the programme changes, rebuild the year options to match its length.
  $programme.on("change", function () {
    const programme = PROGRAMMES[$programme.val()];
    const previousYear = Number($year.val());

    $year.empty();

    if (!programme) {
      $("<option>").val("").text("Choose your programme first").appendTo($year);
      $year.prop("disabled", true);
      return;
    }

    $("<option>").val("").text("Choose your year").appendTo($year);
    for (let year = 1; year <= programme.years; year++) {
      $("<option>").val(year).text("Year " + year).appendTo($year);
    }
    $year.prop("disabled", false);

    // Keep the chosen year if it still exists (e.g. Year 2 stays when switching CS → SE).
    if (previousYear && previousYear <= programme.years) {
      $year.val(previousYear);
    }
  });

  $form.on("submit", function (event) {
    event.preventDefault(); // stop the page from reloading

    let firstInvalid = null;

    textFields.forEach(function (item) {
      const message = item.validate(item.$field.val());
      showError(item.$field, item.$error, message);
      if (message && !firstInvalid) firstInvalid = item.$field;
    });

    const programmeMessage = $programme.val() === "" ? "Please choose your programme." : "";
    showError($programme, $("#programmeError"), programmeMessage);
    if (programmeMessage && !firstInvalid) firstInvalid = $programme;

    const yearMessage = $year.val() === "" ? "Please choose your year of study." : "";
    showError($year, $("#yearError"), yearMessage);
    if (yearMessage && !firstInvalid) firstInvalid = $year;

    const $checked = $("input[name='interests']:checked");
    const interestsMessage = $checked.length === 0 ? "Please choose at least one interest." : "";
    $("#interestsError").text(interestsMessage);
    if (interestsMessage && !firstInvalid) firstInvalid = $("input[name='interests']").first();

    if (firstInvalid) {
      firstInvalid.trigger("focus");
      return;
    }

    // All valid: build the confirmation with .text() so user input is never treated as HTML.
    const firstName = $("#fullName").val().trim().split(" ")[0];
    const interests = $checked.map(function () {
      return $(this).parent().text().trim();
    }).get().join(", ");

    $("#confirmationText").text(
      `Thanks, ${firstName}! We've noted your interest in: ${interests}, ` +
      `as a Year ${$year.val()} ${PROGRAMMES[$programme.val()].name} student. ` +
      "This is a demo, so nothing was sent anywhere."
    );

    $form.prop("hidden", true);
    $("#confirmation").prop("hidden", false).trigger("focus");
  });
});