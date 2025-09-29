document.getElementById("loginForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  // Fake login check
  if (username === "admin" && password === "1234") {
    document.getElementById("message").style.color = "green";
    document.getElementById("message").textContent = "Login successful!";
  } else {
    document.getElementById("message").style.color = "red";
    document.getElementById("message").textContent = "Invalid username or password.";
  }
});
