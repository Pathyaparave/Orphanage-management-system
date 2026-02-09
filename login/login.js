// script.js
function handleLogin(event) {
    event.preventDefault(); // Prevent form submission
    const popup = document.getElementById('popup');
    popup.style.display = 'flex'; // Show the popup
  }
  
  function handleRegister() {
    alert('Redirecting to registration page.');
    // Add redirection logic here if needed
  }
  
  function closePopup() {
    const popup = document.getElementById('popup');
    popup.style.display = 'none'; // Hide the popup
    document.getElementById('login-form').reset(); // Reset the form
  }
  