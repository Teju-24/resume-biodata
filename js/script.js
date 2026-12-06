/* script.js
   - jQuery: mobile menu open/close
   - Vanilla JavaScript: contact form validation */

/* ---------- jQuery: mobile navigation ---------- */
$(function () {
  $("#menu-toggle").on("click", function () {
    $("#nav-links").toggleClass("open");
  });

  $("#nav-links a").on("click", function () {
    $("#nav-links").removeClass("open");
  });
});

/* ---------- Vanilla JS: contact form validation ---------- */
(function () {
  var form = document.getElementById("contact-form");
  if (!form) return;

  var banner = document.getElementById("form-banner");

  function showError(id, message) {
    var el = document.getElementById(id);
    if (!el) return;
    el.textContent = message;
    el.style.display = message ? "block" : "none";
  }

  function isEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var message = document.getElementById("message").value.trim();
    var valid = true;

    showError("name-error", "");
    showError("email-error", "");
    showError("message-error", "");
    banner.className = "banner";
    banner.textContent = "";

    if (name.length < 2) {
      showError("name-error", "Please enter your name (at least 2 letters).");
      valid = false;
    }

    if (!isEmail(email)) {
      showError("email-error", "Please enter a valid email address.");
      valid = false;
    }

    if (message.length < 10) {
      showError("message-error", "Message should be at least 10 characters.");
      valid = false;
    }

    if (!valid) {
      banner.textContent = "Please fix the highlighted fields.";
      banner.className = "banner bad show";
      return;
    }

    form.reset();
    banner.textContent = "Thank you, " + name + ".";
    banner.className = "banner ok show";
  });
})();
