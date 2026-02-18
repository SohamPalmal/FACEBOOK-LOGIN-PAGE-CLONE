function login() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const message = document.getElementById("message");

  if (email === "" || password === "") {
    message.textContent = "Please fill in all fields.";
    return;
  }

  message.style.color = "green";
  message.textContent = "Login successful (demo only)";
}
