// Plain login (placeholder). Replace with a real login service later.
// To change users/passwords, edit this list.
const USERS = { admin: "ratoo@2026" };

function login(u, p) {
  if (Object.prototype.hasOwnProperty.call(USERS, u) && USERS[u] === p) {
    sessionStorage.setItem("lrp_user", u);
    return true;
  }
  return false;
}
function currentUser() { return sessionStorage.getItem("lrp_user"); }
// root = "" for pages in the main folder, "../" for pages inside /tools
function requireLogin(root) {
  if (!currentUser()) {
    document.documentElement.style.visibility = "hidden";
    location.replace((root || "") + "index.html");
  }
}
function logout(root) {
  sessionStorage.removeItem("lrp_user");
  location.href = (root || "") + "index.html";
}
