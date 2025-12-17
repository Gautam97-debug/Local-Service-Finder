document.querySelectorAll('.service-box, .provider-card').forEach(card => {
  card.addEventListener('mouseover', () => {
    card.style.transform = "scale(1.03)";
  });
  card.addEventListener('mouseout', () => {
    card.style.transform = "scale(1)";
  });
});
// USER LOGIN VALIDATION
function loginUser() {
    let user = document.getElementById("loginUser").value;
    let pass = document.getElementById("loginPass").value;

    if (user.trim() === "" || pass.trim() === "") {
        alert("Please fill all fields");
        return;
    }

    if (pass.length < 4) {
        alert("Password must be at least 4 characters");
        return;
    }

    // For demo, any login works
    localStorage.setItem("loggedInUser", user);

    alert("Login Successful!");
    window.location.href = "index.html";
}