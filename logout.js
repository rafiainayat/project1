// logout.js

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    try {
      // Sign out the user
      const { error } = await supabase.auth.signOut();

      if (error) {
        alert("Error logging out: " + error.message);
        return;
      }

      // Redirect to login page
      window.location.href = "login.html";
    } catch (err) {
      console.error("Logout failed:", err);
      alert("An unexpected error occurred.");
    }
  });
}

// Optional: Protect the page and redirect if not logged in
async function checkAuth() {
  const { data } = await supabase.auth.getUser();
  if (!data.user) {
    window.location.href = "login.html";
  }
}

checkAuth();
