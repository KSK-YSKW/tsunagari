// ============================================================
// main.js - つながりアプリ（全部入り版）
//
// このファイル1本にすべて入っています：
//   ① スタイル（CSS）
//   ② データ保存（localStorage）
//   ③ 画面のHTML
//   ④ アプリのロジック
// ============================================================


// ============================================================
// ① スタイル（CSS）
// ============================================================
const css = `
  :root {
    --green:        #3a8a5a;
    --green-light:  #e8f5ee;
    --green-mid:    #b2d8c1;
    --orange:       #d4760a;
    --orange-light: #fff3e0;
    --blue:         #1a6db5;
    --blue-light:   #e3f2fd;
    --text:         #1a1a1a;
    --text-sub:     #555;
    --bg:           #f4f6f4;
    --white:        #ffffff;
    --border:       #d4d9d4;
    --radius:       16px;
    --shadow:       0 2px 10px rgba(0,0,0,0.08);
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'Hiragino Kaku Gothic ProN', 'Meiryo', 'Yu Gothic', sans-serif;
    font-size: 20px;
    line-height: 1.8;
    color: var(--text);
    background: var(--bg);
    padding-bottom: 80px;
    -webkit-text-size-adjust: 100%;
  }

  .header {
    position: sticky; top: 0; z-index: 100;
    background: var(--green); color: white;
    padding: 14px 20px; font-size: 22px; font-weight: bold;
    box-shadow: var(--shadow);
  }

  .bottom-nav {
    position: fixed; bottom: 0; left: 0; right: 0;
    background: white; border-top: 2px solid var(--border);
    display: flex; z-index: 100;
  }
  .nav-item {
    flex: 1; display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    padding: 10px 4px; min-height: 64px;
    background: none; border: none; cursor: pointer;
    font-size: 12px; color: var(--text-sub); font-family: inherit;
  }
  .nav-item .nav-icon { font-size: 26px; margin-bottom: 2px; }
  .nav-item.active { color: var(--green); font-weight: bold; }

  .page        { display: none; padding: 20px; }
  .page.active { display: block; }

  .card {
    background: var(--white); border-radius: var(--radius);
    padding: 20px; margin-bottom: 16px; box-shadow: var(--shadow);
  }
  .card-title { font-size: 17px; font-weight: bold; color: var(--text-sub); margin-bottom: 14px; }

  .section-title {
    font-size: 20px; font-weight: bold;
    margin-bottom: 14px; display: flex; align-items: center; gap: 8px;
  }

  .status-btn {
    display: flex; align-items: center; gap: 18px;
    width: 100%; padding: 20px 22px; margin-bottom: 12px;
    border: 3px solid transparent; border-radius: var(--radius);
    font-size: 20px; font-weight: bold; cursor: pointer;
    transition: transform 0.1s, box-shadow 0.1s;
    text-align: left; font-family: inherit;
  }
  .status-btn:active   { transform: scale(0.98); }
  .status-btn.selected { box-shadow: 0 4px 16px rgba(0,0,0,0.15); }
  .btn-emoji { font-size: 38px; flex-shrink: 0; }
  .btn-label { font-size: 22px; display: block; }
  .btn-desc  { font-size: 15px; font-weight: normal; opacity: 0.7; margin-top: 2px; display: block; }

  .btn-genki            { background: var(--green-light);  border-color: var(--green-mid); color: #1b5e20; }
  .btn-genki.selected   { background: #c8e6c9; border-color: var(--green); }
  .btn-komaru           { background: var(--orange-light); border-color: #ffd08a; color: #6d3a00; }
  .btn-komaru.selected  { background: #ffe0b2; border-color: var(--orange); }
  .btn-renraku          { background: var(--blue-light);   border-color: #90c4f0; color: #0d3660; }
  .btn-renraku.selected { background: #bbdefb; border-color: var(--blue); }

  .btn-primary {
    display: block; width: 100%; padding: 18px;
    background: var(--green); color: white; border: none;
    border-radius: 12px; font-size: 20px; font-weight: bold;
    cursor: pointer; min-height: 56px; font-family: inherit;
    transition: opacity 0.2s;
  }
  .btn-primary:active { opacity: 0.85; }
  .btn-secondary {
    display: block; width: 100%; padding: 16px;
    background: #f0f0f0; color: var(--text);
    border: 2px solid var(--border); border-radius: 12px;
    font-size: 18px; font-weight: bold; cursor: pointer;
    min-height: 56px; font-family: inherit;
  }

  .form-group { margin-bottom: 20px; }
  .form-label { display: block; font-size: 18px; font-weight: bold; margin-bottom: 8px; }
  .form-input, .form-textarea {
    width: 100%; padding: 14px 16px; font-size: 20px;
    border: 2px solid var(--border); border-radius: 12px;
    background: white; font-family: inherit; color: var(--text);
    transition: border-color 0.2s;
  }
  .form-input:focus, .form-textarea:focus { outline: none; border-color: var(--green); }
  .form-textarea { min-height: 130px; resize: vertical; }

  .toggle-group { display: flex; gap: 10px; }
  .toggle-btn {
    flex: 1; padding: 14px; border: 2px solid var(--border);
    border-radius: 12px; background: white; font-size: 18px;
    font-weight: bold; cursor: pointer; text-align: center;
    font-family: inherit; transition: all 0.2s;
  }
  .toggle-btn.on { background: var(--green); color: white; border-color: var(--green); }

  .tab-group { display: flex; gap: 8px; margin-bottom: 20px; }
  .tab-btn {
    flex: 1; padding: 14px; border: 2px solid var(--border);
    border-radius: 12px; background: white; font-size: 18px;
    font-weight: bold; cursor: pointer; font-family: inherit; transition: all 0.2s;
  }
  .tab-btn.active { background: var(--green); color: white; border-color: var(--green); }

  .person-card {
    display: flex; align-items: center; gap: 16px;
    background: white; border-radius: var(--radius);
    padding: 16px 18px; margin-bottom: 10px; box-shadow: var(--shadow);
  }
  .person-avatar {
    width: 56px; height: 56px; border-radius: 50%;
    background: #f0f0f0; display: flex; align-items: center;
    justify-content: center; font-size: 30px; flex-shrink: 0;
  }
  .person-info  { flex: 1; min-width: 0; }
  .person-name  { font-size: 20px; font-weight: bold; }
  .person-time  { font-size: 14px; color: var(--text-sub); margin-top: 2px; }
  .person-status {
    font-size: 14px; font-weight: bold; padding: 5px 12px;
    border-radius: 20px; white-space: nowrap; flex-shrink: 0;
  }
  .s-genki   { background: var(--green-light);  color: #1b5e20; }
  .s-komaru  { background: var(--orange-light); color: #6d3a00; }
  .s-renraku { background: var(--blue-light);   color: #0d3660; }

  .diary-card {
    background: white; border-radius: var(--radius);
    padding: 20px; margin-bottom: 12px;
    box-shadow: var(--shadow); border-left: 5px solid var(--green);
  }
  .diary-card.private { border-left-color: #aaa; }
  .diary-header {
    display: flex; justify-content: space-between;
    align-items: flex-start; margin-bottom: 10px; gap: 10px;
  }
  .diary-author { font-weight: bold; font-size: 18px; }
  .diary-date   { font-size: 14px; color: var(--text-sub); margin-top: 2px; }
  .diary-badge  { font-size: 13px; padding: 4px 12px; border-radius: 20px; white-space: nowrap; flex-shrink: 0; }
  .badge-public  { background: var(--green-light); color: #1b5e20; }
  .badge-private { background: #f0f0f0; color: #555; }
  .diary-text    { font-size: 19px; line-height: 1.9; }

  .board-card {
    background: white; border-radius: var(--radius);
    padding: 20px; margin-bottom: 12px;
    box-shadow: var(--shadow); border-left: 5px solid var(--blue);
  }
  .board-title { font-size: 20px; font-weight: bold; margin-bottom: 8px; }
  .board-body  { font-size: 18px; line-height: 1.8; color: #333; }
  .board-meta  { font-size: 14px; color: var(--text-sub); margin-top: 10px; }

  .profile-avatar {
    width: 110px; height: 110px; border-radius: 50%;
    background: var(--green-light); border: 4px solid var(--green);
    display: flex; align-items: center; justify-content: center;
    font-size: 60px; margin: 0 auto 16px;
  }
  .emoji-picker { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 10px; }
  .emoji-opt {
    font-size: 36px; padding: 6px; border: 2px solid transparent;
    border-radius: 10px; cursor: pointer; background: none;
    transition: all 0.15s; line-height: 1;
  }
  .emoji-opt.selected { border-color: var(--green); background: var(--green-light); }

  .setup-overlay {
    display: none; position: fixed; inset: 0;
    background: white; z-index: 999; padding: 48px 24px; overflow-y: auto;
  }
  .setup-overlay.active {
    display: flex; flex-direction: column; align-items: center;
  }
  .setup-big-emoji { font-size: 90px; margin-bottom: 16px; }
  .setup-title { font-size: 30px; font-weight: bold; color: var(--green); margin-bottom: 8px; text-align: center; }
  .setup-sub   { font-size: 18px; color: var(--text-sub); margin-bottom: 40px; text-align: center; }
  .setup-form  { width: 100%; max-width: 400px; }

  .toast {
    position: fixed; bottom: 88px; left: 50%;
    transform: translateX(-50%) translateY(16px);
    background: #333; color: white; padding: 14px 26px;
    border-radius: 30px; font-size: 18px; z-index: 9999;
    opacity: 0; transition: all 0.3s ease;
    white-space: nowrap; pointer-events: none; max-width: 90vw;
  }
  .toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }

  .empty { text-align: center; padding: 48px 20px; color: var(--text-sub); }
  .empty-emoji { font-size: 60px; margin-bottom: 14px; }
  .empty p { font-size: 18px; }

  .divider { height: 1px; background: var(--border); margin: 24px 0; }
`;

