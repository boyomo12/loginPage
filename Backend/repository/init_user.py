from db.init_db import get_connect

def use():
    conn = get_connect()
    cursor = conn.cursor()
    
    cursor.execute("INSERT OR IGNORE into users(email,motPasse) VALUES(?,?)",("admin@gmail.com","1234",))
    cursor.execute("INSERT OR IGNORE into users(email,motPasse) VALUES(?,?)",("admin@gmail.com","4321",))
    conn.commit()
    cursor.close()
    conn.close()

