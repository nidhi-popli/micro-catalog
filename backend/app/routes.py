from flask import Blueprint, jsonify, request
from .models import Service, db

api = Blueprint('api', __name__)

@api.route("/services", methods=["GET"])
def get_services():
    services = Service.query.all()
    data = [{"id": s.id, "title": s.title, "description": s.description, "price": s.price} for s in services]
    return jsonify(data), 200

@api.route("/services", methods=["POST"])
def add_service():
    body = request.json
    new_service = Service(
        title=body["title"],
        description=body["description"],
        price=body["price"]
    )
    db.session.add(new_service)
    db.session.commit()
    return jsonify({"message": "Service added"}), 201
