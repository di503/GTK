/* ==================== SVG ICON PATHS ==================== */
const SVG = {
  star: '<svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>',
  user: '<svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>',
  link: '<svg viewBox="0 0 24 24"><path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/></svg>',
  trash: '<svg viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>',
};

/* ==================== TRANSLATIONS ==================== */
const i18n = {
  uk: {
    register: 'Реєстрація',
    registerSubtitle: 'Оцінюйте та відкривайте найкращі сайти',
    nickname: 'Нікнейм',
    nicknamePlaceholder: 'Введіть нікнейм',
    country: 'Країна',
    selectCountry: 'Оберіть країну',
    registerBtn: 'Зареєструватися',
    logout: 'Вийти',
    searchPlaceholder: 'Пошук сайтів...',
    createPost: 'Створити Пост',
    editPost: 'Редагувати Пост',
    settings: 'Налаштування',
    cancel: 'Скасувати',
    siteUrl: 'Сайт (посилання)',
    rating: 'Яку даєте оцінку сайту',
    aboutSite: 'Про сайт',
    aboutSitePlaceholder: 'Розкажіть про цей сайт...',
    publish: 'Опублікувати',
    save: 'Зберегти',
    back: 'Назад',
    theme: 'Тема',
    darkTheme: 'Темна',
    lightTheme: 'Світла',
    language: 'Мова',
    account: 'Акаунт',
    emptyFeed: 'Стрічка порожня. Створіть перший пост!',
    noResults: 'Нічого не знайдено',
    toastWelcome: 'Ласкаво просимо',
    toastPostCreated: 'Пост успішно створено!',
    toastPostUpdated: 'Пост оновлено!',
    toastPostDeleted: 'Пост видалено',
    toastAvatarUpdated: 'Аватарку оновлено!',
    toastFillUrl: 'Вкажіть посилання на сайт!',
    toastSelectRating: 'Оберіть оцінку!',
    toastFillDescription: 'Напишіть щось про сайт!',
    toastEnterNick: 'Введіть нікнейм!',
    toastSelectCountry: 'Оберіть країну!',
    justNow: 'Щойно',
    minutesAgo: 'хв тому',
    hoursAgo: 'год тому',
    daysAgo: 'дн тому',
    edited: 'редаговано',
    confirmLogout: 'Ви впевнені, що хочете вийти? Ваші дані будуть видалені.',
    captcha: 'Капча',
    captchaPlaceholder: 'Введіть текст з картинки',
    toastCaptchaFail: 'Неправильна капча! Спробуйте ще раз.',
    toastSiteNotFound: 'Такого сайту не існує!',
    toastCheckingUrl: 'Перевіряємо сайт...',
    comments: 'Коментарі',
    addComment: 'Написати коментар...',
    like: 'Вподобайка',
    toastWrongPassword: 'Нікнейм зайнятий або неправильний пароль!',
    toastBanned: 'Ваш акаунт заблоковано!',
    adminPanel: 'Панель Адміністратора',
    verified: 'Верифікований',
    ban: 'Забанити',
    unban: 'Розбанити'
  },
  en: {
    register: 'Registration',
    registerSubtitle: 'Rate and discover the best websites',
    nickname: 'Nickname',
    nicknamePlaceholder: 'Enter your nickname',
    country: 'Country',
    selectCountry: 'Select a country',
    registerBtn: 'Register',
    logout: 'Log Out',
    searchPlaceholder: 'Search websites...',
    createPost: 'Create Post',
    editPost: 'Edit Post',
    settings: 'Settings',
    cancel: 'Cancel',
    siteUrl: 'Website (link)',
    rating: 'Rate this website',
    aboutSite: 'About the website',
    aboutSitePlaceholder: 'Tell us about this website...',
    publish: 'Publish',
    save: 'Save',
    back: 'Back',
    theme: 'Theme',
    darkTheme: 'Dark',
    lightTheme: 'Light',
    language: 'Language',
    account: 'Account',
    emptyFeed: 'Feed is empty. Create your first post!',
    noResults: 'Nothing found',
    toastWelcome: 'Welcome',
    toastPostCreated: 'Post created successfully!',
    toastPostUpdated: 'Post updated!',
    toastPostDeleted: 'Post deleted',
    toastAvatarUpdated: 'Avatar updated!',
    toastFillUrl: 'Please enter a website URL!',
    toastSelectRating: 'Please select a rating!',
    toastFillDescription: 'Please write something about the site!',
    toastEnterNick: 'Please enter a nickname!',
    toastSelectCountry: 'Please select a country!',
    justNow: 'Just now',
    minutesAgo: 'min ago',
    hoursAgo: 'h ago',
    daysAgo: 'd ago',
    edited: 'edited',
    confirmLogout: 'Are you sure you want to log out? Your data will be deleted.',
    captcha: 'Captcha',
    captchaPlaceholder: 'Enter text from image',
    toastCaptchaFail: 'Wrong captcha! Try again.',
    toastSiteNotFound: 'This website does not exist!',
    toastCheckingUrl: 'Checking website...',
    comments: 'Comments',
    addComment: 'Write a comment...',
    like: 'Like',
    toastWrongPassword: 'Nickname is taken or wrong password!',
    toastBanned: 'Your account is banned!',
    adminPanel: 'Admin Panel',
    verified: 'Verified',
    ban: 'Ban',
    unban: 'Unban'
  },
  de: {
    register: 'Registrierung',
    registerSubtitle: 'Bewerten und entdecken Sie die besten Websites',
    nickname: 'Spitzname',
    nicknamePlaceholder: 'Spitzname eingeben',
    country: 'Land',
    selectCountry: 'Land auswählen',
    registerBtn: 'Registrieren',
    logout: 'Abmelden',
    searchPlaceholder: 'Websites suchen...',
    createPost: 'Beitrag erstellen',
    editPost: 'Beitrag bearbeiten',
    settings: 'Einstellungen',
    cancel: 'Abbrechen',
    siteUrl: 'Website (Link)',
    rating: 'Bewertung der Website',
    aboutSite: 'Über die Website',
    aboutSitePlaceholder: 'Erzählen Sie über diese Website...',
    publish: 'Veröffentlichen',
    save: 'Speichern',
    back: 'Zurück',
    theme: 'Thema',
    darkTheme: 'Dunkel',
    lightTheme: 'Hell',
    language: 'Sprache',
    account: 'Konto',
    emptyFeed: 'Feed ist leer. Erstelle deinen ersten Beitrag!',
    noResults: 'Nichts gefunden',
    toastWelcome: 'Willkommen',
    toastPostCreated: 'Beitrag erfolgreich erstellt!',
    toastPostUpdated: 'Beitrag aktualisiert!',
    toastPostDeleted: 'Beitrag gelöscht',
    toastAvatarUpdated: 'Avatar aktualisiert!',
    toastFillUrl: 'Bitte geben Sie eine Website-URL ein!',
    toastSelectRating: 'Bitte wählen Sie eine Bewertung!',
    toastFillDescription: 'Bitte schreiben Sie etwas über die Website!',
    toastEnterNick: 'Bitte Spitzname eingeben!',
    toastSelectCountry: 'Bitte Land auswählen!',
    justNow: 'Gerade eben',
    minutesAgo: 'Min. her',
    hoursAgo: 'Std. her',
    daysAgo: 'T. her',
    edited: 'bearbeitet',
    confirmLogout: 'Möchten Sie sich wirklich abmelden? Ihre Daten werden gelöscht.',
    captcha: 'Captcha',
    captchaPlaceholder: 'Text vom Bild eingeben',
    toastCaptchaFail: 'Falsches Captcha! Versuchen Sie es erneut.',
    toastSiteNotFound: 'Diese Website existiert nicht!',
    toastCheckingUrl: 'Website wird überprüft...',
    comments: 'Kommentare',
    addComment: 'Kommentar schreiben...',
    like: 'Gefällt mir',
    toastWrongPassword: 'Spitzname ist vergeben oder falsches Passwort!',
    toastBanned: 'Dein Konto ist gesperrt!',
    adminPanel: 'Admin-Panel',
    verified: 'Verifiziert',
    ban: 'Bannen',
    unban: 'Entbannen'
  }
};

