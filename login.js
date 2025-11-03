function toggleForm() {
      const loginForm = document.getElementById('login-form');
      const signupForm = document.getElementById('signup-form');
      loginForm.classList.toggle('hidden');
      signupForm.classList.toggle('hidden');
    }

    function signup() {
      const name = document.getElementById('signup-name').value;
      const email = document.getElementById('signup-email').value;
      const password = document.getElementById('signup-password').value;

      if (name && email && password) {
        // تخزين البيانات في localStorage
        const user = {
          name: name,
          email: email,
          password: password
        };

        localStorage.setItem('user', JSON.stringify(user));
        alert('Sign up successful! You can now login.');
        toggleForm();
      } else {
        alert('Please fill in all fields');
      }
    }

    function login() {
      const email = document.getElementById('login-email').value;
      const password = document.getElementById('login-password').value;

      const storedUser = JSON.parse(localStorage.getItem('user'));

      if (storedUser && email === storedUser.email && password === storedUser.password) {
        alert(`Welcome, ${storedUser.name}! You are logged in.`);
        window.location.href="All Products.HTML";
      } else {
        alert('Invalid email or password.');
      }
    }