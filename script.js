// Get the Login and Sign Up HTML elements
const formTitle = document.getElementById("form-title");
const confirmPasswordContainer = document.getElementById("confirm-password-container");
const submitButton = document.getElementById("submit");
const toggleLink = document.getElementById("toggle-link");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirm-password");

// Get the Login page and Dashboard
const loginPage = document.getElementById("login-page");
const dashboard = document.getElementById("dashboard");

// Store registered users
const users = [
  {username:"1",
  password:"1"
  }
];

function toggleAuth() {
  const isLoginForm = formTitle.textContent === "Login";

  formTitle.textContent = isLoginForm ? "Sign Up" : "Login";
  submitButton.textContent = isLoginForm ? "Sign Up" : "Login";
  toggleLink.textContent = isLoginForm ? "Login" : "Sign Up";
  confirmPasswordContainer.style.display = isLoginForm ? "block" : "none";
}

// Hide Login and display Dashboard
function showDashboard() {
  loginPage.style.display = "none";
  dashboard.style.display = "block";
}

// Check the username and password
function login(username, password) {
  // Stop when the fields are empty
  if (!username || !password) {
    alert("Please enter a username and password.");
    return;
  }
  // Find a matching user
  const user = users.find((user) => user.username === username && user.password === password);
  // Stop when the user does not exist
  if (!user) {
    alert("User not found. You need to sign up first.");
    return;
  }
  // Login successfully and display the Dashboard
  alert("Successful login!");
  showDashboard();
}

// Create a new user account
function signUp(username, password, confirmPassword) {
  // Stop when any field is empty
  if (!username || !password || !confirmPassword) {
    alert("Please complete all fields.");
    return;
  }

  // Check whether both passwords match
  if (password !== confirmPassword) {
    alert("Password and confirm password must match.");
    return;
  }
  // Add the new user to the users array
  users.push({ username: username, password: password });

  // Return to the Login form
  alert("Sign up successful! You can now log in.");
  toggleAuth();
}
// Run Login or Sign Up when the button is clicked
function handleSubmit() {
  const isLoginForm = formTitle.textContent === "Login";
  const username = usernameInput.value;
  const password = passwordInput.value;
  const confirmPassword = confirmPasswordInput.value;

  if (isLoginForm) {
    login(username, password);
  } else {
    signUp(username, password, confirmPassword);
  }
}



// Get the Activity Dashboard HTML elements

const activityResult = document.getElementById("activity-result");
const saveActivityButton = document.getElementById("save-activity");
const savedActivitiesList = document.getElementById("saved-activities-list");
const emptySavedMessage = document.getElementById("empty-saved-message");

// Store the current activity and saved activities

let currentActivity = "";
const savedActivities = [];
// Request and display a random activity
async function getActivity() {
  try {
    // Send a GET request to the API
    const response = await fetch("https://random-activity-sigmo.vercel.app/api/random");

    if (!response.ok) {
      throw new Error("Unable to fetch activity.");
    }
    const json = await response.json();
    currentActivity = json.activity;
    activityResult.textContent = currentActivity;
    saveActivityButton.disabled = false;
    
  } catch (error) {
  activityResult.textContent = "Unable to load an activity. Please try again.";
   saveActivityButton.disabled = true;
   console.error("Error:", error);
  }
}


function saveActivity() {

  // Prevent duplicate activities
  if (savedActivities.includes(currentActivity)) {
    alert("This activity is already saved.");
    return;
  }


  savedActivities.push(currentActivity);

  // Create a new list item
  const listItem = document.createElement("li");
  listItem.textContent = currentActivity;
  savedActivitiesList.appendChild(listItem);
  emptySavedMessage.style.display = "none";
  alert("Activity saved successfully.");
}