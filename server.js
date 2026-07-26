const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});

// Serve static files from the current directory
app.use(cors());
app.use(express.static(__dirname));

const DB_FILE = path.join(__dirname, 'database.json');

let db = {
  accounts: [],
  posts: []
};

// Load initial data
try {
  if (fs.existsSync(DB_FILE)) {
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    db = JSON.parse(raw);
  }
} catch (e) {
  console.log('Error reading database.json, starting fresh.', e);
}

// Save data helper
function saveDb() {
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
  io.emit('state_update', db); // Broadcast to all clients
}

io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  // Send current state to the newly connected client
  socket.emit('state_update', db);

  // --- Auth & Accounts ---
  socket.on('register', (data, callback) => {
    const { nickname, password, country } = data;
    if (db.accounts.find(a => a.nickname.toLowerCase() === nickname.toLowerCase())) {
      return callback({ error: 'taken' });
    }
    
    const isAdmin = password === 'oipoiroi2289076452232jorjsshkunaimma2';
    const account = {
      id: Date.now().toString(36) + Math.random().toString(36).substr(2, 5),
      nickname,
      password,
      country,
      createdAt: Date.now(),
      isAdmin,
      isVerified: isAdmin,
      isBanned: false
    };
    db.accounts.push(account);
    saveDb();
    callback({ account });
  });

  socket.on('login', (data, callback) => {
    const { nickname, password } = data;
    const account = db.accounts.find(a => a.nickname.toLowerCase() === nickname.toLowerCase());
    
    if (account) {
      if (account.password === password) {
        if (account.isBanned) return callback({ error: 'banned' });
        return callback({ account });
      } else {
        return callback({ error: 'wrong_password' });
      }
    }
    callback({ error: 'not_found' });
  });

  socket.on('update_avatar', (data, callback) => {
    const { nickname, avatarData } = data;
    const idx = db.accounts.findIndex(a => a.nickname === nickname);
    if (idx !== -1) {
      db.accounts[idx].avatar = avatarData;
      saveDb();
      callback({ success: true, account: db.accounts[idx] });
    } else {
      callback({ error: 'not_found' });
    }
  });

  socket.on('toggle_ban', (nickname) => {
    const idx = db.accounts.findIndex(a => a.nickname === nickname);
    if (idx !== -1 && !db.accounts[idx].isAdmin) {
      db.accounts[idx].isBanned = !db.accounts[idx].isBanned;
      saveDb();
    }
  });

  socket.on('toggle_verify', (nickname) => {
    const idx = db.accounts.findIndex(a => a.nickname === nickname);
    if (idx !== -1) {
      db.accounts[idx].isVerified = !db.accounts[idx].isVerified;
      saveDb();
    }
  });

  // --- Posts ---
  socket.on('create_post', (data, callback) => {
    const { siteUrl, rating, description, author, country } = data;
    const post = {
      id: Date.now().toString(36) + Math.random().toString(36).substr(2, 5),
      siteUrl,
      rating,
      description,
      author,
      country,
      createdAt: Date.now(),
      likes: [],
      comments: []
    };
    db.posts.unshift(post);
    saveDb();
    if (callback) callback({ success: true });
  });

  socket.on('update_post', (data) => {
    const { id, rating, description } = data;
    const idx = db.posts.findIndex(p => p.id === id);
    if (idx !== -1) {
      db.posts[idx].rating = rating;
      db.posts[idx].description = description;
      db.posts[idx].editedAt = Date.now();
      saveDb();
    }
  });

  socket.on('delete_post', (id) => {
    db.posts = db.posts.filter(p => p.id !== id);
    saveDb();
  });

  socket.on('toggle_like', (data) => {
    const { postId, nickname } = data;
    const post = db.posts.find(p => p.id === postId);
    if (post) {
      if (!post.likes) post.likes = [];
      const likeIdx = post.likes.indexOf(nickname);
      if (likeIdx === -1) post.likes.push(nickname);
      else post.likes.splice(likeIdx, 1);
      saveDb();
    }
  });

  socket.on('add_comment', (data) => {
    const { postId, nickname, text } = data;
    const post = db.posts.find(p => p.id === postId);
    if (post) {
      if (!post.comments) post.comments = [];
      post.comments.push({
        id: Date.now().toString(36) + Math.random().toString(36).substr(2, 5),
        author: nickname,
        text: text,
        createdAt: Date.now()
      });
      saveDb();
    }
  });

  socket.on('delete_comment', (data) => {
    const { postId, commentId } = data;
    const post = db.posts.find(p => p.id === postId);
    if (post && post.comments) {
      post.comments = post.comments.filter(c => c.id !== commentId);
      saveDb();
    }
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Real-time Server is running on http://localhost:${PORT}`);
});