const styleEl = document.createElement('style');
styleEl.textContent = css;
document.head.appendChild(styleEl);


// ============================================================
// ② データ保存（localStorage）
//
// 💡 将来Firebaseに移行するときは
//    この部分の中身を書き換えるだけでOK！
// ============================================================
const DB = {
  getCurrentUser() {
    const d = localStorage.getItem('currentUser');
    return d ? JSON.parse(d) : null;
  },
  saveCurrentUser(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
  },
  saveStatus(userId, status) {
    const all  = this.getAllStatuses();
    const user = this.getCurrentUser();
    all[userId] = {
      status,
      userName:  user.name,
      emoji:     user.emoji,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem('statuses', JSON.stringify(all));
  },
  getAllStatuses() {
    const d = localStorage.getItem('statuses');
    return d ? JSON.parse(d) : {};
  },
  saveDiary(entry) {
    const all = this.getAllDiaries();
    const id  = 'diary_' + Date.now();
    all[id]   = { ...entry, id, createdAt: new Date().toISOString() };
    localStorage.setItem('diaries', JSON.stringify(all));
  },
  getAllDiaries() {
    const d = localStorage.getItem('diaries');
    return d ? JSON.parse(d) : {};
  },
  getAnnouncements() {
    const d = localStorage.getItem('announcements');
    if (d) return JSON.parse(d);
    return [{
      id: 'init',
      title: 'つながりへようこそ！',
      content: 'このアプリで毎日の状態を記録したり、日記を書いたりしてみましょう。',
      authorName: '運営',
      createdAt: new Date().toISOString(),
    }];
  },
  saveAnnouncement(entry) {
    const all  = this.getAnnouncements();
    const user = this.getCurrentUser();
    all.unshift({
      ...entry,
      id:         'post_' + Date.now(),
      authorName: user?.name || '匿名',
      createdAt:  new Date().toISOString(),
    });
    localStorage.setItem('announcements', JSON.stringify(all));
  },
};

function seedDemoData() {
  if (localStorage.getItem('demo_seeded')) return;
  localStorage.setItem('statuses', JSON.stringify({
    demo_1: { status: '元気',    userName: '山田太郎', emoji: '👴', updatedAt: new Date(Date.now() - 3_600_000).toISOString() },
    demo_2: { status: '連絡希望', userName: '鈴木花子', emoji: '👵', updatedAt: new Date(Date.now() - 7_200_000).toISOString() },
    demo_3: { status: '元気',    userName: '佐藤ゆり', emoji: '🌸', updatedAt: new Date(Date.now() - 1_800_000).toISOString() },
  }));
  localStorage.setItem('diaries', JSON.stringify({
    demo_d1: {
      id: 'demo_d1', userId: 'demo_1', userName: '山田太郎', emoji: '👴',
      content: '今日は孫と公園へ。桜がきれいで、いい天気でした！',
      isPublic: true, createdAt: new Date(Date.now() - 86_400_000).toISOString(),
    },
    demo_d2: {
      id: 'demo_d2', userId: 'demo_2', userName: '鈴木花子', emoji: '👵',
      content: '近所のスーパーに新しいお惣菜が出ていた。コロッケが美味しかった。',
      isPublic: true, createdAt: new Date(Date.now() - 172_800_000).toISOString(),
    },
  }));
  localStorage.setItem('demo_seeded', '1');
}


// ============================================================
// ③ 画面のHTML
// ============================================================
const EMOJIS = ['😊','👴','👵','🌸','🌻','🐱','🐶','🍀','⭐','🎵','🍵','🌈'];

document.getElementById('app').innerHTML = `

  <div class="setup-overlay" id="setupOverlay">
    <div class="setup-big-emoji">🌿</div>
    <div class="setup-title">つながりへようこそ</div>
    <div class="setup-sub">まずお名前を教えてください</div>
    <div class="setup-form">
      <div class="form-group">
        <label class="form-label" for="setupName">お名前</label>
        <input class="form-input" type="text" id="setupName"
               placeholder="例：田中花子" autocomplete="name"
               style="font-size:24px; padding:18px;" />
      </div>
      <button class="btn-primary" id="setupBtn" style="font-size:22px; padding:20px;">
        🎉　はじめる
      </button>
    </div>
  </div>

  <header class="header" id="header">🌿 つながり</header>

  <div class="page active" id="page-home">
    <div class="card">
      <div class="card-title">📢 今日のあなたの状態は？</div>
      <button class="status-btn btn-genki" id="btn-genki">
        <span class="btn-emoji">😊</span>
        <span>
          <span class="btn-label">元気です</span>
          <span class="btn-desc">今日は調子がいい！</span>
        </span>
      </button>
      <button class="status-btn btn-komaru" id="btn-komaru">
        <span class="btn-emoji">😟</span>
        <span>
          <span class="btn-label">困っています</span>
          <span class="btn-desc">ちょっと大変なことがある</span>
        </span>
      </button>
      <button class="status-btn btn-renraku" id="btn-renraku">
        <span class="btn-emoji">📞</span>
        <span>
          <span class="btn-label">連絡がほしい</span>
          <span class="btn-desc">誰かと話したい</span>
        </span>
      </button>
    </div>
    <div class="section-title">👥 みんなの状態</div>
    <div id="statusList"></div>
  </div>

  <div class="page" id="page-diary">
    <div class="tab-group">
      <button class="tab-btn active" id="tab-write">✏️ 書く</button>
      <button class="tab-btn"        id="tab-list">📖 日記一覧</button>
    </div>
    <div id="diary-write">
      <div class="card">
        <div class="card-title">✏️ 今日の日記を書きましょう</div>
        <div class="form-group">
          <label class="form-label" for="diaryText">今日はどんな日でしたか？</label>
          <textarea class="form-textarea" id="diaryText"
                    placeholder="今日あったことや気持ちを書いてみましょう..." rows="6"></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">公開設定</label>
          <div class="toggle-group">
            <button class="toggle-btn on" id="tog-public">🌍 みんなに公開</button>
            <button class="toggle-btn"    id="tog-private">🔒 自分だけ</button>
          </div>
        </div>
        <button class="btn-primary" id="saveDiaryBtn">💾　保存する</button>
      </div>
    </div>
    <div id="diary-list" style="display:none;">
      <div id="diaryListContent"></div>
    </div>
  </div>

  <div class="page" id="page-board">
    <div class="section-title">📢 お知らせ掲示板</div>
    <div id="boardList"></div>
    <div class="divider"></div>
    <div class="card">
      <div class="card-title">📝 掲示板に投稿する</div>
      <div class="form-group">
        <label class="form-label" for="boardTitle">タイトル</label>
        <input class="form-input" type="text" id="boardTitle" placeholder="タイトルを入力" />
      </div>
      <div class="form-group">
        <label class="form-label" for="boardBody">内容</label>
        <textarea class="form-textarea" id="boardBody" placeholder="内容を入力..." rows="4"></textarea>
      </div>
      <button class="btn-primary" id="saveBoardBtn">📢　投稿する</button>
    </div>
  </div>

  <div class="page" id="page-profile">
    <div class="card" style="text-align:center;">
      <div class="profile-avatar" id="profAvatar">😊</div>
      <div style="font-size:26px; font-weight:bold;" id="profName">---</div>
      <div style="font-size:16px; color:#666; margin-top:4px;" id="profStatus">状態未設定</div>
    </div>
    <div class="card">
      <div class="card-title">👤 プロフィール編集</div>
      <div class="form-group">
        <label class="form-label" for="profNameInput">お名前</label>
        <input class="form-input" type="text" id="profNameInput" placeholder="お名前" />
      </div>
      <div class="form-group">
        <label class="form-label">アイコン（絵文字）を選んでください</label>
        <div class="emoji-picker" id="emojiPicker">
          ${EMOJIS.map(e => `<button class="emoji-opt" data-emoji="${e}">${e}</button>`).join('')}
        </div>
      </div>
      <button class="btn-primary" id="saveProfileBtn">💾　保存する</button>
    </div>
    <div class="card" style="border:2px solid #ffcccc;">
      <div class="card-title" style="color:#c62828;">⚠️ アカウント</div>
      <button class="btn-secondary" id="resetBtn" style="border-color:#f44336; color:#c62828;">
        🔄　名前を変えて最初からやり直す
      </button>
    </div>
  </div>

  <nav class="bottom-nav">
    <button class="nav-item active" data-page="home">
      <span class="nav-icon">🏠</span>ホーム
    </button>
    <button class="nav-item" data-page="diary">
      <span class="nav-icon">📖</span>日記
    </button>
    <button class="nav-item" data-page="board">
      <span class="nav-icon">📢</span>掲示板
    </button>
    <button class="nav-item" data-page="profile">
      <span class="nav-icon">👤</span>プロフィール
    </button>
  </nav>

  <div class="toast" id="toast"></div>
`;


// ============================================================
// ④ アプリのロジック
// ============================================================

let currentUser   = null;
let diaryIsPublic = true;
let selectedEmoji = '😊';

const PAGE_TITLES = {
  home:    '🌿 つながり',
  diary:   '📖 日記',
  board:   '📢 お知らせ掲示板',
  profile: '👤 プロフィール',
};

const STATUS_CONFIG = {
  '元気':    { btnId: 'btn-genki',   badgeCls: 's-genki',   icon: '😊' },
  '困っている': { btnId: 'btn-komaru',  badgeCls: 's-komaru',  icon: '😟' },
  '連絡希望': { btnId: 'btn-renraku', badgeCls: 's-renraku', icon: '📞' },
};


function init() {
  currentUser = DB.getCurrentUser();
  if (!currentUser) {
    document.getElementById('setupOverlay').classList.add('active');
  } else {
    loadApp();
  }
  registerEvents();
}

function loadApp() {
  renderProfilePage();
  renderStatusList();
  const statuses = DB.getAllStatuses();
  if (currentUser && statuses[currentUser.id]) {
    highlightStatus(statuses[currentUser.id].status);
  }
}

function registerEvents() {
  document.getElementById('setupBtn') .onclick    = onSetup;
  document.getElementById('setupName').onkeypress = e => { if (e.key === 'Enter') onSetup(); };

  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.onclick = () => navigate(btn.dataset.page);
  });

  document.getElementById('btn-genki')  .onclick = () => onStatus('元気');
  document.getElementById('btn-komaru') .onclick = () => onStatus('困っている');
  document.getElementById('btn-renraku').onclick = () => onStatus('連絡希望');

  document.getElementById('tab-write').onclick = () => switchTab('write');
  document.getElementById('tab-list') .onclick = () => switchTab('list');

  document.getElementById('tog-public') .onclick = () => setPublic(true);
  document.getElementById('tog-private').onclick = () => setPublic(false);

  document.getElementById('saveDiaryBtn').onclick = onSaveDiary;
  document.getElementById('saveBoardBtn').onclick = onSaveBoard;

  document.getElementById('emojiPicker').onclick = e => {
    if (e.target.dataset.emoji) onEmoji(e.target.dataset.emoji);
  };

  document.getElementById('saveProfileBtn').onclick = onSaveProfile;
  document.getElementById('resetBtn')      .onclick = onReset;
}


