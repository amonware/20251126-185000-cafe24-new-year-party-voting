const express = require('express');
const mariadb = require('mariadb');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Database connection
const pool = mariadb.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'cafe24_voting',
  connectionLimit: 5
});

// Initialize database
async function initDatabase() {
  let conn;
  try {
    conn = await pool.getConnection();
    
    // Create votes table
    await conn.query(`
      CREATE TABLE IF NOT EXISTS votes (
        id INT AUTO_INCREMENT PRIMARY KEY,
        venue VARCHAR(255) NOT NULL,
        voter_name VARCHAR(100) NOT NULL,
        voter_email VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    // Create board posts table
    await conn.query(`
      CREATE TABLE IF NOT EXISTS board_posts (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        content TEXT NOT NULL,
        author VARCHAR(100) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    
    console.log('Database initialized successfully');
  } catch (err) {
    console.error('Database initialization error:', err);
  } finally {
    if (conn) conn.release();
  }
}

// Routes

// Get voting results
app.get('/api/votes', async (req, res) => {
  let conn;
  try {
    conn = await pool.getConnection();
    const results = await conn.query(`
      SELECT venue, COUNT(*) as count 
      FROM votes 
      GROUP BY venue 
      ORDER BY count DESC
    `);
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  } finally {
    if (conn) conn.release();
  }
});

// Submit vote
app.post('/api/vote', async (req, res) => {
  const { venue, voterName, voterEmail } = req.body;
  let conn;
  try {
    conn = await pool.getConnection();
    await conn.query(
      'INSERT INTO votes (venue, voter_name, voter_email) VALUES (?, ?, ?)',
      [venue, voterName, voterEmail]
    );
    res.json({ success: true, message: '투표가 완료되었습니다!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  } finally {
    if (conn) conn.release();
  }
});

// Get board posts
app.get('/api/board', async (req, res) => {
  let conn;
  try {
    conn = await pool.getConnection();
    const posts = await conn.query(
      'SELECT * FROM board_posts ORDER BY created_at DESC'
    );
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  } finally {
    if (conn) conn.release();
  }
});

// Create board post
app.post('/api/board', async (req, res) => {
  const { title, content, author } = req.body;
  let conn;
  try {
    conn = await pool.getConnection();
    await conn.query(
      'INSERT INTO board_posts (title, content, author) VALUES (?, ?, ?)',
      [title, content, author]
    );
    res.json({ success: true, message: '게시글이 등록되었습니다!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  } finally {
    if (conn) conn.release();
  }
});

// Serve main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);
  await initDatabase();
});