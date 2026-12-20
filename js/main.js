// Contact form validation (Bootstrap validation classes)
var form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  var name = document.getElementById("name");
  var email = document.getElementById("email");
  var subject = document.getElementById("subject");
  var message = document.getElementById("message");
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var ok = true;

  function check(field, valid) {
    field.classList.toggle("is-invalid", !valid);
    field.classList.toggle("is-valid", valid);
    if (!valid) ok = false;
  }

  check(name, name.value.trim().length >= 3);
  check(email, emailPattern.test(email.value.trim()));
  check(subject, subject.value.trim().length >= 3);
  check(message, message.value.trim().length >= 10);

  if (ok) {
    document.getElementById("formSuccess").classList.remove("d-none");
    var body = "Name: " + name.value + "\nEmail: " + email.value + "\n\n" + message.value;
    window.location.href = "mailto:muneebhaider9363@gmail.com?subject=" +
      encodeURIComponent(subject.value) + "&body=" + encodeURIComponent(body);
    form.reset();
    form.querySelectorAll(".is-valid").forEach(function (f) { f.classList.remove("is-valid"); });
  }
});
