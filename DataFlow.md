Explain what happens from the moment the Add Student button is clicked until the record is stored in D1.

User click "Add Student". React stops the page from reloading and collects the name, email and course user typed.
React sends the data. It packs the three values into JSON and sends them to the backend at /api/students with a POST request.
The Worker receives it. The Cloudflare Worker (backend) sees POST request and opens the JSON to read the data.
The Worker checks it. If the name, email or course is missing, it sends back an error and stops.
Drizzle writes the command. Drizzle turns the data into an SQL command.
D1 saves it. The command goes to the D1 database, which stores the student as a new row and gives it an ID number.
React updates the list. React clears the form and fetches the list again, so the new student appears on the page.