// ------ セットアップ ------
function onSetup() {
  const name = document.getElementById('setupName').value.trim();
  if (!name) { alert('お名前を入力してください'); return; }

  currentUser = {
    id:        'user_' + Date.now(),
    name,
    emoji:     '😊',
    createdAt: new Date().toISOString(),
  };
  DB.saveCurrentUser(currentUser);
  seedDemoData();

  document.getElementById('setupOverlay').classList.remove('active');
  showToast('ようこそ、' + name + 'さん！🎉');
  loadApp();
}


// ------ ナビゲーション ------
function navigate(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');

  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.querySelector(`.nav-item[data-page="${page}"]`).classList.add('active');

  document.getElementById('header').textContent = PAGE_TITLES[page];

  if (page === 'home')    renderStatusList();
  if (page === 'diary')   switchTab('write');
  if (page === 'board')   renderBoard();
  if (page === 'profile') renderProfilePage();
}


// ------ 状態 ------
function onStatus(status) {
  if (!currentUser) return;
  DB.saveStatus(currentUser.id, status);
  highlightStatus(status);
  renderStatusList();
  showToast('「' + status + '」で保存しました ✓');
}

function highlightStatus(status) {
  document.querySelectorAll('.status-btn').forEach(b => b.classList.remove('selected'));
  const cfg = STATUS_CONFIG[status];
  if (cfg) document.getElementById(cfg.btnId)?.classList.add('selected');
}

