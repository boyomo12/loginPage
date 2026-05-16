from flask import Flask,Blueprint,request,jsonify,redirect
from flask_jwt_extended import JWTManager, create_access_token
from flask_jwt_extended import jwt_required, get_jwt_identity
from db.init_db import get_connect

login_bp = Blueprint("login_route",__name__)

@login_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    
    conn = get_connect()
    cursor = conn.cursor()
    cursor.execute("select email,motPasse from users where email = ? and motPasse = ? ",(data.get("email"),data.get("password"),))
    if cursor.fetchone(): 
        token = create_access_token(identity=data.get("email"))
    else: 
        return jsonify({"token":"unauthorized"}), 401
    cursor.close()
    conn.close()
    return jsonify({"token": token}), 200