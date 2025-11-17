from flask import Flask, jsonify
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import text
from .config import Config
import time

db = SQLAlchemy()

def wait_for_database(app):
    max_retries = 10
    with app.app_context():
        for attempt in range(max_retries):
            try:
                db.session.execute(text("SELECT 1"))
                print("✅ Database connection established!")
                return
            except Exception as e:
                print(f"⏳ Database not ready (attempt {attempt+1}/{max_retries}) - retrying...")
                print("Error:", e)
                time.sleep(2)
        raise Exception("❌ Database connection failed after retries")


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    db.init_app(app)

    # Wait for DB before migrations or table creation
    wait_for_database(app)

    # Import models so SQLAlchemy registers them
    from . import models

    # Create tables if they don't exist
    with app.app_context():
        db.create_all()

    # Register Routes
    from .routes import api
    app.register_blueprint(api)

    # Health check endpoint
    @app.route("/health", methods=["GET"])
    def health():
        return jsonify({"status": "Backend is running"}), 200

    return app