function renderStatusList() {
  const el      = document.getElementById('statusList');
  const all     = DB.getAllStatuses();
  const entries = Object.entries(all);

  if (!entries.length) {
    el.innerHTML = `<div class="empty"><div class="empty-emoji">👥</div><p>まだ誰も状態を登録していません</p></div>`;
    return;
  }

  const sorted = entries.sort(([a], [b]) =>
    (a === currentUser?.id ? 1 : 0) - (b === currentUser?.id ? 1 : 0)
  );

  el.innerHTML = sorted.map(([uid, d]) => {
    const cfg = STATUS_CONFIG[d.status] || { badgeCls: '', icon: '❓' };
    const isMe = uid === currentUser?.id;
    return `
      <div class="person-card" style="${isMe ? 'border:2px solid var(--green);' : ''}">
        <div class="person-avatar">${d.emoji || '😊'}</div>
        <div class="person-info">
          <div class="person-name">${esc(d.userName)}${isMe ? '（あなた）' : ''}</div>
          <div class="person-time">更新：${relTime(d.updatedAt)}</div>
        </div>
        <div class="person-status ${cfg.badgeCls}">${cfg.icon} ${d.status}</div>
      </div>`;
  }).join('');
}


// ------ 日記 ------
function switchTab(tab) {
  const isWrite = tab === 'write';
  document.getElementById('tab-write')  .classList.toggle('active', isWrite);
  document.getElementById('tab-list')   .classList.toggle('active', !isWrite);
  document.getElementById('diary-write').style.display = isWrite ? 'block' : 'none';
  document.getElementById('diary-list') .style.display = isWrite ? 'none'  : 'block';
  if (!isWrite) renderDiaries();
}

