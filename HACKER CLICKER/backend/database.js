
const Database = require("better-sqlite3");
const path = require("node:path");
const fs = require("node:fs");

// =====================================
// СОЗДАНИЕ ПАПКИ БАЗЫ ДАННЫХ
// =====================================

const dataDirectory = path.join(__dirname, "data");

if (!fs.existsSync(dataDirectory)) {
    fs.mkdirSync(dataDirectory, { recursive: true });
}

const databasePath = path.join(
    dataDirectory,
    "hacker-clicker.sqlite"
);

// =====================================
// ПОДКЛЮЧЕНИЕ SQLITE
// =====================================

const db = new Database(databasePath);

db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");
db.pragma("busy_timeout = 5000");

// =====================================
// СОЗДАНИЕ ТАБЛИЦ
// =====================================

db.exec(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL,
        username_key TEXT NOT NULL UNIQUE,
        password_salt TEXT NOT NULL,
        password_hash TEXT NOT NULL,
        created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
        token_hash TEXT PRIMARY KEY,
        user_id INTEGER NOT NULL,
        expires_at INTEGER NOT NULL,
        FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_sessions_user
    ON sessions(user_id);

    CREATE TABLE IF NOT EXISTS game_state (
        user_id INTEGER PRIMARY KEY,

        balance REAL NOT NULL DEFAULT 100000,
        total_earned REAL NOT NULL DEFAULT 0,
        weekly_earned REAL NOT NULL DEFAULT 0,

        click_power REAL NOT NULL DEFAULT 1,
        next_upgrade_index INTEGER NOT NULL DEFAULT 0,

        auto_generator_purchased INTEGER NOT NULL DEFAULT 0,
        auto_generator_active INTEGER NOT NULL DEFAULT 0,
        auto_generator_last_tick INTEGER NOT NULL DEFAULT 0,

        auto_clicker_purchased INTEGER NOT NULL DEFAULT 0,
        auto_clicker_active INTEGER NOT NULL DEFAULT 0,
        auto_clicker_last_tick INTEGER NOT NULL DEFAULT 0,

        double_potions INTEGER NOT NULL DEFAULT 0,
        speed_potions INTEGER NOT NULL DEFAULT 0,

        double_ends_at INTEGER,
        speed_ends_at INTEGER,

        terminal_lines TEXT NOT NULL DEFAULT '[]',
        digits_in_current_line INTEGER NOT NULL DEFAULT 0,
        current_line_limit INTEGER NOT NULL DEFAULT 0,

        last_click_at INTEGER NOT NULL DEFAULT 0,

        FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_game_weekly
    ON game_state(weekly_earned DESC);

    CREATE TABLE IF NOT EXISTS app_meta (
        meta_key TEXT PRIMARY KEY,
        meta_value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS weekly_winners (
        week_key TEXT NOT NULL,
        place INTEGER NOT NULL,
        user_id INTEGER NOT NULL,
        username TEXT NOT NULL,
        reward_text TEXT NOT NULL,
        awarded_at INTEGER NOT NULL,

        PRIMARY KEY(week_key, place),
        FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_weekly_winners_user
    ON weekly_winners(user_id);
`);

module.exports = {
    db,
    databasePath
};
