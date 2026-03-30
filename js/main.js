 const form = document.getElementById("form1");
const status = document.getElementById("status");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // Validation
  if (name === "" || email === "" || message === "") {
    status.style.color = "red";
    status.textContent = "Please fill in all fields!";
    return;
  }

  // Email validation
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    status.style.color = "red";
    status.textContent = "Please enter a valid email!";
    return;
  }

//   Simulate sending (بدل الباك اند)
  status.style.color = "blue";
  status.textContent = "Sending...";

  setTimeout(() => {
    status.style.color = "green";
    status.textContent = "Message sent successfully! ✅";

    form.reset();
  }, 1500);
});


















