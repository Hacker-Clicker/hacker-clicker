
const express = require("express");
const helmet = require("helmet");

const path = require("node:path");
const crypto = require("node:crypto");
const { promisify } = require("node:util");

const { db } = require("./database");

const app = express();

const pbkdf2 = promisify(crypto.pbkdf2);

// =====================================
// НАСТРОЙКИ
// =====================================

const PORT = Number(process.env.PORT) || 3000;

const PROJECT_ROOT = path.resolve(__dirname, "..");

const STARTING_BALANCE = 100000;

const SESSION_DURATION = 30 * 24 * 60 * 60 * 1000;

const CLICK_COOLDOWN = 100;
const SPEED_CLICK_COOLDOWN = 50;

const AUTO_GENERATOR_COST = 500;
const AUTO_GENERATOR_REWARD = 3;
const AUTO_GENERATOR_INTERVAL = 2000;

const AUTO_CLICKER_COST = 50000;
const AUTO_CLICKER_INTERVAL = 200;

const DOUBLE_CODE_COST = 2000;
const DOUBLE_CODE_DURATION = 10 * 60 * 1000;

const SPEED_POTION_COST = 3000;
const SPEED_POTION_DURATION = 5 * 60 * 1000;

const MAX_TERMINAL_LINES = 300;

const UPGRADES = [
    { cost: 150, power: 1.5 },
    { cost: 600, power: 3 },
    { cost: 2500, power: 7 },
    { cost: 10000, power: 15 },
    { cost: 40000, power: 30 },
    { cost: 150000, power: 60 },
    { cost: 600000, power: 120 }
];


// =====================================
// БЕЗОПАСНОСТЬ И MIDDLEWARE
// =====================================

app.disable("x-powered-by");

app.use(
    helmet({
        contentSecurityPolicy: {
            directives: {
                "default-src": ["'self'"],
                "script-src": ["'self'"],
                "style-src": ["'self'"],
                "connect-src": ["'self'"],
                "img-src": ["'self'", "data:"],
                "object-src": ["'none'"],
                "base-uri": ["'self'"],
                "frame-ancestors": ["'none'"]
            }
        }
    })
);

app.use(express.json({ limit: "32kb" }));

// Не разрешаем встраивать игру на посторонних сайтах.
app.use(function (req, res, next) {
    res.setHeader("Cross-Origin-Opener-Policy", "same-origin");
    next();
});


// =====================================
// ПРОСТОЕ ОГРАНИЧЕНИЕ ПОПЫТОК АВТОРИЗАЦИИ
// =====================================

const authAttempts = new Map();

function authRateLimit(req, res, next) {
    const key = req.ip || "unknown";
    const now = Date.now();

    let record = authAttempts.get(key);

    if (!record || now - record.startedAt > 15 * 60 * 1000) {
        record = {
            startedAt: now,
            count: 0
        };
    }

    record.count++;

    authAttempts.set(key, record);

    if (record.count > 30) {
        return res.status(429).json({
            error: "Слишком много попыток. Попробуй позже."
        });
    }

    next();
}


// =====================================
// ОБЩИЕ ФУНКЦИИ
// =====================================