function setPublic(isPublic) {
  diaryIsPublic = isPublic;
  document.getElementById('tog-public') .classList.toggle('on', isPublic);
  document.getElementById('tog-private').classList.toggle('on', !isPublic);
}

function onSaveDiary() {
  const content = document.getElementById('diaryText').value.trim();
  if (!content) { showToast('⚠️ 内容を入力してください'); return; }

  DB.saveDiary({
    userId:   currentUser.id,
    userName: currentUser.name,
    emoji:    currentUser.emoji,
    content,
    isPublic: diaryIsPublic,
  });

  document.getElementById('diaryText').value = '';
  showToast('日記を保存しました ✓');
  switchTab('list');
}

function renderDiaries() {
  const el      = document.getElementById('diaryListContent');
  const entries = Object.values(DB.getAllDiaries())
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .filter(d => d.userId === currentUser?.id || d.isPublic);

  if (!entries.length) {
    el.innerHTML = `<div class="empty"><div class="empty-emoji">📖</div><p>まだ日記がありません<br>最初の日記を書いてみましょう！</p></div>`;
    return;
  }

  el.innerHTML = entries.map(d => {
    const isMe = d.userId === currentUser?.id;
    return `
      <div class="diary-card ${d.isPublic ? '' : 'private'}">
        <div class="diary-header">
          <div>
            <div class="diary-author">${d.emoji} ${esc(d.userName)}${isMe ? '（あなた）' : ''}</div>
            <div class="diary-date">${relTime(d.createdAt)}</div>
          </div>
          <span class="diary-badge ${d.isPublic ? 'badge-public' : 'badge-private'}">
            ${d.isPublic ? '🌍 公開' : '🔒 非公開'}
          </span>
        </div>
        <div class="diary-text">${esc(d.content)}</div>
      </div>`;
  }).join('');
}


