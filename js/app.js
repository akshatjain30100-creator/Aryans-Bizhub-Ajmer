const BOD_MEMBERS = [
  { id: "BOD-001", name: "Vanshika Khandelwal", role: "CEO", department: "Executive", username: "Vanshika Khandelwal CEO", password: "bizhubceo2026", status: "Active" },
  { id: "BOD-002", name: "Jitisha Golani", role: "Vice President", department: "Executive", username: "Jitisha Golani Vice President", password: "bizhubvp2026", status: "Active" },
  { id: "BOD-003", name: "Akshat Nahar Jain", role: "HR Head & Corporate", department: "HR & Corporate", username: "Akshat Nahar Jain HR Head", password: "bizhubhr2026", status: "Active" },
  { id: "BOD-004", name: "Anushka Singh", role: "MUN Secretary", department: "MUN", username: "Anushka Singh MUN Secretary", password: "bizhubmun2026", status: "Active" },
  { id: "BOD-005", name: "Varun Mangwani", role: "IT Head", department: "Information Technology", username: "Varun Mangwani IT Head", password: "bizhubit2026", status: "Active" },
  { id: "BOD-006", name: "Kavya Sharma", role: "R&D & PR Head", department: "R&D & PR", username: "Kavya Sharma R&D & PR Head", password: "bizhubrp2026", status: "Active" },
  { id: "BOD-007", name: "Iqra Bano", role: "Communication Head", department: "Communications", username: "Iqra Bano Communication Head", password: "bizhubcom2026", status: "Active" },
  { id: "BOD-008", name: "Muskan Gangwani", role: "Operations Head", department: "NEC", username: "Muskan Gangwani Operations Head", password: "bizhubop2026", status: "Active" },
  { id: "BOD-009", name: "Krishang Dagdi", role: "Discipline Head", department: "Discipline", username: "Krishang Dagdi Discipline Head", password: "bizhubdp2026", status: "Active" },
  { id: "BOD-010", name: "Mahendra Pratap", role: "Networking Head", department: "Networking", username: "Mahendra Pratap Networking Head", password: "bizhubnw2026", status: "Active" },
  { id: "BOD-011", name: "Piyush Tolani", role: "Multimedia Head", department: "Multimedia", username: "Piyush Tolani Multimedia Head", password: "bizhubmm2026", status: "Active" },
  { id: "BOD-012", name: "Dr. Mrs. Tabassum Parveen", role: "Advisor / Coordinator", department: "Faculty Advisory", username: "Dr. Mrs. Tabassum Parveen Advisor / Coordinator", password: "bizhubcr", status: "Advisor" }
];

const SESSION_KEY = "bizhub_bod_session";
const REMEMBER_KEY = "bizhub_remember_user";

const loginView = document.getElementById("loginView");
const dashboardView = document.getElementById("dashboardView");
const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const togglePasswordBtn = document.getElementById("togglePasswordBtn");
const rememberMeInput = document.getElementById("rememberMe");
const forgotBtn = document.getElementById("forgotBtn");
const logoutBtn = document.getElementById("logoutBtn");
const messageBox = document.getElementById("messageBox");

function setTextIfExists(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function showMessage(text, type = "error") {
  if (!messageBox) return;
  messageBox.textContent = text;
  messageBox.className = `message-box ${type}`;
}

function clearMessage() {
  if (!messageBox) return;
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
  setTextIfExists("memberName", member.name);
  setTextIfExists("memberRole", member.role);
  setTextIfExists("memberDept", member.department);
  setTextIfExists("memberId", member.id);
  setTextIfExists("memberStatus", member.status);

  if (loginView) loginView.style.display = "none";
  if (dashboardView) dashboardView.style.display = "block";

  if (typeof window.renderDriveFolders === "function") {
    const searchVal = document.getElementById("folderSearch")?.value || "";
    window.renderDriveFolders(member, searchVal);
  }
}

function renderLogin() {
  if (dashboardView) dashboardView.style.display = "none";
  if (loginView) loginView.style.display = "block";
  if (passwordInput) passwordInput.value = "";
  clearMessage();
}

if (togglePasswordBtn && passwordInput) {
  togglePasswordBtn.addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    togglePasswordBtn.textContent = isHidden ? "Hide" : "Show";
    togglePasswordBtn.setAttribute("aria-pressed", String(isHidden));
    togglePasswordBtn.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearMessage();

    const member = authenticateMember(usernameInput?.value, passwordInput?.value);
    if (!member) {
      showMessage("Invalid User Name / ID or Password.", "error");
      return;
    }

    if (rememberMeInput?.checked) {
      localStorage.setItem(REMEMBER_KEY, usernameInput.value.trim());
    } else {
      localStorage.removeItem(REMEMBER_KEY);
    }

    sessionStorage.setItem(SESSION_KEY, JSON.stringify(member));
    renderDashboard(member);
  });
}

if (forgotBtn) {
  forgotBtn.addEventListener("click", () => {
    showMessage("Contact Coordinator / HR to reset your individual access code.", "info");
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    sessionStorage.removeItem(SESSION_KEY);
    renderLogin();
  });
}

const savedUsername = localStorage.getItem(REMEMBER_KEY);
if (savedUsername && usernameInput) {
  usernameInput.value = savedUsername;
  if (rememberMeInput) rememberMeInput.checked = true;
}

const activeSession = sessionStorage.getItem(SESSION_KEY);
if (activeSession) {
  try {
    renderDashboard(JSON.parse(activeSession));
  } catch {
    sessionStorage.removeItem(SESSION_KEY);
  }
}
