const express = require('express');
const app = express();
const PORT = 8080;

// Set EJS as the template engine
app.set('view engine', 'ejs');

// Set the views folder (where your .ejs files live)
app.set('views', './resume/views');

// Serve static assets like CSS, JS, and images
app.use(express.static('resume'));

// Routes
app.get('/', (req, res) => {
  res.render('resume'); // This will look for views/resume.ejs
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
