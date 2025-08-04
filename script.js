function showWelcome() {
  setTimeout(() => {
    alert("🔥 Welcome to MR ANSARI FF AI Sensi Generator 🔥");
  }, 300);
}

function validateLogin() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user === "mransari" && pass === "0313") {
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("mainContent").style.display = "block";
  } else {
    alert("❌ Invalid Username or Password");
  }
}

function generateSensi() {
  const sensi = {
    "General": randomSensi(),
    "Red Dot": randomSensi(),
    "2x Scope": randomSensi(),
    "4x Scope": randomSensi(),
    "Sniper": randomSensi(),
    "Free Look": randomSensi()
  };

  let resultText = "";
  for (let key in sensi) {
    resultText += `<strong>${key}:</strong> ${sensi[key]}<br>`;
  }

  document.getElementById("sensiResult").innerHTML = resultText;
}

function randomSensi() {
  return Math.floor(Math.random() * 201); // 0 to 200
}