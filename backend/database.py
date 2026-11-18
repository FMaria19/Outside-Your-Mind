import os
import sqlite3

# Căile fișierelor, relative la folderul backend (să meargă de oriunde pornești serverul)
FOLDER = os.path.dirname(os.path.abspath(__file__))


def create_database(db_name, sql_name):
    # Dacă baza de date nu există încă, o creăm rulând fișierul .sql (tabel + date)
    db_file = os.path.join(FOLDER, db_name)
    if os.path.exists(db_file):
        return db_file
    connection = sqlite3.connect(db_file)
    with open(os.path.join(FOLDER, sql_name), encoding="utf-8") as file:
        connection.executescript(file.read())
    connection.close()
    return db_file


def get_all(db_name, sql_name, table):
    db_file = create_database(db_name, sql_name)
    connection = sqlite3.connect(db_file)
    connection.row_factory = sqlite3.Row  # ca să putem transforma fiecare rând în dicționar
    rows = connection.execute(f"SELECT * FROM {table} ORDER BY id").fetchall()
    connection.close()
    return [dict(row) for row in rows]


def get_all_books():
    return get_all("books.db", "books.sql", "books")


def get_all_podcasts():
    return get_all("podcasts.db", "podcasts.sql", "podcasts")
