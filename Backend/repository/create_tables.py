from db.init_db import get_connect

def create_table_users():
    conn = get_connect()
    cursor = conn.cursor()
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE,
        motPasse TEXT
    )
""")
    conn.commit()
    cursor.close()
    conn.close()

def create_table_notes():
    conn = get_connect()
    cursor = conn.cursor()
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS note (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titre TEXT,
        contenu TEXT,
        id_user INTEGER,
        FOREIGN KEY (id_user) REFERENCES users(id)
    )
""")
    conn.commit()
    cursor.close()
    conn.close()