function randomInteger(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function roundCode(number) {
    return Math.round(number * 100) / 100;
}

function usernameKey(username) {
    return username.trim().toLowerCase();
}

function validUsername(username) {
    return (
        typeof username === "string" &&
        /^[\p{L}\p{N}_-]{3,16}$/u.test(username)
    );
}

function createToken() {
    return crypto.randomBytes(32).toString("base64url");
}

function hashToken(token) {
    return crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");
}

function createSalt() {
    return crypto.randomBytes(16).toString("hex");
}

function passwordEquals(firstHex, secondHex) {
    const first = Buffer.from(firstHex, "hex");
    const second = Buffer.from(secondHex, "hex");

    return (
        first.length === second.length &&
        crypto.timingSafeEqual(first, second)
    );
}

function addEarned(state, amount) {
    state.balance = roundCode(state.balance + amount);
    state.total_earned = roundCode(state.total_earned + amount);
    state.weekly_earned = roundCode(state.weekly_earned + amount);
}


// =====================================
// НЕДЕЛЬНЫЙ РЕЙТИНГ
// =====================================

function getWeekKey(timestamp = Date.now()) {
    const date = new Date(timestamp);

    const day = (date.getUTCDay() + 6) % 7;

    date.setUTCHours(0, 0, 0, 0);
    date.setUTCDate(date.getUTCDate() - day);

    return date.toISOString().slice(0, 10);
}

function getNextWeekTimestamp() {
    const currentKey = getWeekKey();
    const [year, month, day] = currentKey.split("-").map(Number);

    return Date.UTC(year, month - 1, day) + 7 * 24 * 60 * 60 * 1000;
}

function ensureWeeklyPeriod() {
    const currentWeek = getWeekKey();

    const savedWeek = db.prepare(`
        SELECT meta_value
        FROM app_meta
        WHERE meta_key = 'current_week'
    `).get();

    if (!savedWeek) {
        db.prepare(`
            INSERT INTO app_meta(meta_key, meta_value)
            VALUES('current_week', ?)
        `).run(currentWeek);

        return;
    }

    if (savedWeek.meta_value === currentWeek) {
        return;
    }

    const previousWeek = savedWeek.meta_value;

    const winners = db.prepare(`
        SELECT
            users.id,
            users.username,
            game_state.weekly_earned
        FROM game_state
        JOIN users ON users.id = game_state.user_id
        WHERE game_state.weekly_earned > 0
        ORDER BY
            game_state.weekly_earned DESC,
            users.id ASC
        LIMIT 3
    `).all();

    const awardTransaction = db.transaction(function () {
        winners.forEach(function (winner, index) {
            const place = index + 1;

            let money = 0;
            let speedPotions = 0;
            let doublePotions = 0;

            if (place === 1) {
                money = 25000;
                speedPotions = 3;
                doublePotions = 1;
            } else {
                money = 10000;
                speedPotions = 1;
                doublePotions = 1;
            }

            db.prepare(`
                UPDATE game_state
                SET
                    balance = balance + ?,
                    speed_potions = speed_potions + ?,
                    double_potions = double_potions + ?
                WHERE user_id = ?
            `).run(
                money,
                speedPotions,
                doublePotions,
                winner.id
            );

            const rewardText = place === 1
                ? "25 000 строк кода, 3 Speed Potion, 1 Double Code"
                : "10 000 строк кода, 1 Speed Potion, 1 Double Code";

            db.prepare(`
                INSERT OR IGNORE INTO weekly_winners(
                    week_key,
                    place,
                    user_id,
                    username,
                    reward_text,
                    awarded_at
                )
                VALUES (?, ?, ?, ?, ?, ?)
            `).run(
                previousWeek,
                place,
                winner.id,
                winner.username,
                rewardText,
                Date.now()
            );
        });

        db.prepare(`
            UPDATE game_state
            SET weekly_earned = 0
        `).run();

        db.prepare(`
            UPDATE app_meta
            SET meta_value = ?
            WHERE meta_key = 'current_week'
        `).run(currentWeek);
    });

    awardTransaction();
}


// =====================================
// БАЗА ИГРОВОГО СОСТОЯНИЯ
// =====================================

function createGameState(userId) {
    db.prepare(`
        INSERT OR IGNORE INTO game_state(user_id, balance)
        VALUES (?, ?)
    `).run(userId, STARTING_BALANCE);
}

function readGameState(userId) {
    return db.prepare(`
        SELECT *
        FROM game_state
        WHERE user_id = ?
    `).get(userId);
}

function writeGameState(state) {
    db.prepare(`
        UPDATE game_state SET
            balance = ?,
            total_earned = ?,
            weekly_earned = ?,
            click_power = ?,
            next_upgrade_index = ?,

            auto_generator_purchased = ?,
            auto_generator_active = ?,
            auto_generator_last_tick = ?,

            auto_clicker_purchased = ?,
            auto_clicker_active = ?,
            auto_clicker_last_tick = ?,

            double_potions = ?,
            speed_potions = ?,

            double_ends_at = ?,
            speed_ends_at = ?,

            terminal_lines = ?,
            digits_in_current_line = ?,
            current_line_limit = ?,

            last_click_at = ?

        WHERE user_id = ?
    `).run(
        state.balance,
        state.total_earned,
        state.weekly_earned,
        state.click_power,
        state.next_upgrade_index,

        state.auto_generator_purchased,
        state.auto_generator_active,
        state.auto_generator_last_tick,

        state.auto_clicker_purchased,
        state.auto_clicker_active,
        state.auto_clicker_last_tick,

        state.double_potions,
        state.speed_potions,

        state.double_ends_at,
        state.speed_ends_at,

        state.terminal_lines,
        state.digits_in_current_line,
        state.current_line_limit,

        state.last_click_at,

        state.user_id
    );
}


// =====================================
// ТЕРМИНАЛ
// =====================================

function addTerminalDigit(state) {
    let lines;

    try {
        lines = JSON.parse(state.terminal_lines);
    } catch {
        lines = [];
    }

    if (!Array.isArray(lines)) {
        lines = [];
    }

    if (
        lines.length === 0 ||
        state.digits_in_current_line >= state.current_line_limit ||
        state.current_line_limit === 0
    ) {
        lines.push("");

        state.digits_in_current_line = 0;
        state.current_line_limit = randomInteger(10, 30);
    }

    lines[lines.length - 1] += String(randomInteger(1, 9));

    state.digits_in_current_line++;

    while (lines.length > MAX_TERMINAL_LINES) {
        lines.shift();
    }

    state.terminal_lines = JSON.stringify(lines);
}


// =====================================
// ИСТЕЧЕНИЕ ЗЕЛИЙ
// =====================================

function expirePotions(state) {
    const now = Date.now();
    let changed = false;

    if (state.double_ends_at && state.double_ends_at <= now) {
        state.double_ends_at = null;
        changed = true;
    }

    if (state.speed_ends_at && state.speed_ends_at <= now) {
        state.speed_ends_at = null;
        changed = true;
    }

    if (changed) {
        writeGameState(state);
    }
}


// =====================================
// ПУБЛИЧНОЕ СОСТОЯНИЕ ИГРЫ
// =====================================

function publicGameState(userId) {
    const state = readGameState(userId);

    if (!state) {
        return null;
    }

    expirePotions(state);

    let terminalLines = [];

    try {
        terminalLines = JSON.parse(state.terminal_lines);
    } catch {
        terminalLines = [];
    }

    const recentRewards = db.prepare(`
        SELECT
            week_key,
            place,
            reward_text,
            awarded_at
        FROM weekly_winners
        WHERE user_id = ?
        ORDER BY awarded_at DESC
        LIMIT 5
    `).all(userId);

    return {
        balance: state.balance,
        totalEarned: state.total_earned,
        weeklyEarned: state.weekly_earned,

        clickPower: state.click_power,
        nextUpgradeIndex: state.next_upgrade_index,

        autoGeneratorPurchased: Boolean(state.auto_generator_purchased),
        autoGeneratorActive: Boolean(state.auto_generator_active),

        autoClickerPurchased: Boolean(state.auto_clicker_purchased),
        autoClickerActive: Boolean(state.auto_clicker_active),

        inventory: {
            doublePotions: state.double_potions,
            speedPotions: state.speed_potions
        },

        potions: {
            doubleEndsAt: state.double_ends_at,
            speedEndsAt: state.speed_ends_at
        },

        terminalLines,
        digitsInCurrentLine: state.digits_in_current_line,
        currentLineLimit: state.current_line_limit,

        recentRewards
    };
}


// =====================================
// СЕССИИ И АВТОРИЗАЦИЯ
// =====================================

function createSession(userId) {
    const token = createToken();
    const tokenHash = hashToken(token);
    const expiresAt = Date.now() + SESSION_DURATION;

    db.prepare(`
        INSERT INTO sessions(token_hash, user_id, expires_at)
        VALUES (?, ?, ?)
    `).run(tokenHash, userId, expiresAt);

    return token;
}

function authenticate(req, res, next) {
    const authorization = req.headers.authorization || "";

    if (!authorization.startsWith("Bearer ")) {
        return res.status(401).json({
            error: "Требуется вход в аккаунт."
        });
    }

    const token = authorization.slice(7);

    if (token.length < 20 || token.length > 200) {
        return res.status(401).json({
            error: "Недействительная сессия."
        });
    }

    const session = db.prepare(`
        SELECT
            sessions.user_id,
            sessions.expires_at,
            users.username
        FROM sessions
        JOIN users ON users.id = sessions.user_id
        WHERE sessions.token_hash = ?
    `).get(hashToken(token));

    if (!session || session.expires_at <= Date.now()) {
        db.prepare(`
            DELETE FROM sessions
            WHERE token_hash = ?
        `).run(hashToken(token));

        return res.status(401).json({
            error: "Сессия истекла. Войди снова."
        });
    }

    req.user = {
        id: session.user_id,
        username: session.username,
        tokenHash: hashToken(token)
    };

    next();
}


// =====================================
// ОБЩАЯ ФУНКЦИЯ ОТВЕТА С СОСТОЯНИЕМ
// =====================================

function sendGameState(res, userId) {
    const state = publicGameState(userId);

    res.json({
        state,
        serverTime: Date.now()
    });
}


// =====================================
// СОЗДАНИЕ АККАУНТА
// =====================================

app.post("/api/auth/register", authRateLimit, async function (req, res) {
    const { username, password } = req.body || {};

    if (!validUsername(username)) {
        return res.status(400).json({
            error: "Имя должно содержать 3–16 символов: буквы, цифры, _ или -."
        });
    }

    if (
        typeof password !== "string" ||
        password.length < 6 ||
        password.length > 128
    ) {
        return res.status(400).json({
            error: "Пароль должен содержать от 6 до 128 символов."
        });
    }

    const displayName = username.trim();
    const normalized = usernameKey(displayName);

    const existing = db.prepare(`
        SELECT id FROM users WHERE username_key = ?
    `).get(normalized);

    if (existing) {
        return res.status(409).json({
            error: "Это имя уже занято."
        });
    }

    try {
        const salt = crypto.randomBytes(16);

        const passwordHash = await pbkdf2(
            password,
            salt,
            210000,
            32,
            "sha256"
        );

        const createUser = db.transaction(function () {
            const result = db.prepare(`
                INSERT INTO users(
                    username,
                    username_key,
                    password_salt,
                    password_hash,
                    created_at
                )
                VALUES (?, ?, ?, ?, ?)
            `).run(
                displayName,
                normalized,
                salt.toString("hex"),
                passwordHash.toString("hex"),
                Date.now()
            );

            const userId = Number(result.lastInsertRowid);

            createGameState(userId);

            return userId;
        });

        const userId = createUser();

        const token = createSession(userId);

        return res.status(201).json({
            token,
            user: {
                username: displayName
            },
            state: publicGameState(userId)
        });

    } catch (error) {
        console.error("Ошибка регистрации:", error);

        if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
            return res.status(409).json({
                error: "Это имя уже занято."
            });
        }

        return res.status(500).json({
            error: "Не удалось создать аккаунт."
        });
    }
});