// ------ 掲示板 ------
function renderBoard() {
  const el  = document.getElementById('boardList');
  const all = DB.getAnnouncements();

  el.innerHTML = all.length
    ? all.map(e => `
        <div class="board-card">
          <div class="board-title">${esc(e.title)}</div>
          <div class="board-body">${esc(e.content)}</div>
          <div class="board-meta">${esc(e.authorName)} ・ ${relTime(e.createdAt)}</div>
        </div>`).join('')
    : `<div class="empty"><div class="empty-emoji">📢</div><p>まだ投稿がありません</p></div>`;
}

function onSaveBoard() {
  const title = document.getElementById('boardTitle').value.trim();
  const body  = document.getElementById('boardBody') .value.trim();
  if (!title || !body) { showToast('⚠️ タイトルと内容を入力してください'); return; }

  DB.saveAnnouncement({ title, content: body });
  document.getElementById('boardTitle').value = '';
  document.getElementById('boardBody') .value = '';
  showToast('投稿しました ✓');
  renderBoard();
}


// ------ プロフィール ------
function onEmoji(emoji) {
  selectedEmoji = emoji;
  document.getElementById('profAvatar').textContent = emoji;
  document.querySelectorAll('.emoji-opt').forEach(b =>
    b.classList.toggle('selected', b.dataset.emoji === emoji)
  );
}