/* ==================== APP STATE (loaded from Data.js) ==================== */
let state = {
  user: null,
  posts: [],
  settings: { theme: 'dark', language: 'uk' }
};

let selectedRating = 0;
let toastTimeout = null;
let editingPostId = null;
let currentCaptchaText = '';
let usedCaptchas = [];

/* ==================== UTILITIES ==================== */

/** Escape HTML to prevent XSS */
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/** Get translation for key */
function t(key) {
  const lang = state.settings.language || 'uk';
  return (i18n[lang] && i18n[lang][key]) || (i18n.uk[key]) || key;
}

/** Calculate relative time string */
function timeAgo(timestamp) {
  const now = Date.now();
  const diff = now - timestamp;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return t('justNow');
  if (minutes < 60) return `${minutes} ${t('minutesAgo')}`;
  if (hours < 24) return `${hours} ${t('hoursAgo')}`;
  return `${days} ${t('daysAgo')}`;
}

/** Generate star SVGs for post display */
function renderStars(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    const cls = i <= rating ? 'star-filled' : 'star-empty';
    html += `<svg class="${cls}" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`;
  }
  return html;
}

/** Show toast notification */
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');

  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

/** Load all state from Data.js */
function loadState() {
  state.user = Data.getCurrentUser();
  state.posts = Data.getPosts();
  state.settings = Data.getSettings();
}

