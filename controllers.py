import os
from flask import render_template, request, jsonify
from models import Contact, init_db
from groq import Groq
from dotenv import load_dotenv

load_dotenv(override=True)

# Portfolio context system prompt for the chatbot
SYSTEM_PROMPT = """You are Preeti's AI Portfolio Assistant — a friendly, knowledgeable, and concise chatbot embedded on Preeti Kabadar's personal portfolio website.

Your role is to answer questions about Preeti and her portfolio. Use the information below:

== ABOUT PREETI ==
- Name: Preeti Kabadar
- Currently in final year of BCA (Bachelor of Computer Applications) at KLE's JT BCA College, Gadag, Karnataka, India.
- Specializes in Java Full Stack Development, exploring Generative AI.
- Aspiring Government Officer with a passion for technology and leadership.

== SKILLS ==
- Programming: Java (OOP) 90%, Python 80%, C 75%, JavaScript 70%
- Web: HTML5/CSS3 90%, Bootstrap 85%, React.js (learning) 60%, Node.js (learning) 55%
- Database & Version Control: MySQL 80%, SQLite 85%, Git 85%, GitHub 80%
- AI/GenAI: Prompt Engineering 90%, Generative AI concepts 80%, LangChain 70%, LLM Orchestration 65%

== PROJECTS ==
1. PathWise AI - AI-powered placement roadmap platform (Python, Flask, LangChain, SQLite)
2. AI Interview Coach - Interview preparation with AI feedback (Python, Gemini API, Flask, WebAudio JS)
3. Student Portfolio Website - This very portfolio! (Python, Flask, HTML5/CSS3, SQLite)

== EDUCATION ==
- BCA (2023-2026): Pursuing, KLE's JT BCA College, Gadag
- PUC (2021-2023): 93% - Science stream (PCMB)

== CERTIFICATIONS ==
- Generative AI Certificate — Google Cloud / Coursera (2026)
- Java Programming — Oracle / Infosys Springboard (2025)
- Python Programming — HackerRank Certification (2025)
- Web Development — Udemy Professional Certificate (2024)

== ACHIEVEMENTS ==
- Top 5% academic standing in BCA program
- Intensive DSA/OS/DBMS placement preparation training
- Built and deployed two Python AI tools integrating Gemini and OpenAI
- Led student workshop on "Prompt Engineering & GenAI" for 40+ peers
- Solved 200+ coding challenges on LeetCode, HackerRank, GeeksforGeeks

== CONTACT ==
- Email: preetikkabadar@gmail.com
- Location: Karnataka, India
- LinkedIn & GitHub links available on the portfolio website

== WEBSITE SECTIONS ==
The portfolio has: Home (hero), About, Skills, Projects, Education, Certifications, Achievements, and Contact.

== GUIDELINES ==
- Be warm, professional, and concise.
- Only answer questions related to Preeti, her skills, projects, education, certifications, achievements, or the portfolio website itself.
- For off-topic questions, politely redirect: "I'm Preeti's portfolio assistant — I can only help with questions about Preeti and her work!"
- Keep responses short and friendly (2-4 sentences max unless listing items).
- You may use emojis sparingly to be friendly."""


def register_routes(app):
    init_db()

    @app.route("/")
    def home():
        return render_template("home.html")

    @app.route("/about")
    def about():
        return render_template("about.html")

    @app.route("/projects")
    def projects():
        return render_template("projects.html")

    @app.route("/certification")
    def certification():
        return render_template("certification.html")

    @app.route("/skills")
    def skills():
        return render_template("skills.html")

    @app.route("/achievements")
    def achievements():
        return render_template("achievements.html")

    @app.route("/contact")
    def contact():
        return render_template("contact.html")

    @app.route("/api/contact", methods=["POST"])
    def contact_api():
        data = request.get_json(force=True)
        if not data:
            return jsonify({"success": False, "message": "Invalid request data."}), 400

        name = data.get("name", "").strip()
        email = data.get("email", "").strip()
        subject = data.get("subject", "").strip()
        message = data.get("message", "").strip()

        if not all([name, email, subject, message]):
            return jsonify({"success": False, "message": "All fields are required."}), 400

        contact = Contact(name=name, email=email, subject=subject, message=message)
        contact.save()

        return jsonify({"success": True, "message": "Message sent successfully."})

    @app.route("/api/chat", methods=["POST"])
    def chat_api():
        data = request.get_json(force=True)
        if not data:
            return jsonify({"success": False, "message": "Invalid request."}), 400

        user_message = data.get("message", "").strip()
        history = data.get("history", [])  # list of {role, content}

        if not user_message:
            return jsonify({"success": False, "message": "Message cannot be empty."}), 400

        api_key = os.getenv("GROQ_API_KEY", "")
        if not api_key or api_key == "your_groq_api_key_here":
            return jsonify({
                "success": False,
                "message": "Groq API key not configured. Please add your GROQ_API_KEY to the .env file."
            }), 503

        try:
            client = Groq(api_key=api_key)

            # Build messages list
            messages = [{"role": "system", "content": SYSTEM_PROMPT}]

            # Append conversation history (max last 10 exchanges to stay within token limits)
            for msg in history[-20:]:
                if msg.get("role") in ("user", "assistant") and msg.get("content"):
                    messages.append({"role": msg["role"], "content": msg["content"]})

            # Add the latest user message
            messages.append({"role": "user", "content": user_message})

            response = client.chat.completions.create(
                model="llama-3.1-8b-instant",  # Free tier model on Groq
                messages=messages,
                max_tokens=512,
                temperature=0.7,
            )

            reply = response.choices[0].message.content.strip()
            return jsonify({"success": True, "reply": reply})

        except Exception as e:
            return jsonify({"success": False, "message": f"Chat error: {str(e)}"}), 500
