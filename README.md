# Preeti Kabadar | Professional Portfolio Website

A modern, responsive, and premium personal portfolio website designed for a BCA Student and Aspiring Java Full Stack Developer. Built using the **MVC (Model-View-Controller) architecture** with **Flask (Python)**, **SQLite**, and **Vanilla HTML/CSS/JS**.

## 🌟 Key Features

- **Premium Design**: Dark mode aesthetic with beautiful blue/purple gradient accents and smooth glassmorphism effects.
- **Auto-Typing Animation**: Dynamic, typewriter-style title transitions in the Hero header.
- **Smooth Scroll Navigation**: Intercepts scrolling behavior with anchor hashes and implements a sticky navbar.
- **ScrollSpy Highlighting**: Automatically updates navigation active markers as the user scrolls past sections.
- **Category Filter Animation**: Filter showcased projects dynamically (All, Java, Web, AI) with smooth visual scaling.
- **Education Timeline**: Stylized, interactive timeline detailing PUC and BCA academic steps.
- **REST API Form Integration**: Submit messages via a backend API endpoint (`/api/contact`) that runs client-side validations and inserts records into a local SQLite database.
- **Standalone Views**: In addition to the single-page home scrolling container, standalone page routes are supported (e.g. `/about`, `/projects`) displaying section details in isolation.
- **Responsive Layout**: Designed for mobile viewports, tablets, and desktop resolutions.

---

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla), Font Awesome Icons, Google Fonts (Poppins).
- **Backend**: Python, Flask (MVC Pattern).
- **Database**: SQLite3.
- **Env Manager**: `uv` (Fast package installer and manager).

---

## 📂 Project Structure

```text
portfolio/
├── .gitignore               # Standard git exclusion configurations
├── requirements.txt         # Project package requirements
├── main.py                  # Entry-point initialization file for Flask
├── controllers.py           # Controller - Handles endpoints, mapping, and REST logic
├── models.py                # Model - Database table structures and query methods
├── database.py              # DB connection factory
├── contact.db               # SQLite database file (generated automatically)
├── templates/               # View - HTML page layouts
│   ├── layout.html          # Global layout wrapper (navigation, footer, styles)
│   ├── home.html            # Main single-page scroll layout
│   ├── about.html           # Standalone About details
│   ├── projects.html        # Standalone Projects list
│   ├── skills.html          # Standalone Skills charts
│   ├── certification.html   # Standalone Credentials list
│   ├── achievements.html    # Standalone Accomplishments
│   └── contact.html         # Standalone Contact page
└── frontend/                # Static assets folder
    ├── styles.css           # Global custom stylesheet
    ├── script.js            # Front-end script (typing, animations, AJAX form)
    ├── resume.pdf           # Downloadable placeholder resume
    └── IMG_20260529_...jpg  # Hero profile image
```

---

## 🚀 Setup & Installation

Follow these steps to run the portfolio website locally.

### Prerequisites

Make sure you have Python 3.9+ and `uv` installed. If you do not have `uv`, install it via pip:
```bash
pip install uv
```

### 1. Clone the Project
Navigate to your desired directory and place the files inside.

### 2. Set Up Virtual Environment & Packages
Use `uv` to initialize a new virtual environment and install the required libraries:
```bash
# Create the virtual environment
uv venv

# Activate the virtual environment
# On Windows (Command Prompt or PowerShell):
.venv\Scripts\activate

# On macOS/Linux:
source .venv/bin/activate

# Install Flask and dependencies using uv
uv pip install -r requirements.txt
```

### 3. Run the Server
Launch the Flask development server:
```bash
python main.py
```
By default, the application will initialize the SQLite database table and start running on **`http://127.0.0.1:5000/`**.

---

## 📬 Contact Form REST API Endpoint

The contact form sends a `POST` request to `/api/contact` with the following JSON schema:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Collaboration Project",
  "message": "Hello, let's connect!"
}
```

The server processes, sanitizes, and persists the data using the `Contact` model into the SQLite `contacts` table, returning:
```json
{
  "success": true,
  "message": "Message sent successfully."
}
```

---

## 📄 License & Ownership
Designed and Developed by **Preeti Kabadar** &copy; 2026.