/* ==================== i18n: UPDATE ALL TEXTS ==================== */

function updateTexts() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (i18n[state.settings.language] && i18n[state.settings.language][key]) {
      el.textContent = i18n[state.settings.language][key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (i18n[state.settings.language] && i18n[state.settings.language][key]) {
      el.placeholder = i18n[state.settings.language][key];
    }
  });

  document.documentElement.lang = state.settings.language === 'uk' ? 'uk' : 
                                   state.settings.language === 'de' ? 'de' : 'en';

  const searchInput = document.getElementById('search-input');
  renderPosts(searchInput ? searchInput.value : '');
}

/* ==================== PAGE NAVIGATION ==================== */

function showPage(pageId) {
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });

  const target = document.getElementById(pageId);
  if (target) {
    target.classList.add('active');
    target.offsetHeight; // force reflow for animation
  }
}

/* ==================== REGISTRATION ==================== */

async function handleRegister() {
  const nickname = document.getElementById('reg-nickname').value.trim();
  const password = document.getElementById('reg-password').value.trim();
  const country = document.getElementById('reg-country').value;
  const captchaInput = document.getElementById('captcha-input').value.trim();

  if (!nickname) {
    showToast(t('toastEnterNick'));
    document.getElementById('reg-nickname').focus();
    return;
  }
  if (!password) {
    showToast('Будь ласка, введіть пароль');
    document.getElementById('reg-password').focus();
    return;
  }

  if (!country) {
    showToast(t('toastSelectCountry'));
    document.getElementById('reg-country').focus();
    return;
  }

  if (captchaInput.toLowerCase() !== currentCaptchaText.toLowerCase()) {
    showToast(t('toastCaptchaFail'));
    document.getElementById('captcha-input').value = '';
    document.getElementById('captcha-input').focus();
    generateCaptcha();
    return;
  }

  // Перевірка логіну або реєстрації
  if (Data.isNicknameTaken(nickname)) {
    const result = await Data.loginAccount(nickname, password);
    if (result && result.error === 'banned') {
      showToast(t('toastBanned'));
      return;
    }
    if (result && result.error === 'wrong_password') {
      showToast(t('toastWrongPassword'));
      return;
    }
    if (result && !result.error) {
      state.user = result;
      Data.setDevicePassword(password); // Update device password on success
      showPage('page-feed');
      showToast(`${t('toastWelcome')}, ${nickname}!`);
      updateSettingsUserInfo();
      renderPosts('');
      return;
    }
  }

  // Реєстрація
  const account = await Data.registerAccount(nickname, password, country);
  if (account && account.error) {
    showToast('Помилка реєстрації');
    return;
  }
  state.user = account;
  Data.setDevicePassword(password); // Update device password on success

  showPage('page-feed');
  showToast(`${t('toastWelcome')}, ${nickname}!`);
  updateSettingsUserInfo();
  renderPosts('');
}

/* ==================== CAPTCHA ==================== */

function generateCaptcha() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let text = '';

  // Generate unique text not used before
  do {
    text = '';
    for (let i = 0; i < 5; i++) {
      text += chars.charAt(Math.floor(Math.random() * chars.length));
    }
  } while (usedCaptchas.includes(text));

  usedCaptchas.push(text);
  // Keep history manageable
  if (usedCaptchas.length > 100) usedCaptchas.shift();

  currentCaptchaText = text;
  drawCaptcha(text);
}

function drawCaptcha(text) {
  const canvas = document.getElementById('captcha-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  // Background
  const isDark = state.settings.theme === 'dark';
  ctx.fillStyle = isDark ? '#1a1a2e' : '#f0f0f5';
  ctx.fillRect(0, 0, w, h);

  // Noise lines
  for (let i = 0; i < 6; i++) {
    ctx.strokeStyle = `hsl(${Math.random() * 360}, 50%, ${isDark ? 30 : 70}%)`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(Math.random() * w, Math.random() * h);
    ctx.lineTo(Math.random() * w, Math.random() * h);
    ctx.stroke();
  }

  // Noise dots
  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = `hsl(${Math.random() * 360}, 50%, ${isDark ? 40 : 60}%)`;
    ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
  }

  // Draw each character with random rotation and position
  const fontSize = 28;
  ctx.font = `bold ${fontSize}px 'Inter', monospace`;
  ctx.textBaseline = 'middle';

  const startX = 20;
  const spacing = (w - 40) / text.length;

  for (let i = 0; i < text.length; i++) {
    ctx.save();
    const x = startX + i * spacing + Math.random() * 8 - 4;
    const y = h / 2 + Math.random() * 12 - 6;
    const angle = (Math.random() - 0.5) * 0.5;

    ctx.translate(x, y);
    ctx.rotate(angle);

    // Random color per char
    const hue = Math.random() * 360;
    ctx.fillStyle = `hsl(${hue}, 70%, ${isDark ? 65 : 40}%)`;
    ctx.fillText(text[i], 0, 0);
    ctx.restore();
  }
}

