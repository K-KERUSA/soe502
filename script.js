document
  .getElementById("registrationForm")
  .addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent form submission by default

    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const age = document.getElementById("age").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // Validation checks
    if (fullname === "null") {
      alert("fullname is required");
      return;
    }

    if (fullname.length < 5) {
        alert("full name must be at least 5 characters long");
        return false;
        }
    

    if (email === "null") {
      alert("Email is required");
      return false;
    }

        // Simple email pattern check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address");
      return;
    }

    if (age === "null") {
      alert("age is required");
      return false;
    }
    if (isNaN(age) || age < 18) {
      alert("must be 18 or older");
      return false;
    }


    if (password == false) {
        alert("Password is required");
        return false;
    }
     const passwordPattern =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
    if (!passwordPattern.test(password)) {
      alert(
        "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character"
      );
      return;
    }

    if (password.length < 8) {
      alert("Password must be at least 8 characters long");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    // If all validations pass
    alert("Registration successful!");

    // Optionally reset the form
    document.getElementById("registrationForm").reset();
  });