// =====================================
// ВХОД
// =====================================

app.post("/api/auth/login", authRateLimit, async function (req, res) {
    const { username, password } = req.body || {};

    if (
        typeof username !== "string" ||
        typeof password !== "string"
    ) {
        return res.status(400).json({
            error: "Введи имя и пароль."
        });
    }

    const normalized = usernameKey(username);

    const user = db.prepare(`
        SELECT *
        FROM users
        WHERE username_key = ?
    `).get(normalized);

    if (!user) {
        return res.status(401).json({
            error: "Неверное имя или пароль."
        });
    }

    try {
        const salt = Buffer.from(user.password_salt, "hex");

        const enteredHash = await pbkdf2(
            password,
            salt,
            210000,
            32,
            "sha256"
        );

        const correct = passwordEquals(
            user.password_hash,
            enteredHash.toString("hex")
        );

        if (!correct) {
            return res.status(401).json({
                error: "Неверное имя или пароль."
            });
        }

        const token = createSession(user.id);

        return res.json({
            token,
            user: {
                username: user.username
            },
            state: publicGameState(user.id)
        });

    } catch (error) {
        console.error("Ошибка входа:", error);

        return res.status(500).json({
            error: "Не удалось выполнить вход."
        });
    }
});


// =====================================
// ВЫХОД
// =====================================

