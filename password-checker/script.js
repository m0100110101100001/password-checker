function checkPassword() {

  const password =
    document.getElementById("password").value;

  const strengthText =
    document.getElementById("strengthText");

  const strengthBar =
    document.getElementById("strengthBar");

  let strength = 0;

  // Length Check
  if (password.length >= 8) {

    strength++;

    document.getElementById("length").innerHTML =
      "✅ At least 8 characters";

  } else {

    document.getElementById("length").innerHTML =
      "❌ At least 8 characters";
  }

  // Uppercase Check
  if (/[A-Z]/.test(password)) {

    strength++;

    document.getElementById("uppercase").innerHTML =
      "✅ Uppercase letter";

  } else {

    document.getElementById("uppercase").innerHTML =
      "❌ Uppercase letter";
  }

  // Number Check
  if (/[0-9]/.test(password)) {

    strength++;

    document.getElementById("number").innerHTML =
      "✅ Number";

  } else {

    document.getElementById("number").innerHTML =
      "❌ Number";
  }

  // Special Character Check
  if (/[@$!%*?&_#]/.test(password)) {

    strength++;

    document.getElementById("special").innerHTML =
      "✅ Special character";

  } else {

    document.getElementById("special").innerHTML =
      "❌ Special character";
  }

  // Strength Result
  if (strength === 1) {

    strengthText.innerHTML = "Weak";

    strengthBar.style.width = "25%";

    strengthBar.style.background = "red";

  }

  else if (strength === 2) {

    strengthText.innerHTML = "Medium";

    strengthBar.style.width = "50%";

    strengthBar.style.background = "orange";
  }

  else if (strength === 3) {

    strengthText.innerHTML = "Strong";

    strengthBar.style.width = "75%";

    strengthBar.style.background = "gold";
  }

  else if (strength === 4) {

    strengthText.innerHTML = "Very Strong";

    strengthBar.style.width = "100%";

    strengthBar.style.background = "green";
  }

  else {

    strengthText.innerHTML =
      "Password Strength";

    strengthBar.style.width = "0%";
  }
}
