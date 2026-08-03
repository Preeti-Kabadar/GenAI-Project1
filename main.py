from flask import Flask
from controllers import register_routes

app = Flask(__name__, static_folder="frontend", static_url_path="/frontend")
register_routes(app)

if __name__ == "__main__":
    app.run(debug=True, port=5000)