app.post("/api/auth/logout", authenticate, function (req, res) {
    db.prepare(`
        DELETE FROM sessions
        WHERE token_hash = ?
    `).run(req.user.tokenHash);

    res.json({
        success: true
    });
});


// =====================================
// ПРОВЕРКА АККАУНТА
// =====================================

app.get("/api/me", authenticate, function (req, res) {
    ensureWeeklyPeriod();

    res.json({
        user: {
            username: req.user.username
        },
        state: publicGameState(req.user.id)
    });
});


// =====================================
// ЗАГРУЗКА ИГРЫ
// =====================================

app.get("/api/state", authenticate, function (req, res) {
    ensureWeeklyPeriod();

    sendGameState(res, req.user.id);
});


// =====================================
// ОБЫЧНЫЙ КЛИК
// =====================================

app.post("/api/click", authenticate, function (req, res) {
    const now = Date.now();

    const state = readGameState(req.user.id);

    if (!state) {
        return res.status(404).json({
            error: "Игровое сохранение не найдено."
        });
    }

    expirePotions(state);

    const cooldown = (
        state.speed_ends_at &&
        state.speed_ends_at > now
    )
        ? SPEED_CLICK_COOLDOWN
        : CLICK_COOLDOWN;

    if (now - state.last_click_at < cooldown) {
        return res.status(429).json({
            error: "Слишком быстро. Подожди немного.",
            retryAfter: cooldown - (now - state.last_click_at)
        });
    }

    state.last_click_at = now;

    const doubleActive =
        state.double_ends_at &&
        state.double_ends_at > now;

    const multiplier = doubleActive ? 2 : 1;

    const earned = state.click_power * multiplier;

    addEarned(state, earned);
    addTerminalDigit(state);

    writeGameState(state);

    sendGameState(res, req.user.id);
});