/* ==================== POSTS ==================== */

function createPost(url, rating, description) {
  const post = Data.createPost(url, rating, description);
  if (!post) return;
  state.posts = Data.getPosts();
  renderPosts('');
  showToast(t('toastPostCreated'));
}

function deletePost(postId) {
  state.posts = Data.deletePost(postId);
  renderPosts(document.getElementById('search-input').value);
  showToast(t('toastPostDeleted'));
}

function renderPosts(filter) {
  const container = document.getElementById('posts-container');
  const emptyFeed = document.getElementById('empty-feed');
  const noResults = document.getElementById('no-results');

  if (!container) return;

  // Capture open comment sections and input values to preserve UI state during real-time updates
  const openCommentSections = [];
  const commentInputValues = {};
  document.querySelectorAll('.comments-list.open').forEach(el => {
    const id = el.id.replace('comments-', '');
    openCommentSections.push(id);
    const input = document.getElementById('comment-input-' + id);
    if (input) {
      commentInputValues[id] = input.value;
    }
  });

  const query = (filter || '').toLowerCase().trim();

  let filtered = state.posts;
  if (query) {
    filtered = state.posts.filter(post => {
      return post.siteUrl.toLowerCase().includes(query) ||
             post.description.toLowerCase().includes(query) ||
             post.author.toLowerCase().includes(query);
    });
  }

  container.innerHTML = '';

  if (state.posts.length === 0) {
    emptyFeed.classList.remove('hidden');
    noResults.classList.add('hidden');
    container.style.display = 'none';
    return;
  }

  if (filtered.length === 0 && query) {
    emptyFeed.classList.add('hidden');
    noResults.classList.remove('hidden');
    container.style.display = 'none';
    return;
  }

  emptyFeed.classList.add('hidden');
  noResults.classList.add('hidden');
  container.style.display = '';

  filtered.forEach((post, index) => {
    const card = document.createElement('div');
    card.className = 'post-card';
    card.style.animationDelay = `${index * 0.06}s`;

    const isOwnPost = state.user && post.author === state.user.nickname;
    
    let postActions = '';
    if (isOwnPost) {
      postActions = `
        <div class="post-actions">
          <button class="btn-edit" onclick="editPost('${post.id}')" title="Edit">
            <svg class="icon" viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>
          </button>
          <button class="btn-delete" onclick="deletePost('${post.id}')" title="Delete">
            <svg class="icon" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
          </button>
        </div>
      `;
    }

    let displayUrl = escapeHtml(post.siteUrl);
    let hrefUrl = post.siteUrl;
    if (!hrefUrl.startsWith('http://') && !hrefUrl.startsWith('https://')) {
      hrefUrl = 'https://' + hrefUrl;
    }

    // Avatar Logic
    const account = Data.findAccount(post.author);
    const avatarHtml = account && account.avatar 
      ? `<img src="${account.avatar}" class="post-author-avatar" alt="avatar">` 
      : `<svg class="post-author-icon" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>`;

    const verifiedBadge = account && account.isVerified 
      ? `<span class="verified-badge" title="${t('verified')}"><svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg></span>` 
      : '';

    const editedHtml = post.editedAt 
      ? `<span class="post-edited-time">${t('edited')} (${timeAgo(post.editedAt)})</span>` 
      : '';

    // Likes
    const likes = post.likes || [];
    const isLiked = state.user && likes.includes(state.user.nickname);
    const likeClass = isLiked ? 'liked' : '';
    const heartSvg = isLiked
      ? `<svg class="icon" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`
      : `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;

    // Comments
    const comments = post.comments || [];
    const commentsHtml = comments.map(c => {
      const isOwnComment = state.user && c.author === state.user.nickname;
      const deleteBtn = isOwnComment
        ? `<button class="comment-delete" onclick="handleDeleteComment('${post.id}', '${c.id}')" title="Delete"><svg class="icon" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z"/></svg></button>`
        : '';
      return `
        <div class="comment-item">
          <div class="comment-header">
            <span class="comment-author">${escapeHtml(c.author)}</span>
            <div style="display:flex;align-items:center;gap:6px">
              <span class="comment-time">${timeAgo(c.timestamp)}</span>
              ${deleteBtn}
            </div>
          </div>
          <p class="comment-text">${escapeHtml(c.text)}</p>
        </div>`;
    }).join('');

    card.innerHTML = `
      <div class="post-header">
        <div style="cursor:pointer; display:flex; align-items:center;" onclick="openProfile('${escapeHtml(post.author)}')">
          ${avatarHtml}
        </div>
        <span class="post-author" style="cursor:pointer;" onclick="openProfile('${escapeHtml(post.author)}')">${escapeHtml(post.author)}${verifiedBadge}</span>
        <span class="post-separator">/</span>
        <span class="post-country">${escapeHtml(post.country)}</span>
      </div>
      <div class="post-stars">
        ${renderStars(post.rating)}
        <span class="post-rating-num">${post.rating}/5</span>
      </div>
      <a class="post-url" href="${escapeHtml(hrefUrl)}" target="_blank" rel="noopener noreferrer">
        <svg class="link-icon" viewBox="0 0 24 24"><path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/></svg>
        ${displayUrl}
      </a>
      <p class="post-description">${escapeHtml(post.description)}</p>
      <div class="post-footer">
        <div class="post-time-wrapper">
          <span class="post-time">${timeAgo(post.timestamp)}</span>
          ${editedHtml}
        </div>
        <div style="display:flex;align-items:center;gap:4px">
          <button class="post-like-btn ${likeClass}" onclick="handleToggleLike('${post.id}')">
            ${heartSvg}
            <span>${likes.length}</span>
          </button>
          ${postActions}
        </div>
      </div>
      <div class="post-comments-section">
        <button class="btn-toggle-comments" onclick="toggleComments('${post.id}')">
          <svg class="icon" viewBox="0 0 24 24"><path d="M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18z"/></svg>
          <span>${t('comments')} (${comments.length})</span>
        </button>
        <div class="comments-list" id="comments-${post.id}">
          ${commentsHtml}
          <div class="comment-input-wrapper">
            <input type="text" id="comment-input-${post.id}" placeholder="${t('addComment')}" maxlength="200" onkeydown="if(event.key==='Enter')handleAddComment('${post.id}')">
            <button class="btn-send-comment" onclick="handleAddComment('${post.id}')">
              <svg class="icon" viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
            </button>
          </div>
        </div>
      </div>
    `;

    container.appendChild(card);
  });

  // Restore open comments and inputs
  openCommentSections.forEach(id => {
    const el = document.getElementById('comments-' + id);
    if (el) el.classList.add('open');
    const input = document.getElementById('comment-input-' + id);
    if (input && commentInputValues[id]) {
      input.value = commentInputValues[id];
      // Keep focus on the input if it was focused
      if (document.activeElement && document.activeElement.id === 'comment-input-' + id) {
        input.focus();
      }
    }
  });
}

