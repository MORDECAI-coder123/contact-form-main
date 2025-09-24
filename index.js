  document.getElementById("contactForm").addEventListener("submit", function (e) {
  const firstName = document.getElementById("firstName");
  const error = document.getElementById("firstNameError");

  if (!firstName.value.trim()) {
    e.preventDefault(); // Stop form submission
    error.textContent = "This place is not filled";
    firstName.style.border = "20px solid red";
  } else {
    error.textContent = "";
    firstName.style.border = "";
  }
});
document.getElementById("contactForm").addEventListener("submit", function (e) {
  let valid = true;

  // Last Name
  const lastName = document.getElementById("lastName");
  const lastNameError = document.getElementById("lastNameError");
  if (!lastName.value.trim()) {
    lastNameError.textContent = "This place is not filled";
    lastName.style.border = "2px solid red";
    valid = false;
  } else {
    lastNameError.textContent = "";
    lastName.style.border = "";
  }

  // Email
  const email = document.getElementById("email");
  const emailError = document.getElementById("emailError");
  if (!email.value.trim()) {
    emailError.textContent = "This place is not filled";
    email.style.border = "2px solid red";
    valid = false;
  } else {
    emailError.textContent = "";
    email.style.border = "";
  }

  // Message
  const message = document.getElementById("message");
  const messageError = document.getElementById("messageError");
  if (!message.value.trim()) {
    messageError.textContent = "This place is not filled";
    message.style.border = "2px solid red";
    valid = false;
  } else {
    messageError.textContent = "";
    message.style.border = "";
  }

  if (!valid) {
    e.preventDefault(); // Stop form submission
  }
});