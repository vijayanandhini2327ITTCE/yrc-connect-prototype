// -------------------------------
// Handle Login
// -------------------------------
let loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function(e) {
    e.preventDefault();

    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    if (username === "" || password === "") {
      alert("Please fill in both fields.");
      return;
    }

    if (username === "admin" && password === "admin123") {
      alert("Admin Login Successful!");
      window.location.href = "admin-dashboard.html"; 
    } else if (username === "volunteer" && password === "vol123") {
      alert("Volunteer Login Successful!");
      window.location.href = "volunteer-dashboard.html";
    } else {
      alert("Invalid Credentials. Try admin/admin123 or volunteer/vol123.");
    }
  });
}

// -------------------------------
// Role Selection (optional shortcut buttons)
// -------------------------------
function selectRole(role) {
  if (role === "volunteer") {
    window.location.href = "volunteer-dashboard.html";
  } else if (role === "admin") {
    window.location.href = "admin-dashboard.html";
  }
}

// -------------------------------
// LocalStorage Utils
// -------------------------------
const volunteersKey = "yrc_volunteers";
const eventsKey = "yrc_events";

function loadData(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}
function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// -------------------------------
// Volunteer Management
// -------------------------------
function addVolunteer(event) {
  event.preventDefault();

  let name = document.getElementById("volName").value;
  let email = document.getElementById("volEmail").value;

  if (!name || !email) {
    alert("Please fill in all fields.");
    return;
  }

  let volunteers = loadData(volunteersKey);
  volunteers.push({ name, email });
  saveData(volunteersKey, volunteers);

  document.getElementById("volForm").reset();
  displayVolunteers();
}

function displayVolunteers() {
  let volunteers = loadData(volunteersKey);
  let list = document.getElementById("volList");
  if (!list) return;

  list.innerHTML = "";
  volunteers.forEach((v, index) => {
    let row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${v.name}</td>
      <td>${v.email}</td>
      <td><button onclick="removeVolunteer(${index})">Remove</button></td>
    `;
    list.appendChild(row);
  });
}

function removeVolunteer(index) {
  let volunteers = loadData(volunteersKey);
  volunteers.splice(index, 1);
  saveData(volunteersKey, volunteers);
  displayVolunteers();
}

// -------------------------------
// Event Registration
// -------------------------------
function registerEvent(event) {
  event.preventDefault();

  let eventName = document.getElementById("eventName").value;
  let volunteerName = document.getElementById("participantName").value;

  if (!eventName || !volunteerName) {
    alert("Please fill in all fields.");
    return;
  }

  let events = loadData(eventsKey);
  events.push({ eventName, volunteerName });
  saveData(eventsKey, events);

  document.getElementById("eventForm").reset();
  displayRegistrations();
}

function displayRegistrations() {
  let events = loadData(eventsKey);
  let list = document.getElementById("eventList");
  if (!list) return;

  list.innerHTML = "";
  events.forEach((e, index) => {
    let row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${e.eventName}</td>
      <td>${e.volunteerName}</td>
    `;
    list.appendChild(row);
  });
}

// -------------------------------
// Feedback
// -------------------------------
function submitFeedback(event) {
  event.preventDefault();

  let name = document.getElementById("fbName").value;
  let msg = document.getElementById("fbMsg").value;

  if (!name || !msg) {
    alert("Please fill in all fields.");
    return;
  }

  alert("Thank you for your feedback, " + name + "!");
  document.getElementById("feedbackForm").reset();
}

// -------------------------------
// Logout
// -------------------------------
function logout() {
  localStorage.removeItem("isLoggedIn");
  alert("Logged out successfully!");
  window.location.href = "index.html";
}

// -------------------------------
// Page Initialization
// -------------------------------
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("volList")) displayVolunteers();
  if (document.getElementById("eventList")) displayRegistrations();
});
