// Contact form checks for the CIS124 project.
// The form doesn't keep or save any information in the browser.
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const feedback = document.getElementById("form-feedback");
  const fullName = document.getElementById("full-name");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");
  const birthday = document.getElementById("birthday");
  const message = document.getElementById("message");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirm-password");

  // Use the HTML attributes as well as JavaScript so errors appear on the page.
  form.noValidate = true;

  form.addEventListener("input", function () {
    feedback.textContent = "";
  });

  form.addEventListener("submit", function (event) {
    const errors = [];
    let firstInvalid = null;

    function error(field, text) {
      errors.push(text);
      if (!firstInvalid) firstInvalid = field;
    }

    const name = fullName.value.trim();
    if (name.length < 5 || name.length > 50) {
      error(fullName, "Full name must be between 5 and 50 characters.");
    }

    const emailValue = email.value.trim();
    const parts = emailValue.split("@");
    const validDomains = ["students.ccsnh.edu", "ccsnh.edu", "gmail.com"];
    if (!email.validity.valid || parts.length !== 2 || !parts[0] ||
        !validDomains.includes(parts[1].toLowerCase())) {
      error(email, "Email must use students.ccsnh.edu, ccsnh.edu, or gmail.com.");
    }

    if (!/^\([0-9]{3}\) [0-9]{3}-[0-9]{4}$/.test(phone.value.trim())) {
      error(phone, "Phone number must look like (603) 123-4567.");
    }

    if (!birthday.value || !birthday.validity.valid) {
      error(birthday, "Enter your birthday.");
    }

    if (!message.value.trim()) {
      error(message, "Enter a message.");
    }

    if (!password.value) {
      error(password, "Enter a test password.");
    }

    if (!confirmPassword.value || password.value !== confirmPassword.value) {
      error(confirmPassword, "Both password fields must match.");
    }

    if (errors.length) {
      event.preventDefault();
      feedback.textContent = errors.join(" ");
      firstInvalid.focus();
    } else {
      feedback.textContent = "";
    }
    // No password or form information is saved to localStorage or cookies.
    // If everything passes, the browser sends the form to the required ZyBooks URL.
  });
});
