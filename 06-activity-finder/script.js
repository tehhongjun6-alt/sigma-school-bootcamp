const formTitle = document.getElementById('form-title');
const confirmPasswordContainer = document.getElementById(
  'confirm-password-container'
);
const submitButton = document.getElementById('submit');
const toggleLink = document.getElementById('toggle-link');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirm-password');
const loginPage = document.getElementById("login-page");
const dashboard = document.getElementById("dashboard");


function toggleAuth() {
  const isLoginForm = formTitle.textContent === 'Login';
  formTitle.textContent = isLoginForm ? 'Sign Up' : 'Login';
  submitButton.textContent = isLoginForm ? 'Sign Up' : 'Login';
  toggleLink.textContent = isLoginForm ? 'Login' : 'Sign Up';
  confirmPasswordContainer.style.display = isLoginForm ? 'block' : 'none';
}

const users = [
  {username:"1",
   password:"1"
  }
];

function login(username, password) {
  if (!username || !password) {
    alert('Please fill up the username and password.');
    return;
  }

  const user = users.find(
    (user) => user.username === username && user.password === password
  );
  if (user) {
    alert('Successful login!');
    showDashboard()
  } else {
    alert('User not found. U need to sign up first.');
  }
}

function signUp(username, password, confirmPassword) {
  if (!username || !password || !confirmPassword) {
    alert("Please complete all fields.");
    return;
  }

  if (password !== confirmPassword) {
    alert('Password and comfirm password need to be match.');
    return;
  }

  const existingUser = users.find((user) => user.username === username);
  if (existingUser) {
    alert("This username already exists.");
    return;
  }
  users.push({ username: username, password: password });
  alert('Sign up successful! You can now log in.');
  toggleAuth();
}

function handleSubmit() {
  const isLoginForm = formTitle.textContent === 'Login';
  const username = usernameInput.value;
  const password = passwordInput.value;
  const confirmPassword = confirmPasswordInput.value;
  if (isLoginForm) {
    login(username, password);
  } else {
    signUp(username, password, confirmPassword);
  }
}// Hide Login and display Dashboard
// 隐藏 Login，然后显示 Dashboard
function showDashboard() {
  loginPage.style.display = "none";
  dashboard.style.display = "block";
}

//============================================================================================
// Get the Activity Dashboard elements
const activityResult = document.getElementById("activity-result");
const getActivityButton = document.getElementById("get-activity");
const saveActivityButton = document.getElementById("save-activity");
const savedActivities = [];
let currentActivity="";

async function getActivity() {
  try {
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

// Get the Saved Activities HTML elements

const savedActivitiesList = document.getElementById("saved-activities-list");
const emptySavedMessage = document.getElementById("empty-saved-message");

function saveActivity() {
  // Stop if the activity was already saved
  
  if (savedActivities.includes(currentActivity)) {
    alert("This activity is already saved.");
    return;
  }

  // Save the activity inside the array
  savedActivities.push(currentActivity);

  // Create a new list item
  const listItem = document.createElement("li");
  listItem.textContent = currentActivity;

  // Display the list item
  savedActivitiesList.appendChild(listItem);

  // Hide the empty-list message
  emptySavedMessage.style.display = "none";
}