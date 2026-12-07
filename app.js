const express = require('express');
const app = express();
const PORT = 3000;

// Middleware 1 - רץ על כל מסלול
app.use((req, res, next) => {
  console.log('Hello1');
  next();
});

// Middleware 2 - רץ על כל מסלול
app.use((req, res, next) => {
  console.log('Hello2');
  next();
});

// כל מסלול המתחיל ב- users/  (למשל /users, /users/123, /users/john/profile)
app.use('/users', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="he" dir="rtl">
      <head>
        <meta charset="UTF-8">
        <title>משתמשים</title>
      </head>
      <body>
        <h1>דף משתמשים</h1>
        <p>הגעת למסלול: ${req.originalUrl}</p>
      </body>
    </html>
  `);
});

// כל מסלול אחר
app.use((req, res) => {
  res.send('<h2>זהו דף כללי - המסלול אינו מתחיל ב- users/</h2>');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