function onSaveProfile() {
  const name = document.getElementById('profNameInput').value.trim();
  if (!name) { showToast('⚠️ お名前を入力してください'); return; }

  currentUser.name  = name;
  currentUser.emoji = selectedEmoji;
  DB.saveCurrentUser(currentUser);
  showToast('プロフィールを保存しました ✓');
  renderProfilePage();
}

function renderProfilePage() {
  if (!currentUser) return;

  document.getElementById('profAvatar')   .textContent = currentUser.emoji || '😊';
  document.getElementById('profName')     .textContent = currentUser.name;
  document.getElementById('profNameInput').value       = currentUser.name;
  selectedEmoji = currentUser.emoji || '😊';

  const myStatus = DB.getAllStatuses()[currentUser.id];
  document.getElementById('profStatus').textContent = myStatus
    ? '現在の状態：' + myStatus.status
    : '状態未設定（ホームで設定できます）';

  document.querySelectorAll('.emoji-opt').forEach(b =>
    b.classList.toggle('selected', b.dataset.emoji === selectedEmoji)
  );
}

function onReset() {
  if (confirm('本当に最初からやり直しますか？\n（あなたの登録情報が削除されます）')) {
    localStorage.removeItem('currentUser');
    location.reload();
  }
}


// ------ ユーティリティ ------

// DOMPurifyを使ったサニタイズ（XSS対策）
function esc(str) {
  return DOMPurify.sanitize(str, { ALLOWED_TAGS: [] });
}

function relTime(iso) {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60_000);
  const h = Math.floor(diff / 3_600_000);
  const d = Math.floor(diff / 86_400_000);
  if (m < 1)  return 'たった今';
  if (m < 60) return m + '分前';
  if (h < 24) return h + '時間前';
  if (d < 7)  return d + '日前';
  const dt = new Date(iso);
  return `${dt.getFullYear()}年${dt.getMonth() + 1}月${dt.getDate()}日`;
}

let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}


// ============================================================
// 自動ログアウト（10分間操作がない場合）
// ============================================================
const AUTO_LOGOUT_MS = 10 * 60 * 1000;
let logoutTimer;

function resetLogoutTimer() {
  clearTimeout(logoutTimer);
  logoutTimer = setTimeout(() => {
    if (DB.getCurrentUser()) {
      localStorage.removeItem('currentUser');
      showToast('⏰ 一定時間操作がなかったためログアウトしました');
      setTimeout(() => location.reload(), 2000);
    }
  }, AUTO_LOGOUT_MS);
}

['click', 'touchstart', 'keydown'].forEach(e => {
  document.addEventListener(e, resetLogoutTimer);
});

resetLogoutTimer();


// ============================================================
// 起動！
// ============================================================
init();