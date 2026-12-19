
from flask import Flask, request, jsonify
from flask_cors import CORS
from db import get_db_connection
from auth import auth
# Create Flask application
app = Flask(__name__)
app.register_blueprint(auth)
# Enable frontend communication
CORS(app)

# Home API
@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "TaskFlow Backend is running!"
    })

@app.route("/tasks", methods=["GET"])
def get_tasks():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT * FROM tasks")
    tasks = cursor.fetchall()

    cursor.close()
    conn.close()

    return jsonify(tasks)

# Add new task
@app.route("/tasks", methods=["POST"])
def add_task():

    data = request.get_json()

    if not data or not data.get("name"):
        return jsonify({"error": "Task name is required"}), 400

    conn = get_db_connection()
    cursor = conn.cursor()

    query = """
        INSERT INTO tasks (name, priority, completed)
        VALUES (%s, %s, %s)
    """

    cursor.execute(query, (
        data["name"],
        data.get("priority", "Low"),
        False
    ))

    conn.commit()
    task_id = cursor.lastrowid

    cursor.close()
    conn.close()

    return jsonify({
        "message": "Task added successfully",
        "id": task_id
    }), 201

# Update a task
@app.route("/tasks/<int:task_id>", methods=["PUT"])
def update_task(task_id):

    data = request.get_json()

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute(
        "SELECT * FROM tasks WHERE id = %s",
        (task_id,)
    )
    task = cursor.fetchone()

    if not task:
        cursor.close()
        conn.close()
        return jsonify({"error": "Task not found"}), 404

    name = data.get("name", task["name"])
    priority = data.get("priority", task["priority"])
    completed = data.get("completed", task["completed"])

    cursor.execute("""
        UPDATE tasks
        SET name = %s, priority = %s, completed = %s
        WHERE id = %s
    """, (name, priority, completed, task_id))

    conn.commit()

    cursor.close()
    conn.close()

    return jsonify({
        "message": "Task updated successfully",
        "id": task_id
    })

# Delete a task
@app.route("/tasks/<int:task_id>", methods=["DELETE"])
def delete_task(task_id):

    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute(
        "DELETE FROM tasks WHERE id = %s",
        (task_id,)
    )

    conn.commit()

    if cursor.rowcount == 0:
        cursor.close()
        conn.close()
        return jsonify({"error": "Task not found"}), 404

    cursor.close()
    conn.close()

    return jsonify({
        "message": "Task deleted successfully"
    })
# Start server
if __name__ == "__main__":
    app.run(debug=False, port=5000)