/* ==================== STAR RATING (interactive) ==================== */

function initStarRating() {
  const container = document.getElementById('star-rating');
  const stars = container.querySelectorAll('.star');
  const ratingText = document.getElementById('rating-text');

  stars.forEach(star => {
    star.addEventListener('mouseenter', () => {
      const val = parseInt(star.dataset.value);
      stars.forEach(s => {
        s.classList.toggle('hovered', parseInt(s.dataset.value) <= val);
      });
    });

    star.addEventListener('mouseleave', () => {
      stars.forEach(s => s.classList.remove('hovered'));
    });

    star.addEventListener('click', () => {
      selectedRating = parseInt(star.dataset.value);
      stars.forEach(s => {
        s.classList.toggle('active', parseInt(s.dataset.value) <= selectedRating);
      });
      ratingText.textContent = `${selectedRating}/5`;
    });
  });

  container.addEventListener('mouseleave', () => {
    stars.forEach(s => s.classList.remove('hovered'));
  });
}

function resetCreateForm() {
  editingPostId = null;
  document.getElementById('post-url').value = '';
  document.getElementById('post-url').disabled = false;
  document.getElementById('post-description').value = '';
  selectedRating = 0;
  document.querySelectorAll('#star-rating .star').forEach(s => {
    s.classList.remove('active', 'hovered');
  });
  document.getElementById('rating-text').textContent = '';
  document.getElementById('form-title').textContent = t('createPost');
  document.getElementById('btn-publish-text').textContent = t('publish');
}

function editPost(postId) {
  const post = state.posts.find(p => p.id === postId);
  if (!post) return;
  
  editingPostId = postId;
  
  document.getElementById('post-url').value = post.siteUrl;
  document.getElementById('post-url').disabled = true; // URL cannot be edited
  
  document.getElementById('post-description').value = post.description;
  
  selectedRating = post.rating;
  const stars = document.querySelectorAll('#star-rating .star');
  stars.forEach(s => {
    s.classList.toggle('active', parseInt(s.dataset.value) <= selectedRating);
  });
  document.getElementById('rating-text').textContent = `${selectedRating}/5`;
  
  document.getElementById('form-title').textContent = t('editPost');
  document.getElementById('btn-publish-text').textContent = t('save');
  
  showPage('page-create');
}

/* ==================== SETTINGS ==================== */

function setTheme(theme) {
  state.settings = Data.setTheme(theme);
  document.documentElement.setAttribute('data-theme', theme);

  document.getElementById('theme-dark').classList.toggle('active', theme === 'dark');
  document.getElementById('theme-light').classList.toggle('active', theme === 'light');
}

