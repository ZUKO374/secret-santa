<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Тайный Санта</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Bungee&family=Fredoka:wght@400;500;600;700&display=swap"
    rel="stylesheet"
  />
  <link rel="stylesheet" href="/styles.css" />
</head>
<body>
  <div class="trattoria-ribbon" aria-hidden="true"></div>

  <header class="hero">
    <div class="hero-inner">
      <div class="hero-topbar">
        <div class="hero-badge" data-text="heroBadge">🎄 НОВЫЙ ГОД 2027 🎄</div>
        <button type="button" id="jingle-toggle-btn" class="jingle-btn" aria-pressed="false">
          🔔 Звук: ВЫКЛ
        </button>
      </div>
      <h1 data-text="siteName">Тайный Санта</h1>
    </div>

    <div class="cast-marquee" aria-label="Персонажи">
      <div class="cast-track" id="cast-strip"></div>
    </div>
  </header>

  <main class="container">
    <!-- Toast / Alert Banner -->
    <div id="toast" class="toast" role="status" aria-live="polite" hidden></div>

    <!-- View 1: Create or Join a Room -->
    <section id="landing-view" class="grid-two">
      <article class="card card-red">
        <h2>🎅 Создать группу Тайного Санты</h2>
        <p class="muted">Создайте комнату для друзей, семьи или чата и отправьте ссылку-приглашение.</p>
        <form id="create-room-form" class="stack">
          <label class="field">
            <span>Название группы</span>
            <input type="text" id="create-room-name" placeholder="например, Новый год 2027" data-placeholder="groupNamePlaceholder" maxlength="80" required />
          </label>
          <label class="field">
            <span>Бюджет на подарок (необязательно)</span>
            <input type="text" id="create-room-budget" placeholder="например, 1500 ₽" data-placeholder="budgetPlaceholder" maxlength="60" />
          </label>
          <button type="submit" class="btn btn-primary btn-lg" data-text="createButton">
            🎄 Создать комнату и получить ссылку
          </button>
        </form>
      </article>

      <article class="card card-green">
        <h2>🎟️ Войти в существующую группу</h2>
        <p class="muted">Уже есть код комнаты из общего чата? Введите его ниже, чтобы присоединиться.</p>
        <form id="join-room-form" class="stack">
          <label class="field">
            <span>Код комнаты</span>
            <input
              type="text"
              id="join-room-code"
              placeholder="например, SNOW42" data-placeholder="roomCodePlaceholder"
              maxlength="20"
              style="text-transform: uppercase"
              required
            />
          </label>
          <button type="submit" class="btn btn-secondary btn-lg" data-text="joinButton">
            🎟️ Войти в комнату
          </button>
        </form>
      </article>
    </section>

    <!-- View 2: Inside a Room -->
    <section id="room-view" hidden>
      <!-- Room Header -->
      <div class="room-header card">
        <div class="room-header-main">
          <div class="room-tags">
            <span class="pill pill-code" id="room-code-pill">КОД: ---</span>
            <span class="pill" id="room-status-pill">ОТКРЫТО</span>
            <span class="pill pill-budget" id="room-budget-pill" hidden></span>
          </div>
          <h2 id="room-title">Загрузка комнаты...</h2>
        </div>
        <div class="room-header-actions">
          <button type="button" id="copy-invite-btn" class="btn btn-outline">🔗 Копировать ссылку</button>
          <button type="button" id="refresh-room-btn" class="btn btn-outline">🔄 Обновить</button>
          <button type="button" id="leave-room-btn" class="btn btn-ghost">← Сменить комнату</button>
        </div>
      </div>

      <div class="room-layout">
        <!-- Left Column: Auth / My Profile / Partner & Wishlist -->
        <div class="stack-lg">
          <!-- Not Logged In Card -->
          <section id="auth-card" class="card">
            <div class="tabs" role="tablist">
              <button type="button" class="tab active" id="tab-signup" role="tab" aria-selected="true">
                ✨ Регистрация
              </button>
              <button type="button" class="tab" id="tab-login" role="tab" aria-selected="false">
                🔑 Уже участвую
              </button>
            </div>

            <!-- Sign Up Form -->
            <form id="signup-form" class="stack">
              <div class="grid-two-tight">
                <label class="field">
                  <span>Ваше имя</span>
                  <input type="text" id="signup-name" placeholder="например, Илья" data-placeholder="yourNamePlaceholder" maxlength="40" required />
                </label>
                <label class="field">
                  <span>Секретный PIN (чтобы никто не подсмотрел)</span>
                  <input type="password" id="signup-pin" placeholder="2–20 символов" minlength="2" maxlength="20" required />
                </label>
              </div>

              <div class="field">
                <span>Выберите праздничный аватар</span>
                <div id="signup-character-grid" class="character-grid"></div>
              </div>

              <label class="field">
                <span>Вишлист / пожелания к подарку (необязательно)</span>
                <textarea
                  id="signup-wishlist"
                  rows="3"
                  maxlength="600"
                  placeholder="Напишите, чему будете рады..."
                ></textarea>
              </label>

              <div class="partner-box">
                <label class="field">
                  <span>Указать пару / исключение (не выпадет вам)</span>
                  <select id="signup-partner">
                    <option value="">-- Выбрать позже (когда присоединится) --</option>
                  </select>
                </label>
                <label class="checkbox-row">
                  <input type="checkbox" id="signup-solo" />
                  <span>У меня нет пары в этой группе (участвую один)</span>
                </label>
              </div>

              <button type="submit" class="btn btn-primary btn-lg" data-text="signupButton">
                🎁 Участвовать в Тайном Санте
              </button>
            </form>

            <!-- Login Form -->
            <form id="login-form" class="stack" hidden>
              <label class="field">
                <span>Ваше имя</span>
                <input type="text" id="login-name" placeholder="Точное имя при регистрации" required />
              </label>
              <label class="field">
                <span>Секретный PIN</span>
                <input type="password" id="login-pin" placeholder="Ваш секретный PIN" required />
              </label>
              <button type="submit" class="btn btn-secondary btn-lg" data-text="loginButton">
                🔑 Войти в свой профиль
              </button>
            </form>
          </section>

          <!-- Logged In Profile Card -->
          <section id="profile-card" class="card" hidden>
            <div class="profile-banner">
              <div id="me-avatar" class="avatar-lg"></div>
              <div class="profile-info">
                <div class="profile-top">
                  <h3 id="me-name">Участник</h3>
                  <button type="button" id="logout-btn" class="btn btn-sm btn-ghost">Выйти</button>
                </div>
                <p id="me-character-label" class="character-tag"></p>
              </div>
            </div>

            <form id="update-profile-form" class="stack">
              <div id="me-partner-section" class="partner-box">
                <div class="partner-header">
                  <strong>💑 Исключение пары</strong>
                  <span id="me-partner-status" class="pill pill-sm"></span>
                </div>
                <p class="muted small">
                  Выбранный партнёр <strong>не сможет вытянуть вас</strong> (а вы — его).
                  Если он ещё не зашёл, дождитесь регистрации и выберите здесь.
                </p>
                <label class="field">
                  <span>Выбранный партнёр</span>
                  <select id="me-partner-select"></select>
                </label>
                <label class="checkbox-row">
                  <input type="checkbox" id="me-solo-checkbox" />
                  <span>Подтверждаю, что без пары (участвую один)</span>
                </label>
              </div>

              <label class="field">
                <span>Ваш вишлист (необязательно)</span>
                <textarea
                  id="me-wishlist"
                  rows="3"
                  maxlength="600"
                  placeholder="Напишите, чему будете рады..."
                ></textarea>
              </label>

              <div class="field">
                <span>Сменить персонажа</span>
                <div id="me-character-grid" class="character-grid compact"></div>
              </div>

              <button type="submit" class="btn btn-secondary">💾 Сохранить профиль и пару</button>
            </form>
          </section>
        </div>

        <!-- Right Column: Readiness + Draw + Roster -->
        <div class="stack-lg">
          <!-- Draw Action Card -->
          <section class="card card-gold draw-card">
            <div class="draw-header">
              <div>
                <h2>🎁 Жеребьёвка Тайного Санты</h2>
                <p id="readiness-message" class="muted">Проверяем готовность группы...</p>
              </div>
              <div id="readiness-counter" class="counter-badge">0 / 0</div>
            </div>

            <div class="draw-actions">
              <button type="button" id="draw-btn" class="btn btn-draw btn-lg" disabled>
                🎁 УЗНАТЬ СВОЕГО ПОДОПЕЧНОГО!
              </button>
              <p id="draw-hint" class="muted small">
                Войдите или зарегистрируйтесь слева, затем нажмите кнопку, когда все соберутся и отметят пары.
              </p>
            </div>
          </section>

          <!-- Participants Roster -->
          <section class="card">
            <div class="roster-header">
              <h3>👥 Участники (<span id="participant-count">0</span>)</h3>
            </div>
            <ul id="participants-list" class="participants-list"></ul>
          </section>
        </div>
      </div>
    </section>
  </main>

  <!-- Native Accessible Reveal Modal -->
  <dialog id="reveal-dialog" class="reveal-dialog">
    <div class="reveal-content">
      <button type="button" id="close-reveal-btn" class="dialog-close" aria-label="Закрыть окно">✕</button>
      <div class="reveal-kicker" data-text="revealKicker">🎄 ЖРЕБИЙ БРОШЕН! 🎄</div>
      <h2>Вы Тайный Санта для...</h2>
      <div class="reveal-card">
        <div id="reveal-avatar" class="reveal-avatar"></div>
        <h3 id="reveal-name" class="reveal-name"></h3>
        <div id="reveal-character" class="character-tag"></div>
      </div>
      <div class="reveal-wishlist-box">
        <h4>📝 Вишлист участника</h4>
        <p id="reveal-wishlist"></p>
      </div>
      <button type="button" id="done-reveal-btn" class="btn btn-primary btn-lg" data-text="revealDone">
        🤫 Понятно! (Держу в секрете)
      </button>
    </div>
  </dialog>

  <div id="float-stage" class="float-stage" aria-hidden="true"></div>

  <script type="module" src="/app.js"></script>
</body>
</html>
