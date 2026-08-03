from flask import render_template, request, jsonify
from models import Contact, init_db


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
