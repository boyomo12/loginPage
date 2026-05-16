from flask import Flask
from flask_jwt_extended import JWTManager
from flask_cors import CORS
from datetime import timedelta
import json
import os
from routes.login_route import login_bp
from routes.note_routes import notes_bp
from db.init_db import get_connect
from repository.create_tables import  create_table_notes,create_table_users
from repository.init_user import use

app = Flask(__name__)
CORS(app)

app.config["JWT_SECRET_KEY"] = "super-secret-key"
app.config["JWT_ACCESS_TOKEN_EXPIRES"] = timedelta(hours=1)

jwt = JWTManager(app)

create_table_users()
create_table_notes()





app.register_blueprint(login_bp)
app.register_blueprint(notes_bp)

if __name__ == "__main__":
    app.run(debug=True)