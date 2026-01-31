// dashboard.js
import supabase from "./config.js";

const resumeContainer = document.getElementById("resumeContainer");
const searchInput = document.getElementById("searchInput");
const templateFilter = document.getElementById("templateFilter");

let allResumes = [];

// 🔐 Auth Guard
async function checkAuth() {
  const { data } = await supabase.auth.getUser();
  if (!data.user) {
    window.location.href = "login.html";
  }
}
checkAuth();

// 📥 Fetch Resumes
async function loadResumes() {
  const { data: userData } = await supabase.auth.getUser();

  const { data, error } = await supabase
    .from("resumes")
    .select("*")
    .eq("user_id", userData.user.id)
    .order("created_at", { ascending: false });

  if (error) {
    alert("Error loading resumes: " + error.message);
    return;
  }

  allResumes = data;
  renderResumes(data);
}

// 🖼 Render Cards
function renderResumes(resumes) {
  resumeContainer.innerHTML = "";

  if (resumes.length === 0) {
    resumeContainer.innerHTML = `
      <p class="text-muted">No resumes created yet.</p>
    `;
    return;
  }

  resumes.forEach(resume => {
    const col = document.createElement("div");
    col.className = "col-md-4 mb-4";

    col.innerHTML = `
      <div class="card resume-card h-100">
        <div class="card-body">
          <h5 class="card-title">${resume.title}</h5>
          <p class="card-text">
            <strong>Template:</strong> ${resume.template}
          </p>

          <div class="d-flex justify-content-between">
            <a href="preview-resume.html?id=${resume.id}" class="btn btn-primary btn-sm">Preview</a>
            <a href="edit-resume.html?id=${resume.id}" class="btn btn-warning btn-sm">Edit</a>
            <button class="btn btn-danger btn-sm" onclick="deleteResume('${resume.id}')">Delete</button>
          </div>
        </div>
      </div>
    `;

    resumeContainer.appendChild(col);
  });
}

// 🗑 Delete Resume
async function deleteResume(id) {
  if (!confirm("Are you sure you want to delete this resume?")) return;

  const { error } = await supabase
    .from("resumes")
    .delete()
    .eq("id", id);

  if (error) {
    alert("Failed to delete resume: " + error.message);
  } else {
    loadResumes();
  }
}

// Make it global for onclick
window.deleteResume = deleteResume;

// 🔍 Search
searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();

  const filtered = allResumes.filter(resume =>
    resume.title.toLowerCase().includes(value) ||
    (resume.skills && resume.skills.join(",").toLowerCase().includes(value))
  );

  renderResumes(filtered);
});

// 🎨 Template Filter
templateFilter.addEventListener("change", () => {
  const value = templateFilter.value;

  if (!value) {
    renderResumes(allResumes);
    return;
  }

  const filtered = allResumes.filter(resume => resume.template === value);
  renderResumes(filtered);
});

// 🚀 Init
loadResumes();
