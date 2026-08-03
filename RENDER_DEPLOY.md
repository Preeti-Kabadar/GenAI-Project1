# Render Deployment Guide

## Deploying Preeti Kabadar's Portfolio to Render

---

### Step 1 — Push your project to GitHub

Open a terminal inside your project folder (`d:\AI`) and run:

```bash
git init
git add .
git commit -m "Initial portfolio commit"
```

Then go to [github.com](https://github.com) → **New Repository** → name it (e.g. `portfolio`) → **Create repository**.

Copy the remote URL and run:
```bash
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git branch -M main
git push -u origin main
```

---

### Step 2 — Create a Render account

Go to 👉 [https://render.com](https://render.com) and sign up for free (use your GitHub account for easy connection).

---

### Step 3 — Create a New Web Service on Render

1. Click **"New +"** in the top right corner.
2. Select **"Web Service"**.
3. Click **"Connect account"** to connect your GitHub account if not already done.
4. Find and select your **`portfolio`** repository.
5. Click **"Connect"**.

---

### Step 4 — Configure the Web Service

Fill in these settings:

| Field | Value |
|---|---|
| **Name** | `preeti-portfolio` |
| **Region** | `Singapore (Asia)` (closest to India) |
| **Branch** | `main` |
| **Runtime** | `Python 3` |
| **Build Command** | `pip install -r requirements.txt` |
| **Start Command** | `gunicorn main:app` |
| **Plan** | `Free` |

---

### Step 5 — Add Environment Variables

Click **"Advanced"** → **"Add Environment Variable"** and add:

| Key | Value |
|---|---|
| `FLASK_ENV` | `production` |
| `PYTHON_VERSION` | `3.11.0` |

---

### Step 6 — Deploy

Click **"Create Web Service"**.

Render will:
1. Clone your GitHub repo automatically.
2. Run `pip install -r requirements.txt`.
3. Start the app with `gunicorn main:app`.

Your site will be live at:
```
https://preeti-portfolio.onrender.com
```
(or a similar auto-generated URL you can customize)

---

### Step 7 — Auto-Deploy on Future Changes

Every time you push a commit to GitHub, Render will **automatically redeploy** your site — no manual steps needed.

```bash
# After making changes
git add .
git commit -m "Update portfolio"
git push
```

---

### ⚠️ Important Notes

- **Free Plan spins down after inactivity** (15 minutes). The first request after sleep takes ~30 seconds to wake up.
- The `contact.db` SQLite file **will reset** on each redeploy on the free tier (no persistent disk). For permanent storage, upgrade to a paid plan or migrate to a hosted database like PostgreSQL.
- Replace the placeholder phone number, LinkedIn, and GitHub links in your templates before going live.

---

### Files Added for Render

| File | Purpose |
|---|---|
| `render.yaml` | Render Blueprint — auto-configures the service |
| `requirements.txt` | Updated to include `gunicorn` |
