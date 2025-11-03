function signUp() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;

    if (name === "" , email === "" , password === "") {
      alert("All fields are required");
      return;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
      alert("Invalid Email");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters logn.");
      return;
    }

    let user = { name, email, password };
    localStorage.setItem("user", JSON.stringify(user));
    alert("Successfully logged in!");
  }