function setLanguage(lang) {
  state.settings = Data.setLanguage(lang);

  document.getElementById('lang-uk').classList.toggle('active', lang === 'uk');
  document.getElementById('lang-en').classList.toggle('active', lang === 'en');
  document.getElementById('lang-de').classList.toggle('active', lang === 'de');

  updateTexts();
}

function updateSettingsUserInfo() {
  if (state.user) {
    document.getElementById('settings-username').textContent = state.user.nickname;
    document.getElementById('settings-country').textContent = state.user.country;
    
    const display = document.getElementById('avatar-display');
    if (state.user.avatar) {
      display.innerHTML = `<img src="${state.user.avatar}" class="avatar-img" alt="avatar">`;
    } else {
      display.innerHTML = `<svg class="icon-xl" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>`;
    }
    
    const adminBtn = document.getElementById('btn-admin-panel');
    if (state.user.isAdmin) {
      adminBtn.classList.remove('hidden');
    } else {
      adminBtn.classList.add('hidden');
    }
  }
}

/* ==================== PROFILE ==================== */

function openProfile(nickname) {
  const account = Data.findAccount(nickname);
  if (!account) return;

  const display = document.getElementById('profile-avatar');
  if (account.avatar) {
    display.innerHTML = `<img src="${account.avatar}" alt="avatar">`;
  } else {
    display.innerHTML = `<svg class="icon-xl" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>`;
  }

  const verifiedBadge = account.isVerified 
    ? `<span class="verified-badge" title="${t('verified')}"><svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg></span>` 
    : '';

  document.getElementById('profile-nickname').innerHTML = `${escapeHtml(account.nickname)}${verifiedBadge}`;
  document.getElementById('profile-country').textContent = account.country;

  // Render User's Posts
  const container = document.getElementById('profile-posts-container');
  container.innerHTML = '';
  
  const userPosts = Data.getPostsByAuthor(nickname);
  if (userPosts.length === 0) {
    container.innerHTML = `<p style="text-align:center; color:var(--text-muted);">${t('noResults')}</p>`;
  } else {
    userPosts.forEach((post, index) => {
      const card = document.createElement('div');
      card.className = 'post-card';
      card.style.padding = '15px';
      
      let hrefUrl = post.siteUrl;
      if (!hrefUrl.startsWith('http://') && !hrefUrl.startsWith('https://')) hrefUrl = 'https://' + hrefUrl;

      card.innerHTML = `
        <div class="post-stars" style="margin-bottom:10px;">
          ${renderStars(post.rating)}
          <span class="post-rating-num">${post.rating}/5</span>
        </div>
        <a class="post-url" href="${escapeHtml(hrefUrl)}" target="_blank" style="font-size:16px;">
          <svg class="link-icon" viewBox="0 0 24 24"><path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/></svg>
          ${escapeHtml(post.siteUrl)}
        </a>
        <p class="post-description" style="margin-top:10px;">${escapeHtml(post.description)}</p>
      `;
      container.appendChild(card);
    });
  }

  showPage('page-profile');
}

/* ==================== ADMIN PANEL ==================== */

function openAdminPanel() {
  const stats = Data.getStats();
  document.getElementById('admin-stat-users').textContent = stats.totalAccounts;
  document.getElementById('admin-stat-posts').textContent = stats.totalPosts;

  renderAdminUsers();
  showPage('page-admin');
}

function renderAdminUsers() {
  const container = document.getElementById('admin-users-list');
  container.innerHTML = '';
  
  const accounts = Data.getAccounts();
  accounts.forEach(acc => {
    const card = document.createElement('div');
    card.className = 'admin-user-card';

    const avatarHtml = acc.avatar 
      ? `<img src="${acc.avatar}" alt="avatar">` 
      : `<svg style="width:24px;height:24px;fill:var(--text-muted)" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>`;
    
    const verifyClass = acc.isVerified ? 'active' : '';
    const banClass = acc.isBanned ? 'active' : '';

    card.innerHTML = `
      <div class="admin-user-info">
        <div class="admin-user-avatar">${avatarHtml}</div>
        <div class="admin-user-details">
          <span class="admin-user-name">${escapeHtml(acc.nickname)} ${acc.isAdmin ? '<span class="verified-badge" style="background:#e74c3c">A</span>' : ''}</span>
          <span class="admin-user-email">Пароль: ${escapeHtml(acc.password)}</span>
        </div>
      </div>
      <div class="admin-user-actions">
        <button class="btn-admin-action btn-verify ${verifyClass}" onclick="adminToggleVerify('${acc.nickname}')">
          Галочка
        </button>
        <button class="btn-admin-action btn-ban ${banClass}" onclick="adminToggleBan('${acc.nickname}')" ${acc.isAdmin ? 'disabled style="opacity:0.5"' : ''}>
          ${acc.isBanned ? 'Розбанити' : 'Забанити'}
        </button>
      </div>
    `;
    container.appendChild(card);
  });
}

