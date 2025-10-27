const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const cookieParser = require('cookie-parser');
const app = express();
const port = 3000;

// Set view engine to EJS
app.set('view engine', 'ejs');
app.use(expressLayouts);
app.set('layout', 'layout');

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Cookie parser middleware
app.use(cookieParser());

// Serve static files from public directory
app.use(express.static('public'));

// Simple session-like middleware (for demo purposes)
let isLoggedIn = false;

// Routes
app.get('/', (req, res) => {
  if (isLoggedIn) {
    res.redirect('/dashboard');
  } else {
    res.redirect('/login');
  }
});

app.get('/login', (req, res) => {
  res.render('login', { layout: false });
});

app.post('/login', (req, res) => {
  // Simple authentication (for demo)
  const { username, password } = req.body;
  if (username === 'admin' && password === 'password') {
    isLoggedIn = true;
    res.redirect('/dashboard');
  } else {
    res.render('login', { layout: false, error: 'Invalid credentials' });
  }
});

app.get('/logout', (req, res) => {
  isLoggedIn = false;
  res.redirect('/login');
});

// Dark mode toggle route
app.post('/toggle-theme', (req, res) => {
  const currentTheme = req.cookies.theme || 'light';
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  res.cookie('theme', newTheme, { maxAge: 365 * 24 * 60 * 60 * 1000 }); // 1 year
  res.json({ theme: newTheme });
});

app.get('/dashboard', (req, res) => {
  if (!isLoggedIn) return res.redirect('/login');
  // Sample data for table
  const users = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User' }
  ];
  res.render('dashboard', { users });
});

app.get('/form', (req, res) => {
  if (!isLoggedIn) return res.redirect('/login');
  res.render('form');
});

app.post('/form', (req, res) => {
  if (!isLoggedIn) return res.redirect('/login');
  // Handle form submission (for now, just log and redirect)
  console.log('Form data:', req.body);
  res.redirect('/dashboard');
});

app.get('/users', (req, res) => {
  if (!isLoggedIn) return res.redirect('/login');
  const users = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User' },
    { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'User' },
    { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', role: 'User' }
  ];
  res.render('users', { users });
});

// Start server
app.listen(port, () => {
  console.log(`Admin panel running at http://localhost:${port}`);
});
