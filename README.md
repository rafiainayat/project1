# Resume Builder App

A professional web application for creating, managing, and downloading resumes.

## Features

- **User Authentication**: Signup, login, and logout with email/password.
- **Resume Management**:
  - Create resumes with personal info, education, experience, skills, etc.
  - View, edit, and delete resumes.
  - Preview resumes with professional templates.
  - Download resumes as PDF.
- **Search & Filter**: Search by title or skills, filter by template.
- **Templates**: Two professional resume templates.
- **Responsive Design**: Built with Bootstrap for mobile and desktop.

## Technologies

- Frontend: HTML, CSS, JavaScript (ES6), Bootstrap
- Backend/Database: Supabase

## Setup

1. Clone or download the project.
2. Set up a Supabase project and update `config.js` with your URL and key.
3. Create a "resumes" table in Supabase with the following schema:
   - id (uuid, primary key)
   - user_id (uuid, foreign key to auth.users)
   - title (text)
   - summary (text)
   - personal_info (jsonb)
   - education (text)
   - experience (text)
   - skills (text[])
   - languages (text[])
   - projects (text)
   - profile_image (text)
   - template (text)
   - created_at (timestamptz, default now())
4. Enable Row Level Security and add policies for user access.
5. Open `index.html` in a browser (use a local server for modules).

## Usage

- Signup or login.
- Create a new resume.
- View resumes on dashboard.
- Edit or delete resumes.
- Preview and download as PDF.

## Files

- `index.html`: Signup page
- `login.html`: Login page
- `dashboard.html`: User dashboard
- `create-resume.html`: Create resume form
- `edit-resume.html`: Edit resume form
- `preview-resume.html`: Resume preview
- `template1.html`, `template2.html`: Resume templates
- `auth.js`: Authentication logic
- `dashboard.js`: Dashboard functionality
- `resume.js`: Resume CRUD operations
- `config.js`: Supabase configuration
- `style.css`: Custom styles