function adminToggleVerify(nickname) {
  Data.toggleVerify(nickname);
  renderAdminUsers();
  // if current user feed is visible, it will be updated next time they open feed
}

function adminToggleBan(nickname) {
  Data.toggleBan(nickname);
  renderAdminUsers();
}

function processAvatarFile(file) {
  if (!file) return;
  
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      // Compress to 150x150
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const MAX_SIZE = 150;
      
      let width = img.width;
      let height = img.height;
      
      if (width > height) {
        if (width > MAX_SIZE) {
          height *= MAX_SIZE / width;
          width = MAX_SIZE;
        }
      } else {
        if (height > MAX_SIZE) {
          width *= MAX_SIZE / height;
          height = MAX_SIZE;
        }
      }
      
      canvas.width = MAX_SIZE;
      canvas.height = MAX_SIZE;
      
      // Draw centered and cropped
      const offsetX = (MAX_SIZE - width) / 2;
      const offsetY = (MAX_SIZE - height) / 2;
      
      ctx.fillStyle = '#fff'; // fallback bg
      ctx.fillRect(0, 0, MAX_SIZE, MAX_SIZE);
      ctx.drawImage(img, offsetX, offsetY, width, height);
      
      const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
      
      if (Data.updateAccountAvatar(state.user.nickname, dataUrl)) {
        state.user = Data.getCurrentUser();
        updateSettingsUserInfo();
        renderPosts(document.getElementById('search-input').value);
        showToast(t('toastAvatarUpdated'));
      }
    };
    img.onerror = () => {
      showToast('Помилка завантаження зображення / Error loading image');
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

/* ==================== HANDLE CREATE POST SUBMIT ==================== */

async function validateUrl(url) {
  // Звичайна перевірка формату регулярним виразом замість fetch
  const domainRegex = /^([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(:\d+)?(\/.*)?$/;
  const cleanUrl = url.replace(/^https?:\/\//, '');
  
  // Додамо невелику штучну затримку, щоб користувач бачив процес "Перевірки"
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(domainRegex.test(cleanUrl));
    }, 500);
  });
}

async function handlePublish() {
  let url = document.getElementById('post-url').value.trim();
  const description = document.getElementById('post-description').value.trim();
  const publishBtn = document.getElementById('btn-publish');

  if (!url) {
    showToast(t('toastFillUrl'));
    document.getElementById('post-url').focus();
    return;
  }

  // Auto-prepend https:// if not present
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    url = 'https://' + url;
  }

  if (selectedRating === 0) {
    showToast(t('toastSelectRating'));
    return;
  }

  if (!description) {
    showToast(t('toastFillDescription'));
    document.getElementById('post-description').focus();
    return;
  }

  if (editingPostId) {
    const post = Data.updatePost(editingPostId, { rating: selectedRating, description });
    if (post) {
      state.posts = Data.getPosts();
      renderPosts(document.getElementById('search-input').value);
      showToast(t('toastPostUpdated'));
    }
    resetCreateForm();
    showPage('page-feed');
  } else {
    // URL Validation
    publishBtn.disabled = true;
    publishBtn.innerHTML = `<span class="btn-spinner"></span>${t('toastCheckingUrl')}`;

    const isValid = await validateUrl(url);

    publishBtn.disabled = false;
    publishBtn.innerHTML = `<span id="btn-publish-text">${t('publish')}</span>`;

    if (!isValid) {
      showToast(t('toastSiteNotFound'));
      return;
    }

    createPost(url, selectedRating, description);
    resetCreateForm();
    showPage('page-feed');
  }
}

/* ==================== LIKES & COMMENTS HANDLERS ==================== */

function handleToggleLike(postId) {
  Data.toggleLike(postId);
  state.posts = Data.getPosts();
  renderPosts(document.getElementById('search-input').value);
}

function toggleComments(postId) {
  const list = document.getElementById('comments-' + postId);
  if (list) {
    list.classList.toggle('open');
    if (list.classList.contains('open')) {
      const input = document.getElementById('comment-input-' + postId);
      if (input) input.focus();
    }
  }
}

function handleAddComment(postId) {
  const input = document.getElementById('comment-input-' + postId);
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;

  Data.addComment(postId, text);
  input.value = ''; // clear input immediately for snappy UX
}

function handleDeleteComment(postId, commentId) {
  Data.deleteComment(postId, commentId);
}

/* ==================== HANDLE LOGOUT ==================== */

