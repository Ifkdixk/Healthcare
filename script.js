// Show welcome popup
window.addEventListener("load", () => {
  alert("👋 Welcome to King Dee Health Care+! Your health is our priority.");
});

// Appointment form validation
document.getElementById("appointmentForm").addEventListener("submit", function(event) {
  event.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let date = document.getElementById("date").value;
  let service = document.getElementById("service").value;
  let weight = document.getElementById("weight").value.trim();
  let bp = document.getElementById("bp").value.trim();
  let oxygen = document.getElementById("oxygen").value.trim();
  let message = document.getElementById("formMessage");

  if (name === "" || email === "" || date === "" || service === "" || weight === "" || bp === "" || oxygen === "") {
    message.style.color = "red";
    message.textContent = "⚠️ Please fill in all fields including weight, blood pressure, and oxygen level.";
  } else if (oxygen < 80 || oxygen > 100) {
    message.style.color = "red";
    message.textContent = "⚠️ Oxygen level must be between 80% and 100%.";
  } else {
    message.style.color = "limegreen";
    message.textContent = `✅ Appointment booked successfully at King Dee Health Care+!
    Patient: ${name}, Weight: ${weight}kg, BP: ${bp}, Oxygen: ${oxygen}%`;
    document.getElementById("appointmentForm").reset();
  }
});