// =====================================
// ПОКУПКА УЛУЧШЕНИЯ КЛИКА
// =====================================

app.post("/api/upgrade/buy", authenticate, function (req, res) {
    const state = readGameState(req.user.id);

    const upgrade = UPGRADES[state.next_upgrade_index];

    if (!upgrade) {
        return res.status(400).json({
            error: "Все доступные улучшения уже куплены."
        });
    }

    if (state.balance < upgrade.cost) {
        return res.status(400).json({
            error: "Недостаточно строк кода."
        });
    }

    state.balance = roundCode(
        state.balance - upgrade.cost
    );

    state.click_power = upgrade.power;
    state.next_upgrade_index++;

    writeGameState(state);

    sendGameState(res, req.user.id);
});


// =====================================
// ПОКУПКА DIGITAL SCREEN
// =====================================

app.post("/api/auto-generator/buy", authenticate, function (req, res) {
    const state = readGameState(req.user.id);

    if (state.auto_generator_purchased) {
        return res.status(400).json({
            error: "Digital Screen уже куплен."
        });
    }

    if (state.balance < AUTO_GENERATOR_COST) {
        return res.status(400).json({
            error: "Недостаточно строк кода."
        });
    }

    const now = Date.now();

    state.balance = roundCode(
        state.balance - AUTO_GENERATOR_COST
    );

    state.auto_generator_purchased = 1;
    state.auto_generator_active = 1;
    state.auto_generator_last_tick = now;

    writeGameState(state);

    sendGameState(res, req.user.id);
});


// =====================================
// ВКЛЮЧЕНИЕ И ВЫКЛЮЧЕНИЕ DIGITAL SCREEN
// =====================================

app.post("/api/auto-generator/toggle", authenticate, function (req, res) {
    const state = readGameState(req.user.id);

    if (!state.auto_generator_purchased) {
        return res.status(400).json({
            error: "Сначала купи Digital Screen."
        });
    }

    const active = req.body?.active === true;

    state.auto_generator_active = active ? 1 : 0;
    state.auto_generator_last_tick = Date.now();

    writeGameState(state);

    sendGameState(res, req.user.id);
});


// =====================================
// ПОКУПКА AUTO CLICKER
// =====================================

app.post("/api/auto-clicker/buy", authenticate, function (req, res) {
    const state = readGameState(req.user.id);

    if (state.auto_clicker_purchased) {
        return res.status(400).json({
            error: "Auto Clicker уже куплен."
        });
    }

    if (state.balance < AUTO_CLICKER_COST) {
        return res.status(400).json({
            error: "Недостаточно строк кода."
        });
    }

    state.balance = roundCode(
        state.balance - AUTO_CLICKER_COST
    );

    state.auto_clicker_purchased = 1;
    state.auto_clicker_active = 1;
    state.auto_clicker_last_tick = Date.now();

    writeGameState(state);

    sendGameState(res, req.user.id);
});


// =====================================
// ВКЛЮЧЕНИЕ И ВЫКЛЮЧЕНИЕ AUTO CLICKER
// =====================================

