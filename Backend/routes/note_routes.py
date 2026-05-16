from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from db.init_db import get_connect

notes_bp = Blueprint("notes_route", __name__)


def get_user_id(utilisateur):
    conn = get_connect()
    cursor = conn.cursor()

    cursor.execute(
        "SELECT id FROM users WHERE email = ?",
        (utilisateur,)
    )

    user = cursor.fetchone()

    cursor.close()
    conn.close()

    return user["id"]


def read_notes(utilisateur):
    user_id = get_user_id(utilisateur)

    conn = get_connect()
    cursor = conn.cursor()

    cursor.execute(
        "SELECT id, titre, contenu FROM note WHERE id_user = ?",
        (user_id,)
    )

    liste_notes = []

    for note in cursor.fetchall():
        liste_notes.append({
            "id": note["id"],
            "titre": note["titre"],
            "contenu": note["contenu"]
        })

    cursor.close()
    conn.close()

    return liste_notes


def write_note(utilisateur, note):
    user_id = get_user_id(utilisateur)

    conn = get_connect()
    cursor = conn.cursor()

    cursor.execute(
        "INSERT INTO note(titre, contenu, id_user) VALUES(?, ?, ?)",
        (note["titre"], note["contenu"], user_id)
    )

    conn.commit()
    cursor.close()
    conn.close()


def delete_note_db(utilisateur, note_id):
    user_id = get_user_id(utilisateur)

    conn = get_connect()
    cursor = conn.cursor()

    cursor.execute(
        "DELETE FROM note WHERE id = ? AND id_user = ?",
        (note_id, user_id)
    )

    conn.commit()
    cursor.close()
    conn.close()


@notes_bp.route("/get_notes", methods=["GET"])
@jwt_required()
def get_notes():
    user = get_jwt_identity()

    return jsonify({
        "user": user,
        "notes": read_notes(user)
    })


@notes_bp.route("/add", methods=["POST"])
@jwt_required()
def add_note():
    data = request.get_json()
    user = get_jwt_identity()

    new_note = {
        "titre": data["titre"],
        "contenu": data["contenu"]
    }

    write_note(user, new_note)

    return jsonify({
        "message": "note ajoutée",
        "note": new_note
    })


@notes_bp.route("/del_note", methods=["DELETE"])
@jwt_required()
def delete_note():
    data = request.get_json()
    user = get_jwt_identity()

    delete_note_db(user, data["id"])

    return jsonify({"message": "note supprimée"})