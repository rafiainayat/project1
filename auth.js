import supabase from "./config.js";

/* SIGNUP */
const signupForm = document.getElementById("signupForm");

signupForm?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { name } }
  });

  if (error) {
    alert(error.message);
    console.error(error);
    return;
  }

  alert("✅ Account created! Please login.");
  location.href = "login.html";
});

    

/* ---------------- LOGIN ---------------- */
const loginForm = document.getElementById('loginForm')

loginForm?.addEventListener('submit', async e => {
  e.preventDefault()

  const email = document.getElementById('loginEmail').value
  const password = document.getElementById('loginPassword').value

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password
  })

  if (error) return alert(error.message)

  location.href = 'dashboard.html'
})

/* ---------------- PROFILE ---------------- */
const username = document.getElementById('username')

if (username) {
  const { data } = await supabase.auth.getUser()

  if (!data.user) {
    location.href = 'login.html'
  } else {
    username.innerText = data.user.user_metadata.name
  }
}

/* ---------------- LOGOUT ---------------- */
const logoutBtn = document.getElementById('logoutBtn')

logoutBtn?.addEventListener('click', async () => {
  await supabase.auth.signOut()
  location.href = 'login.html'
})