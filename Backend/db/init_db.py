import sqlite3

def get_connect():
    conn = sqlite3.connect("db/database.db")
    conn.row_factory = sqlite3.Row
    return conn



    