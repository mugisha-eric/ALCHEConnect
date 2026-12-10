(function () {
  "use strict";

  const form = document.getElementById("contactForm");
  const popup = document.getElementById("successPopup");
  const closeButton = document.getElementById("closePopup");
  const okayButton = document.getElementById("popupOkay");
  const nameInput = document.getElementById("fullName");

  if (!form || !popup || !closeButton || !okayButton) {
    console.error("Contact page: Required elements are missing.");
    return;
  }

  let previousFocus = null;

  // Open the success popup.
  function openPopup() {
    previousFocus = document.activeElement;

    popup.hidden = false;
    document.body.classList.add("popup-open");

    okayButton.focus();
  }

  // Close the popup and restore focus.
  function closePopup() {
    popup.hidden = true;
    document.body.classList.remove("popup-open");

    if (previousFocus) {
      previousFocus.focus();
    }
  }

  // Validate and handle form submission.
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    // Use the browser's built-in required and email validation.
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      form.reportValidity();
      return;
    }

    // All fields are valid.
    form.classList.add("was-validated");

    // Display the success popup.
    openPopup();

    // Reset the demo form.
    form.reset();
    form.classList.remove("was-validated");
  });

  // Close popup using its buttons.
  closeButton.addEventListener("click", closePopup);
  okayButton.addEventListener("click", closePopup);

  // Close when clicking outside the popup card.
  popup.addEventListener("click", function (event) {
    if (event.target === popup) {
      closePopup();
    }
  });

  // Close popup using Escape.
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !popup.hidden) {
      closePopup();
    }
  });

})();