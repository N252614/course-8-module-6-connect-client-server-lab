from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)

# Explicitly allow all origins (including file://, localhost, 127.0.0.1)
CORS(app, resources={r"/*": {"origins": "*"}})

events = [
    {"id": 1, "title": "Yoga in the Park"},
    {"id": 2, "title": "Lake 5K Run"},
]


@app.route("/", methods=["GET"])
def welcome():

    return jsonify({"message": "Welcome to the Event Catalog!"}), 200


@app.route("/events", methods=["GET"])
def get_events():
  
    return jsonify(events), 200


@app.route("/events", methods=["POST"])
def add_event():
    """
    Create a new event.

    Expected JSON body:
      { "title": "Some event title" }

    Steps:
    1. Get the JSON data from the request.
    2. Validate that "title" is provided.
    3. Create a new event with a unique ID and the provided title.
    4. Add the new event to the events list.
    5. Return the new event with status code 201 ("Created").
    """
    # Get JSON body (if body is empty, get_json() can return None)
    data = request.get_json() or {}

    # Validate input: "title" must exist and not be empty
    title = data.get("title")
    if not title:
        # 400 Bad Request – the client sent invalid data
        return jsonify({"error": "Title is required"}), 400

    # Create a new unique id based on current list
    new_id = max((event["id"] for event in events), default=0) + 1

    # Build the new event object
    new_event = {"id": new_id, "title": title}

    # Save it in our in-memory list
    events.append(new_event)

    # Return the created event with status code 201
    return jsonify(new_event), 201


if __name__ == "__main__":
    app.run(debug=True)