app.post("/api/auto-clicker/toggle", authenticate, function (req, res) {
    const state = readGameState(req.user.id);

    if (!state.auto_clicker_purchased) {
        return res.status(400).json({
            error: "Сначала купи Auto Clicker."
        });
    }

    const active = req.body?.active === true;

    state.auto_clicker_active = active ? 1 : 0;
    state.auto_clicker_last_tick = Date.now();

    writeGameState(state);

    sendGameState(res, req.user.id);
});


// =====================================
// ПОКУПКА ЗЕЛИЙ
// =====================================

app.post("/api/potions/buy", authenticate, function (req, res) {
    const type = req.body?.type;

    const state = readGameState(req.user.id);

    if (type === "double") {
        if (state.balance < DOUBLE_CODE_COST) {
            return res.status(400).json({
                error: "Недостаточно строк кода."
            });
        }

        state.balance = roundCode(
            state.balance - DOUBLE_CODE_COST
        );

        state.double_potions++;

    } else if (type === "speed") {
        if (state.balance < SPEED_POTION_COST) {
            return res.status(400).json({
                error: "Недостаточно строк кода."
            });
        }

        state.balance = roundCode(
            state.balance - SPEED_POTION_COST
        );

        state.speed_potions++;

    } else {
        return res.status(400).json({
            error: "Неизвестный тип зелья."
        });
    }

    writeGameState(state);

    sendGameState(res, req.user.id);
});


// =====================================
// ИСПОЛЬЗОВАНИЕ ЗЕЛИЙ
// =====================================

app.post("/api/potions/use", authenticate, function (req, res) {
    const type = req.body?.type;

    const state = readGameState(req.user.id);

    expirePotions(state);

    const now = Date.now();

    if (type === "double") {
        if (state.double_ends_at) {
            return res.status(400).json({
                error: "Double Code уже активен."
            });
        }

        if (state.double_potions <= 0) {
            return res.status(400).json({
                error: "У тебя нет Double Code."
            });
        }

        state.double_potions--;

        state.double_ends_at =
            now + DOUBLE_CODE_DURATION;

    } else if (type === "speed") {
        if (state.speed_ends_at) {
            return res.status(400).json({
                error: "Speed Potion уже активен."
            });
        }

        if (state.speed_potions <= 0) {
            return res.status(400).json({
                error: "У тебя нет Speed Potion."
            });
        }

        state.speed_potions--;

        state.speed_ends_at =
            now + SPEED_POTION_DURATION;

    } else {
        return res.status(400).json({
            error: "Неизвестный тип зелья."
        });
    }

    writeGameState(state);

    sendGameState(res, req.user.id);
});


// =====================================
// ГЛОБАЛЬНЫЙ LEADERBOARD TOP 100
// =====================================

app.get("/api/leaderboard", authenticate, function (req, res) {
    ensureWeeklyPeriod();

    const rows = db.prepare(`
        SELECT
            users.id,
            users.username,
            game_state.weekly_earned,
            game_state.total_earned
        FROM game_state
        JOIN users ON users.id = game_state.user_id
        ORDER BY
            game_state.weekly_earned DESC,
            game_state.total_earned DESC,
            users.id ASC
        LIMIT 100
    `).all();

    const leaderboard = rows.map(function (row, index) {
        return {
            rank: index + 1,
            username: row.username,
            weeklyEarned: row.weekly_earned,
            totalEarned: row.total_earned,
            isCurrentUser: row.id === req.user.id
        };
    });

    const current = readGameState(req.user.id);

    const rank = db.prepare(`
        SELECT COUNT(*) + 1 AS rank
        FROM game_state
        WHERE
            weekly_earned > ?
            OR (
                weekly_earned = ?
                AND (
                    total_earned > ?
                    OR (
                        total_earned = ?
                        AND user_id < ?
                    )
                )
            )
    `).get(
        current.weekly_earned,
        current.weekly_earned,
        current.total_earned,
        current.total_earned,
        req.user.id
    ).rank;

    const previousWinners = db.prepare(`
        SELECT
            week_key,
            place,
            username,
            reward_text
        FROM weekly_winners
        ORDER BY awarded_at DESC, place ASC
        LIMIT 3
    `).all();

    res.json({
        leaderboard,
        myRank: rank,
        weeklyEarned: current.weekly_earned,
        weekEndsAt: getNextWeekTimestamp(),
        previousWinners
    });
});


// =====================================
// ПАСИВНАЯ ЭКОНОМИКА
// =====================================

