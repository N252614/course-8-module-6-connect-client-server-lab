const BASE_URL = "http://127.0.0.1:5000";

/**
 * Render a single event object into the <ul> with id="event-list".
 * @param {Object} event - An event object with "id" and "title".
 */
function renderEvent(event) {
  // Create a new <li> element
  const li = document.createElement("li");

  // Set the text to the event title
  li.textContent = event.title;

  // Append the <li> to the event list in the DOM
  document.querySelector("#event-list").appendChild(li);
}

// 1. When the page loads, fetch all existing events from the server.
fetch(`${BASE_URL}/events`)
  .then((response) => response.json())
  .then((events) => {
    events.forEach(renderEvent);
  })
  .catch((error) => {
    console.error("Error loading events:", error);
  });

// 2. Handle form submission to create a new event.
document.querySelector("form").addEventListener("submit", (event) => {
  // Prevent the normal form submit (which would reload the page)
  event.preventDefault();

  // Get the value from the text input
  const titleInput = document.querySelector("#title");
  const title = titleInput.value.trim();

  // Simple client-side validation: do not send an empty title
  if (!title) {
    alert("Please enter a title for the event.");
    return;
  }

  // Send a POST request with JSON body to create the event
  fetch(`${BASE_URL}/events`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title: title }),
  })
    .then((response) => response.json())
    .then((newEvent) => {
      // Add the new event to the list on the page
      renderEvent(newEvent);

      // Clear the input field
      titleInput.value = "";
    })
    .catch((error) => {
      console.error("Error creating event:", error);
    });
});