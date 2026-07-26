/**
 * Data.js
 * (Перероблено для роботи з Node.js + Socket.IO)
 */

window.Data = (function() {
  const socket = io(); // Підключення до сервера
  
  let localDb = {
    accounts: [],
    posts: []
  };

  let currentUser = null;
  let stateUpdateCallback = null;

  // Отримання початкових налаштувань (локально)
  function _readSettings() {
    try {
      const raw = localStorage.getItem('rtw_settings');
      return raw ? JSON.parse(raw) : { theme: 'dark', language: 'uk' };
    } catch(e) { return { theme: 'dark', language: 'uk' }; }
  }

  function _writeSettings(val) {
    localStorage.setItem('rtw_settings', JSON.stringify(val));
  }

  // Відновлення поточної сесії користувача з localStorage
  function _readSession() {
    try {
      const raw = localStorage.getItem('rtw_session');
      return raw ? JSON.parse(raw) : null;
    } catch(e) { return null; }
  }
  function _writeSession(val) {
    if (val) localStorage.setItem('rtw_session', JSON.stringify(val));
    else localStorage.removeItem('rtw_session');
  }

  // Обробка оновлень з сервера
  socket.on('state_update', (db) => {
    localDb = db;
    // Оновлюємо поточного юзера з нових даних
    if (currentUser) {
      const updated = localDb.accounts.find(a => a.nickname === currentUser.nickname);
      if (updated) currentUser = updated;
      else {
        currentUser = null; // Акаунт видалено
        _writeSession(null);
      }
    } else {
      // Спроба відновити сесію після завантаження бази
      const session = _readSession();
      if (session) {
        currentUser = localDb.accounts.find(a => a.nickname === session.nickname) || null;
        if (!currentUser) _writeSession(null);
      }
    }
    
    if (stateUpdateCallback) {
      stateUpdateCallback();
    }
  });

  // Пароль девайсу
  function getDevicePassword() {
    let pass = localStorage.getItem('rtw_device_password');
    if (!pass) {
      pass = Math.random().toString(36).slice(-8) + Math.random().toString(36).slice(-8);
      localStorage.setItem('rtw_device_password', pass);
    }
    return pass;
  }

  function setDevicePassword(password) {
    localStorage.setItem('rtw_device_password', password);
  }

  // Читання (синхронно з кешу)
  function getAccounts() { return localDb.accounts; }
  function getPosts() { return localDb.posts; }
  
  function getPostsByAuthor(authorNickname) {
    return localDb.posts.filter(p => p.author === authorNickname);
  }
  
  function findAccount(nickname) {
    return localDb.accounts.find(acc => acc.nickname === nickname);
  }

  function isNicknameTaken(nickname) {
    return localDb.accounts.some(acc => acc.nickname.toLowerCase() === nickname.toLowerCase());
  }

  function getStats() {
    return {
      totalAccounts: localDb.accounts.length,
      totalPosts: localDb.posts.length
    };
  }

  // Поточний користувач
  function getCurrentUser() {
    if (!currentUser) {
      const session = _readSession();
      if (session) {
        currentUser = findAccount(session.nickname);
      }
    }
    return currentUser;
  }
  function setCurrentUser(account) {
    currentUser = account;
    _writeSession({ nickname: account.nickname });
  }
  function logout() {
    currentUser = null;
    _writeSession(null);
  }

  // Налаштування
  function getSettings() { return _readSettings(); }
  function setTheme(theme) {
    const s = _readSettings();
    s.theme = theme;
    _writeSettings(s);
    return s;
  }
  function setLanguage(lang) {
    const s = _readSettings();
    s.language = lang;
    _writeSettings(s);
    return s;
  }

  // Запис (Асинхронно через WebSocket)
  
  // Повертає Promise для app.js
  function registerAccount(nickname, password, country) {
    return new Promise((resolve) => {
      socket.emit('register', { nickname, password, country }, (response) => {
        if (response.error) resolve(response);
        else {
          setCurrentUser(response.account);
          resolve(response.account);
        }
      });
    });
  }

  function loginAccount(nickname, password) {
    return new Promise((resolve) => {
      socket.emit('login', { nickname, password }, (response) => {
        if (response.error) resolve(response);
        else {
          setCurrentUser(response.account);
          resolve(response.account);
        }
      });
    });
  }

  function updateAccountAvatar(nickname, avatarData) {
    socket.emit('update_avatar', { nickname, avatarData }, (res) => {
      if (res.success && currentUser && currentUser.nickname === nickname) {
        currentUser = res.account;
      }
    });
  }

  function toggleBan(nickname) {
    socket.emit('toggle_ban', nickname);
  }

  function toggleVerify(nickname) {
    socket.emit('toggle_verify', nickname);
  }

  function createPost(siteUrl, rating, description) {
    if (!currentUser) return;
    socket.emit('create_post', {
      siteUrl,
      rating,
      description,
      author: currentUser.nickname,
      country: currentUser.country
    });
  }

  function updatePost(id, updates) {
    socket.emit('update_post', { id, ...updates });
  }

  function deletePost(id) {
    socket.emit('delete_post', id);
  }

  function toggleLike(postId) {
    if (!currentUser) return;
    socket.emit('toggle_like', { postId, nickname: currentUser.nickname });
  }

  function addComment(postId, text) {
    if (!currentUser) return;
    socket.emit('add_comment', { postId, nickname: currentUser.nickname, text });
  }

  function deleteComment(postId, commentId) {
    socket.emit('delete_comment', { postId, commentId });
  }

  return {
    onStateUpdate: (cb) => { stateUpdateCallback = cb; },
    
    // Auth & Device
    getDevicePassword,
    setDevicePassword,
    registerAccount,
    loginAccount,
    isNicknameTaken,
    findAccount,
    updateAccountAvatar,
    getAccounts,
    toggleBan,
    toggleVerify,

    // Current User
    getCurrentUser,
    logout,

    // Posts
    getPosts,
    getPostsByAuthor,
    createPost,
    updatePost,
    deletePost,
    toggleLike,
    addComment,
    deleteComment,

    // Stats & Settings
    getStats,
    getSettings,
    setTheme,
    setLanguage
  };
})();