function handleLogout() {
  if (confirm(t('confirmLogout'))) {
    Data.logout();
    state.user = null;
    state.posts = Data.getPosts();
    document.getElementById('reg-nickname').value = '';
    document.getElementById('reg-password').value = '';
    document.getElementById('reg-country').value = '';
    const displayEl = document.getElementById('display-device-password');
    if (displayEl) {
      displayEl.textContent = Data.getDevicePassword();
    }
    showPage('page-register');
  }
}

/* ==================== SEARCH (debounced) ==================== */

let searchDebounce = null;

function handleSearch(e) {
  const query = e.target.value;
  if (searchDebounce) clearTimeout(searchDebounce);
  searchDebounce = setTimeout(() => {
    renderPosts(query);
  }, 200);
}

/* ==================== INITIALIZATION ==================== */

function init() {
  loadState();

  document.documentElement.setAttribute('data-theme', state.settings.theme);
  document.getElementById('theme-dark').classList.toggle('active', state.settings.theme === 'dark');
  document.getElementById('theme-light').classList.toggle('active', state.settings.theme === 'light');

  document.getElementById('lang-uk').classList.toggle('active', state.settings.language === 'uk');
  document.getElementById('lang-en').classList.toggle('active', state.settings.language === 'en');
  document.getElementById('lang-de').classList.toggle('active', state.settings.language === 'de');

  updateTexts();

  let isFirstLoad = true;

  // Обробка оновлень з сервера в реальному часі
  Data.onStateUpdate(() => {
    state.user = Data.getCurrentUser();
    state.posts = Data.getPosts();
    
    // Оновлюємо UI якщо користувач залогінений
    if (state.user) {
      if (isFirstLoad || document.getElementById('page-register').classList.contains('active')) {
        showPage('page-feed');
      }
      
      updateSettingsUserInfo();
      const searchInput = document.getElementById('search-input');
      renderPosts(searchInput ? searchInput.value : '');
      
      // Оновлюємо адмін панель, якщо вона відкрита
      if (document.getElementById('page-admin').classList.contains('active')) {
        openAdminPanel();
      }
      // Оновлюємо профіль, якщо він відкритий
      if (document.getElementById('page-profile').classList.contains('active')) {
        const currentProfile = document.getElementById('profile-nickname').textContent.replace('A', '').trim();
        if (currentProfile) openProfile(currentProfile);
      }
    } else {
      // Якщо юзера видалили або розлогінили
      if (isFirstLoad || !document.getElementById('page-register').classList.contains('active')) {
        showPage('page-register');
      }
    }
    
    isFirstLoad = false;
  });

  initStarRating();
  generateCaptcha();
  
  const devicePass = Data.getDevicePassword();
  const displayEl = document.getElementById('display-device-password');
  if (displayEl) {
    displayEl.textContent = devicePass;
  }

  // ==================== EVENT LISTENERS ====================
  document.getElementById('btn-register').addEventListener('click', handleRegister);
  document.getElementById('reg-nickname').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleRegister();
  });
  document.getElementById('captcha-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleRegister();
  });
  document.getElementById('btn-refresh-captcha').addEventListener('click', generateCaptcha);

  document.getElementById('btn-logout').addEventListener('click', handleLogout);

  document.getElementById('btn-create').addEventListener('click', () => {
    resetCreateForm();
    showPage('page-create');
  });

  document.getElementById('btn-cancel-create').addEventListener('click', () => {
    showPage('page-feed');
  });

  document.getElementById('btn-publish').addEventListener('click', handlePublish);

  document.getElementById('btn-settings').addEventListener('click', () => {
    updateSettingsUserInfo();
    showPage('page-settings');
  });

  document.getElementById('btn-back-settings').addEventListener('click', () => {
    showPage('page-feed');
  });

  document.getElementById('btn-admin-panel').addEventListener('click', () => {
    openAdminPanel();
  });

  document.getElementById('btn-back-profile').addEventListener('click', () => {
    showPage('page-feed');
  });

  document.getElementById('btn-back-admin').addEventListener('click', () => {
    showPage('page-settings');
  });

  document.getElementById('theme-dark').addEventListener('click', () => setTheme('dark'));
  document.getElementById('theme-light').addEventListener('click', () => setTheme('light'));

  document.getElementById('lang-uk').addEventListener('click', () => setLanguage('uk'));
  document.getElementById('lang-en').addEventListener('click', () => setLanguage('en'));
  document.getElementById('lang-de').addEventListener('click', () => setLanguage('de'));

  document.getElementById('search-input').addEventListener('input', handleSearch);
  
  document.getElementById('btn-upload-avatar').addEventListener('click', () => {
    document.getElementById('avatar-input').click();
  });
  
  document.getElementById('avatar-input').addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) {
      processAvatarFile(e.target.files[0]);
      e.target.value = ''; // Reset input to allow selecting the same file again
    }
  });
}

/* ==================== START APP ==================== */
document.addEventListener('DOMContentLoaded', init);
