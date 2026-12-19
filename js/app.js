const BOD_MEMBERS = [
  { id: "BOD-001", name: "Vanshika Khandelwal", role: "CEO", department: "Executive", username: "Vanshika Khandelwal CEO", password: "bizhub", status: "Active" },
  { id: "BOD-002", name: "Jitisha Golani", role: "Vice President", department: "Executive", username: "Jitisha Golani Vice President", password: "bizhub", status: "Active" },
  { id: "BOD-003", name: "Piyush Tolani", role: "Multimedia Head", department: "Multimedia", username: "Piyush Tolani Multimedia Head", password: "bizhub", status: "Active" },
  { id: "BOD-004", name: "Muskan Gangwani", role: "NEC Team Leader", department: "NEC", username: "Muskan Gangwani NEC Team Leader", password: "bizhub", status: "Active" },
  { id: "BOD-005", name: "Varun Mangwani", role: "IT Head", department: "Information Technology", username: "Varun Mangwani IT Head", password: "bizhub", status: "Active" },
  { id: "BOD-006", name: "Kavya Sharma", role: "R&D & PR Head", department: "R&D & PR", username: "Kavya Sharma R&D & PR Head", password: "bizhub", status: "Active" },
  { id: "BOD-007", name: "Iqra Bano", role: "Communication Head", department: "Communications", username: "Iqra Bano Communication Head", password: "bizhub", status: "Active" },
  { id: "BOD-008", name: "Anushka Singh", role: "MUN Secretary", department: "MUN", username: "Anushka Singh MUN Secretary", password: "bizhub", status: "Active" },
  { id: "BOD-009", name: "Krishang Dagdi", role: "Discipline Head", department: "Discipline", username: "Krishang Dagdi Discipline Head", password: "bizhub", status: "Active" },
  { id: "BOD-010", name: "Mahendra Pratap", role: "Networking Head", department: "Networking", username: "Mahendra Pratap Networking Head", password: "bizhub", status: "Active" },
  { id: "BOD-011", name: "Akshat Nahar Jain", role: "HR Head & Corporate/Sponsorship", department: "HR & Corporate", username: "Akshat Nahar Jain HR Head & Corporate/Sponsorship", password: "bizhub", status: "Active" },
  { id: "BOD-012", name: "Dr. Mrs. Tabassum Parveen", role: "Advisor / Coordinator", department: "Faculty Advisory", username: "Dr. Mrs. Tabassum Parveen Advisor / Coordinator", password: "bizhub", status: "Advisor" }
];

const SESSION_KEY = "bizhub_bod_session";
const REMEMBER_KEY = "bizhub_remember_user";

const loginView = document.getElementById("loginView");
const dashboardView = document.getElementById("dashboardView");
const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const rememberMeInput = document.getElementById("rememberMe");
const forgotBtn = document.getElementById("forgotBtn");
const logoutBtn = document.getElementById("logoutBtn");
const messageBox = document.getElementById("messageBox");

function showMessage(text, type = "error") {
  messageBox.textContent = text;
  messageBox.className = `message-box ${type}`;
}

function clearMessage() {
  messageBox.textContent = "";
  messageBox.className = "message-box";
}

function authenticateMember(userOrId, password) {
  const query = String(userOrId || "").trim().toLowerCase();
  const pass = String(password || "").trim();

  if (!query || !pass) return null;

  return (
    BOD_MEMBERS.find((member) => {
      const matchesUser =
        member.username.toLowerCase() === query ||
        member.id.toLowerCase() === query ||
        member.name.toLowerCase() === query;
      return matchesUser && member.password === pass;
    }) || null
  );
}

function renderDashboard(member) {
  document.getElementById("memberName").textContent = member.name;
  document.getElementById("memberRole").textContent = member.role;
  document.getElementById("memberDept").textContent = member.department;
  document.getElementById("memberId").textContent = member.id;
  document.getElementById("memberStatus").textContent = member.status;

  loginView.style.display = "none";
  dashboardView.style.display = "block";
}

function renderLogin() {
  dashboardView.style.display = "none";
  loginView.style.display = "block";
  passwordInput.value = "";
  clearMessage();
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  clearMessage();

  const member = authenticateMember(usernameInput.value, passwordInput.value);
  if (!member) {
    showMessage("Invalid User Name / ID or Password.", "error");
    return;
  }

  if (rememberMeInput.checked) {
    localStorage.setItem(REMEMBER_KEY, usernameInput.value.trim());
  } else {
    localStorage.removeItem(REMEMBER_KEY);
  }

  sessionStorage.setItem(SESSION_KEY, JSON.stringify(member));
  renderDashboard(member);
});

forgotBtn.addEventListener("click", () => {
  showMessage("Contact HR / Admin to reset your individual access code.", "info");
});

logoutBtn.addEventListener("click", () => {
  sessionStorage.removeItem(SESSION_KEY);
  renderLogin();
});

const savedUsername = localStorage.getItem(REMEMBER_KEY);
if (savedUsername) {
  usernameInput.value = savedUsername;
  rememberMeInput.checked = true;
}

const activeSession = sessionStorage.getItem(SESSION_KEY);
if (activeSession) {
  try {
    renderDashboard(JSON.parse(activeSession));
  } catch {
    sessionStorage.removeItem(SESSION_KEY);
  }
}