// Register Interest form: runs the validators, shows accessible errors,
// and displays a local confirmation (nothing is sent anywhere).

$(function () {
  const $form = $("#registerForm");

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

  $form.on("submit", function (event) {
    event.preventDefault(); // stop the page from reloading

    let firstInvalid = null;

    textFields.forEach(function (item) {
      const message = item.validate(item.$field.val());
      showError(item.$field, item.$error, message);
      if (message && !firstInvalid) firstInvalid = item.$field;
    });

    const $year = $("#year");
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
      `Thanks, ${firstName}! We've noted your interest in: ${interests}. ` +
      "This is a demo, so nothing was sent anywhere."
    );

    $form.prop("hidden", true);
    $("#confirmation").prop("hidden", false).trigger("focus");
  });
});