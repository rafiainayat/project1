import supabase from "./config.js";

const form = document.getElementById("resumeForm");
const params = new URLSearchParams(window.location.search);
const resumeId = params.get("id");

// 🔐 Get logged-in user
async function getUser() {
  const { data } = await supabase.auth.getUser();
  return data.user;
}

// ================= CREATE RESUME =================
if (form && !resumeId) {
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const user = await getUser();

    const { error } = await supabase.from("resumes").insert([{
      user_id: user.id,
      title: title.value,
      summary: summary.value,
      personal_info: {
        name: name.value,
        email: email.value,
        phone: phone.value
      },
      education: education.value,
      experience: experience.value,
      skills: skills.value.split(",").map(s => s.trim()),
      languages: languages.value.split(",").map(s => s.trim()),
      projects: projects.value,
      profile_image: image.value,
      template: template.value
    }]);

    if (error) {
      alert("Error saving resume: " + error.message);
    } else {
      window.location.href = "dashboard.html";
    }
  });
}

// ================= LOAD RESUME =================
async function loadResume() {
  if (!resumeId) return;

  const { data, error } = await supabase
    .from("resumes")
    .select("*")
    .eq("id", resumeId)
    .single();

  if (error) {
    alert("Resume not found");
    return;
  }

  // EDIT MODE
  if (form) {
    title.value = data.title;
    summary.value = data.summary;
    name.value = data.personal_info.name;
    email.value = data.personal_info.email;
    phone.value = data.personal_info.phone;
    education.value = data.education;
    experience.value = data.experience;
    skills.value = data.skills.join(",");
    languages.value = data.languages.join(",");
    projects.value = data.projects;
    image.value = data.profile_image;
    template.value = data.template;
    return;
  }

  // PREVIEW MODE
  const templateResponse = await fetch(`${data.template}.html`);
  let templateHTML = await templateResponse.text();

  templateHTML = templateHTML
    .replaceAll("{{name}}", data.personal_info.name)
    .replaceAll("{{email}}", data.personal_info.email)
    .replaceAll("{{phone}}", data.personal_info.phone)
    .replaceAll("{{summary}}", data.summary)
    .replaceAll("{{education}}", data.education)
    .replaceAll("{{experience}}", data.experience)
    .replaceAll("{{skills}}", data.skills.join(", "))
    .replaceAll("{{languages}}", data.languages.join(", "))
    .replaceAll("{{projects}}", data.projects)
    .replaceAll("{{image}}", data.profile_image);

  document.getElementById("resume").innerHTML = templateHTML;
}
loadResume();

// ================= UPDATE RESUME =================
if (form && resumeId) {
  form.addEventListener("submit", async e => {
    e.preventDefault();

    const { error } = await supabase
      .from("resumes")
      .update({
        title: title.value,
        summary: summary.value,
        personal_info: {
          name: name.value,
          email: email.value,
          phone: phone.value
        },
        education: education.value,
        experience: experience.value,
        skills: skills.value.split(",").map(s => s.trim()),
        languages: languages.value.split(",").map(s => s.trim()),
        projects: projects.value,
        profile_image: image.value,
        template: template.value
      })
      .eq("id", resumeId);

    if (error) {
      alert("Error updating resume: " + error.message);
    } else {
      window.location.href = "dashboard.html";
    }
  });
}

// ================= PDF DOWNLOAD =================
function downloadPDF() {
  html2pdf(document.getElementById("resume"), {
    margin: 0.5,
    filename: "resume.pdf",
    html2canvas: { scale: 2 },
    jsPDF: { unit: "in", format: "a4" }
  });
}