function runPassiveTick() {
    const now = Date.now();

    const activePlayers = db.prepare(`
        SELECT *
        FROM game_state
        WHERE auto_generator_active = 1
           OR auto_clicker_active = 1
    `).all();

    for (const state of activePlayers) {
        let changed = false;

        expirePotions(state);

        // Digital Screen: +3 каждые 2 секунды
        if (state.auto_generator_active) {
            if (!state.auto_generator_last_tick) {
                state.auto_generator_last_tick = now;
            }

            const passed = now - state.auto_generator_last_tick;

            const intervals = Math.floor(
                passed / AUTO_GENERATOR_INTERVAL
            );

            if (intervals > 0) {
                addEarned(
                    state,
                    intervals * AUTO_GENERATOR_REWARD
                );

                state.auto_generator_last_tick +=
                    intervals * AUTO_GENERATOR_INTERVAL;

                changed = true;
            }
        }

        // Auto Clicker: один клик каждые 0,2 секунды
        if (state.auto_clicker_active) {
            if (!state.auto_clicker_last_tick) {
                state.auto_clicker_last_tick = now;
            }

            const passed = now - state.auto_clicker_last_tick;

            const intervals = Math.min(
                20,
                Math.floor(passed / AUTO_CLICKER_INTERVAL)
            );

            if (intervals > 0) {
                const doubleActive =
                    state.double_ends_at &&
                    state.double_ends_at > now;

                const multiplier = doubleActive ? 2 : 1;

                const amount =
                    state.click_power * multiplier * intervals;

                addEarned(state, amount);

                for (let i = 0; i < intervals; i++) {
                    addTerminalDigit(state);
                }

                state.auto_clicker_last_tick +=
                    intervals * AUTO_CLICKER_INTERVAL;

                changed = true;
            }
        }

        if (changed) {
            writeGameState(state);
        }
    }
}


// =====================================
// СБРОС НЕДЕЛИ
// =====================================

ensureWeeklyPeriod();

setInterval(function () {
    try {
        ensureWeeklyPeriod();
    } catch (error) {
        console.error("Ошибка обновления рейтинга:", error);
    }
}, 60 * 1000);


// =====================================
// ЗАПУСК ПАССИВНЫХ СИСТЕМ
// =====================================

// При перезапуске сервера не начисляем доход
// за время, когда сервер был выключен.
db.prepare(`
    UPDATE game_state
    SET
        auto_generator_last_tick = ?,
        auto_clicker_last_tick = ?
    WHERE
        auto_generator_active = 1
        OR auto_clicker_active = 1
`).run(Date.now(), Date.now());

setInterval(function () {
    try {
        runPassiveTick();
    } catch (error) {
        console.error("Ошибка автоматического заработка:", error);
    }
}, 100);


// =====================================
// СТРАНИЦА ИГРЫ
// =====================================

app.get("/", function (req, res) {
    res.sendFile(path.join(PROJECT_ROOT, "index.html"));
});

app.get("/style.css", function (req, res) {
    res.sendFile(path.join(PROJECT_ROOT, "style.css"));
});

app.get("/script.js", function (req, res) {
    res.sendFile(path.join(PROJECT_ROOT, "script.js"));
});

app.get("/api/health", function (req, res) {
    res.json({
        status: "online",
        game: "HACKER CLICKER",
        time: Date.now()
    });
});


// =====================================
// ОБРАБОТКА НЕИЗВЕСТНЫХ API
// =====================================

app.use("/api", function (req, res) {
    res.status(404).json({
        error: "API endpoint не найден."
    });
});


// =====================================
// ОБРАБОТКА ОШИБОК
// =====================================

app.use(function (error, req, res, next) {
    console.error("Ошибка сервера:", error);

    if (res.headersSent) {
        return next(error);
    }

    res.status(500).json({
        error: "Внутренняя ошибка сервера."
    });
});


// =====================================
// ЗАПУСК СЕРВЕРА
// =====================================

app.listen(PORT, "0.0.0.0", function () {
    console.log("-----------------------------------");
    console.log(" HACKER CLICKER SERVER");
    console.log("-----------------------------------");
    console.log(`Game: http://localhost:${PORT}`);
    console.log(`Database: backend/data/hacker-clicker.sqlite`);
    console.log("Leaderboard: weekly TOP 100");
    console.log("-----------------------------------");
});
