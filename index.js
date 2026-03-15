const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

// ROUTES
const userRoutes = require('./routes/user.routes');
const entryRoutes = require('./routes/entry.routes');
const groupRoutes = require('./routes/group.routes');
const commentRoutes = require('./routes/comment.routes');
const notificationRoutes = require('./routes/notification.routes');

const app = express();

/* -----------------------------
   1. CORS MUST BE FIRST
------------------------------ */
app.use(cors({
  origin: process.env.CLIENT_ORIGIN,   // "http://localhost:3000"
  credentials: true
}));

/* -----------------------------
   2. COOKIE PARSER MUST COME NEXT
------------------------------ */
app.use(cookieParser());

/* -----------------------------
   3. BODY PARSERS
------------------------------ */
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

/* -----------------------------
   4. STATIC FILES
------------------------------ */
app.use('/uploads', express.static('uploads'));

/* -----------------------------
   5. ROUTES
------------------------------ */
app.use('/users', userRoutes);
app.use('/notifications', notificationRoutes);
app.use('/groups', groupRoutes);
app.use('/entries', entryRoutes);
app.use('/comments', commentRoutes);

/* -----------------------------
   6. REQUEST LOGGER (OPTIONAL)
------------------------------ */
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`, req.body);
  next();
});

/* -----------------------------
   7. ERROR HANDLER
------------------------------ */
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ message: err.message });
});

/* -----------------------------
   8. ROOT ROUTE
------------------------------ */
app.get('/', (req, res) => {
  res.send('i am a robot');
});

/* -----------------------------
   9. DATABASE + SERVER START
------------------------------ */
mongoose.connect(process.env.MONGODB_URL)
  .then(() => {
    console.log('You have been connected!');
    app.listen(process.env.PORT, () => {
      console.log('i am godzilla');
    });
  })
  .catch(() => console.log('you fail!'));
