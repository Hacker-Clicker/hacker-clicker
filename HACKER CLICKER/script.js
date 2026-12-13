
// ============================================
// HACKER CLICKER — ECONOMY REDESIGN
// ============================================


// ============================================
// 1. ОСНОВНЫЕ НАСТРОЙКИ
// ============================================

const KEYS = {
    accounts: "hc_local_accounts_v1",
    currentUser: "hc_local_current_user_v1",
    savePrefix: "hc_local_save_v1_",
    week: "hc_local_week_v1",
    winners: "hc_local_winners_v1",
    audioSettings: "hc_local_audio_settings_v1"
};

const STARTING_BALANCE = 50;
const GUEST_USER_KEY = "guest@local";

const CLICK_COOLDOWN = 100;
const SPEED_CLICK_COOLDOWN = 50;

const AUTO_GENERATOR_COST = 200;
const AUTO_GENERATOR_INTERVAL = 2000;

const DIGITAL_SCREEN_REWARDS = [
    3, 5, 9, 16, 28, 48, 80, 130, 210, 330, 500
];

const DIGITAL_SCREEN_UPGRADE_COSTS = [
    350,
    600,
    1100,
    2000,
    3600,
    6500,
    11000,
    19000,
    32000,
    52000
];

const DIGITAL_SCREEN_MAX_LEVEL =
    DIGITAL_SCREEN_REWARDS.length - 1;

const AUTO_CLICKER_COST = 8000;
const AUTO_CLICKER_INTERVAL = 200;

const DOUBLE_CODE_BASE_COST = 650;
const DOUBLE_CODE_DURATION = 3 * 60 * 1000;

const SPEED_POTION_BASE_COST = 500;
const SPEED_POTION_DURATION = 3 * 60 * 1000;

const MAX_TERMINAL_LINES = 300;

const VIRUS_CHANCE = 0.005;
const VIRUS_BUTTON_INTERVAL = 5000;
const VIRUS_PENALTY = 0.05;


// ============================================
// 2. УЛУЧШЕНИЯ КЛИКА
// ============================================

const UPGRADES = [
    { cost: 50, power: 2 },
    { cost: 180, power: 3 },
    { cost: 500, power: 5 },
    { cost: 1200, power: 8 },
    { cost: 3000, power: 13 },
    { cost: 7500, power: 21 },
    { cost: 18000, power: 34 },
    { cost: 40000, power: 55 },
    { cost: 90000, power: 85 },
    { cost: 180000, power: 130 },
    { cost: 350000, power: 200 }
];


// ============================================
// 3. ДЕРЕВО ПРОКАЧКИ
// ============================================

const BRANCH_RESET_COST = 100000;
const BRANCH_LEVELS = 10;

const SPEED_BRANCH_COOLDOWNS = [
    95, 92, 90, 88, 86,
    84, 83, 82, 81, 80
];

const SPEED_BRANCH_COSTS = [
    250,
    500,
    1000,
    2200,
    4500,
    8500,
    15000,
    26000,
    43000,
    70000
];

const POWER_BRANCH_MULTIPLIERS = [
    1.1, 1.25, 1.45, 1.7, 2,
    2.4, 2.9, 3.5, 4.2, 5
];

const POWER_BRANCH_COSTS = [
    400,
    1000,
    2500,
    6000,
    14000,
    32000,
    70000,
    150000,
    320000,
    650000
];

const BRANCH_POSITIONS = {
    speed: [
        { x: 175, y: 230 },
        { x: 275, y: 165 },
        { x: 375, y: 215 },
        { x: 475, y: 130 },
        { x: 575, y: 180 },
        { x: 675, y: 115 },
        { x: 775, y: 170 },
        { x: 875, y: 100 },
        { x: 975, y: 150 },
        { x: 1085, y: 90 }
    ],

    power: [
        { x: 175, y: 440 },
        { x: 275, y: 505 },
        { x: 375, y: 455 },
        { x: 475, y: 545 },
        { x: 575, y: 485 },
        { x: 675, y: 560 },
        { x: 775, y: 500 },
        { x: 875, y: 575 },
        { x: 975, y: 510 },
        { x: 1085, y: 590 }
    ]
};

const BRANCH_DECORATIONS = [
    { path: "speed", from: 0, x: 215, y: 155 },
    { path: "speed", from: 1, x: 245, y: 95 },
    { path: "speed", from: 2, x: 405, y: 145 },
    { path: "speed", from: 3, x: 435, y: 70 },
    { path: "speed", from: 4, x: 610, y: 115 },
    { path: "speed", from: 5, x: 635, y: 55 },
    { path: "speed", from: 6, x: 815, y: 115 },
    { path: "speed", from: 7, x: 835, y: 55 },
    { path: "speed", from: 8, x: 1015, y: 95 },

    { path: "power", from: 0, x: 215, y: 505 },
    { path: "power", from: 1, x: 245, y: 565 },
    { path: "power", from: 2, x: 405, y: 515 },
    { path: "power", from: 3, x: 435, y: 605 },
    { path: "power", from: 4, x: 610, y: 545 },
    { path: "power", from: 5, x: 635, y: 620 },
    { path: "power", from: 6, x: 815, y: 555 },
    { path: "power", from: 7, x: 835, y: 630 },
    { path: "power", from: 8, x: 1015, y: 565 }
];


// ============================================
// 4. МУЗЫКА И ЗВУКИ
// ============================================

const DEFAULT_AUDIO_SETTINGS = {
    enabled: true,
    musicEnabled: true,
    master: 0.70,
    music: 0.35,
    typing: 0.55,
    ui: 0.60,
    animations: true
};

const MUSIC_BPM = 76;
const MUSIC_BEAT = 60 / MUSIC_BPM;

const MUSIC_CHORDS = [
    [48, 55, 59, 64],
    [45, 52, 55, 60],
    [41, 48, 52, 57],
    [43, 50, 57, 62]
];

const MUSIC_BASS = [
    36,
    33,
    29,
    31
];


// ============================================
// 5. HTML-ЭЛЕМЕНТЫ
// ============================================

const $ = id => document.getElementById(id);

const el = {
    authScreen: $("auth-screen"),
    gameContainer: $("game-container"),

    loginTab: $("login-tab"),
    registerTab: $("register-tab"),

    loginForm: $("login-form"),
    registerForm: $("register-form"),

    loginUsername: $("login-username"),
    loginPassword: $("login-password"),

    registerUsername: $("register-username"),
    registerPassword: $("register-password"),
    registerConfirm: $("register-confirm"),

    authMessage: $("auth-message"),
    guestLoginButton: $("guest-login-button"),

    currentPlayerName: $("current-player-name"),
    logoutButton: $("logout-button"),

    codeCounter: $("code-counter"),
    totalEarned: $("total-earned"),
    counter: document.querySelector(".counter"),
    codeButton: $("code-button"),

    terminalBackground: $("terminal-background"),
    terminalOutput: $("terminal-output"),

    openShop: $("open-shop"),
    closeShop: $("close-shop"),
    shopPanel: $("shop-panel"),

    openSettings: $("open-settings"),
    closeSettings: $("close-settings"),
    settingsPanel: $("settings-panel"),

    openBranches: $("open-branches"),
    closeBranches: $("close-branches"),
    branchesPanel: $("branches-panel"),

    branchMapSvg: $("branch-map-svg"),
    branchMapNodes: $("branch-map-nodes"),

    branchOverallStatus: $("branch-overall-status"),
    branchResetButton: $("branch-reset-button"),
    branchResetNote: $("branch-reset-note"),

    soundEnabled: $("sound-enabled"),
    musicEnabled: $("music-enabled"),

    masterVolume: $("master-volume"),
    musicVolume: $("music-volume"),
    typingVolume: $("typing-volume"),
    uiVolume: $("ui-volume"),

    masterVolumeValue: $("master-volume-value"),
    musicVolumeValue: $("music-volume-value"),
    typingVolumeValue: $("typing-volume-value"),
    uiVolumeValue: $("ui-volume-value"),

    animationsEnabled: $("animations-enabled"),
    testTypingSound: $("test-typing-sound"),
    testUiSound: $("test-ui-sound"),
    audioStatus: $("audio-status"),

    upgradePreview: $("upgrade-preview"),
    upgradeCost: $("upgrade-cost"),
    buyUpgrade: $("buy-upgrade"),
    shopMessage: $("shop-message"),

    buyGenerator: $("buy-auto-generator"),
    upgradeGenerator: $("upgrade-auto-generator"),
    toggleGenerator: $("toggle-auto-generator"),
    generatorMessage: $("auto-generator-message"),

    autoScreen: $("auto-screen"),
    autoScreenTrack: $("auto-screen-track"),
    autoScreenIncome: $("auto-screen-income"),

    digitalScreenLevel: $("digital-screen-level"),
    digitalScreenIncome: $("digital-screen-income"),
    digitalScreenNext: $("digital-screen-next"),
    digitalScreenNextRow: $("digital-screen-next-row"),
    digitalScreenUpgradeCost: $("digital-screen-upgrade-cost"),
    digitalScreenCostRow: $("digital-screen-cost-row"),

    buyClicker: $("buy-auto-clicker"),
    toggleClicker: $("toggle-auto-clicker"),
    clickerMessage: $("auto-clicker-message"),

    buyDouble: $("buy-double-code"),
    useDouble: $("use-double-code"),
    doubleInventory: $("double-inventory"),
    doubleMessage: $("double-code-message"),
    doubleTimer: $("double-code-timer"),
    doublePrice: $("double-price"),

    buySpeed: $("buy-speed-potion"),
    useSpeed: $("use-speed-potion"),
    speedInventory: $("speed-inventory"),
    speedMessage: $("speed-potion-message"),
    speedTimer: $("speed-potion-timer"),
    speedPrice: $("speed-price"),

    openLeaderboard: $("open-leaderboard"),
    closeLeaderboard: $("close-leaderboard"),
    leaderboardPanel: $("leaderboard-panel"),
    leaderboardList: $("leaderboard-list"),
    leaderboardRank: $("leaderboard-my-rank"),
    leaderboardWeekInfo: $("leaderboard-week-info"),
    previousWinners: $("previous-winners-list"),

    gameMessage: $("game-message"),

    virusOverlay: $("virus-overlay"),
    virusTarget: $("virus-target"),
    virusProgress: $("virus-progress")
};


// ============================================
// 6. ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ
// ============================================

let accounts = {};
let currentUserKey = null;
let state = null;

let lastManualClick = 0;

let generatorAccumulator = 0;
let clickerAccumulator = 0;

let gameLoopTimer = null;
let renderTimer = null;
let messageTimer = null;

let virusActive = false;
let virusHits = 0;
let virusHitsRequired = 0;
let virusTimer = null;
let virusNextSpawnAt = 0;

let virusAlarmInterval = null;
let lastTypingSoundAt = 0;

let audioSettings = { ...DEFAULT_AUDIO_SETTINGS };

let audioContext = null;
let audioMasterGain = null;
let audioSfxGain = null;
let audioMusicGain = null;
let audioTypingGain = null;
let audioUiGain = null;

let audioResumePromise = null;

let musicSchedulerTimer = null;
let musicBeatIndex = 0;
let nextMusicBeatAt = 0;

let branchNodeElements = {
    speed: [],
    power: []
};

let branchLineElements = {
    speed: [],
    power: []
};


// ============================================
// 7. НАЧАЛЬНОЕ СОСТОЯНИЕ
// ============================================

function defaultState() {
    return {
        balance: STARTING_BALANCE,

        totalEarned: 0,
        weeklyEarned: 0,

        clickPower: 1,
        nextUpgradeIndex: 0,

        autoGeneratorPurchased: false,
        autoGeneratorActive: false,
        digitalScreenLevel: 0,

        autoClickerPurchased: false,
        autoClickerActive: false,

        doublePotions: 0,
        speedPotions: 0,

        doubleEndsAt: null,
        speedEndsAt: null,

        terminalLines: [],
        digitsInCurrentLine: 0,
        currentLineLimit: 0,

        branchPath: null,
        branchLevel: 0,
        branchResets: 0,
        branchFreeUpgrades: 0
    };
}


// ============================================
// 8. ОБЩИЕ ФУНКЦИИ
// ============================================

function normalizeUsername(value) {
    return value.trim().toLocaleLowerCase();
}

function accountSaveKey(username) {
    return KEYS.savePrefix + username;
}

function formatNumber(number) {
    return new Intl.NumberFormat("ru-RU", {
        maximumFractionDigits: 2
    }).format(number);
}

function formatTime(milliseconds) {
    const totalSeconds = Math.max(
        0,
        Math.ceil(milliseconds / 1000)
    );

    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    return (
        String(minutes).padStart(2, "0") +
        ":" +
        String(seconds).padStart(2, "0")
    );
}

function formatCooldown(milliseconds) {
    return (
        (milliseconds / 1000)
            .toFixed(3)
            .replace(".", ",") +
        " сек."
    );
}

function randomInteger(min, max) {
    return Math.floor(
        Math.random() * (max - min + 1)
    ) + min;
}

function roundNumber(number) {
    return Math.round(number * 100) / 100;
}

function showMessage(message) {
    el.gameMessage.textContent = message;
    el.gameMessage.classList.add("visible");

    clearTimeout(messageTimer);

    messageTimer = setTimeout(() => {
        el.gameMessage.classList.remove("visible");
        el.gameMessage.textContent = "";
    }, 3000);
}


// ============================================
// 9. LOCAL STORAGE
// ============================================

function readJson(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;

    } catch (error) {
        console.error("Ошибка чтения данных:", error);
        return fallback;
    }
}

function saveAccounts() {
    try {
        localStorage.setItem(
            KEYS.accounts,
            JSON.stringify(accounts)
        );
    } catch (error) {
        console.error("Ошибка сохранения аккаунтов:", error);
    }
}

function saveGame() {
    if (!currentUserKey || !state) return;

    try {
        localStorage.setItem(
            accountSaveKey(currentUserKey),
            JSON.stringify(state)
        );
    } catch (error) {
        console.error("Ошибка сохранения игры:", error);
        showMessage("Не удалось сохранить прогресс.");
    }
}

function loadGame(usernameKey) {
    const saved = readJson(
        accountSaveKey(usernameKey),
        null
    );

    const fresh = defaultState();

    if (!saved || typeof saved !== "object") {
        return fresh;
    }

    const numberFields = [
        "balance",
        "totalEarned",
        "weeklyEarned",
        "clickPower"
    ];

    for (const field of numberFields) {
        if (
            typeof saved[field] === "number" &&
            Number.isFinite(saved[field]) &&
            saved[field] >= 0
        ) {
            fresh[field] = saved[field];
        }
    }

    if (
        Number.isInteger(saved.nextUpgradeIndex) &&
        saved.nextUpgradeIndex >= 0 &&
        saved.nextUpgradeIndex <= UPGRADES.length
    ) {
        fresh.nextUpgradeIndex = saved.nextUpgradeIndex;
    }

    const booleanFields = [
        "autoGeneratorPurchased",
        "autoGeneratorActive",
        "autoClickerPurchased",
        "autoClickerActive"
    ];

    for (const field of booleanFields) {
        fresh[field] = saved[field] === true;
    }

    fresh.autoGeneratorActive =
        fresh.autoGeneratorPurchased &&
        fresh.autoGeneratorActive;

    fresh.autoClickerActive =
        fresh.autoClickerPurchased &&
        fresh.autoClickerActive;

    if (
        Number.isInteger(saved.digitalScreenLevel) &&
        saved.digitalScreenLevel >= 0
    ) {
        fresh.digitalScreenLevel = Math.min(
            saved.digitalScreenLevel,
            DIGITAL_SCREEN_MAX_LEVEL
        );
    }

    for (const field of [
        "doublePotions",
        "speedPotions"
    ]) {
        if (
            Number.isInteger(saved[field]) &&
            saved[field] >= 0
        ) {
            fresh[field] = saved[field];
        }
    }

    for (const field of [
        "doubleEndsAt",
        "speedEndsAt"
    ]) {
        if (
            typeof saved[field] === "number" &&
            Number.isFinite(saved[field])
        ) {
            fresh[field] = saved[field];
        }
    }

    if (Array.isArray(saved.terminalLines)) {
        fresh.terminalLines = saved.terminalLines
            .filter(line => typeof line === "string")
            .slice(-MAX_TERMINAL_LINES);
    }

    if (
        Number.isInteger(saved.digitsInCurrentLine) &&
        saved.digitsInCurrentLine >= 0
    ) {
        fresh.digitsInCurrentLine = saved.digitsInCurrentLine;
    }

    if (
        Number.isInteger(saved.currentLineLimit) &&
        saved.currentLineLimit >= 0 &&
        saved.currentLineLimit <= 30
    ) {
        fresh.currentLineLimit = saved.currentLineLimit;
    }

    if (
        saved.branchPath === "speed" ||
        saved.branchPath === "power"
    ) {
        fresh.branchPath = saved.branchPath;
    }

    if (
        Number.isInteger(saved.branchLevel) &&
        saved.branchLevel >= 0
    ) {
        fresh.branchLevel = Math.min(
            saved.branchLevel,
            BRANCH_LEVELS
        );
    }

    if (
        Number.isInteger(saved.branchResets) &&
        saved.branchResets >= 0
    ) {
        fresh.branchResets = saved.branchResets;
    }

    if (
        Number.isInteger(saved.branchFreeUpgrades) &&
        saved.branchFreeUpgrades >= 0
    ) {
        fresh.branchFreeUpgrades = Math.min(
            saved.branchFreeUpgrades,
            3
        );
    }

    if (!fresh.branchPath) {
        fresh.branchLevel = 0;
    }

    return fresh;
}


// ============================================
// 10. ХЕШИРОВАНИЕ ПАРОЛЕЙ
// ============================================

function bytesToHex(bytes) {
    return Array.from(
        bytes,
        byte => byte.toString(16).padStart(2, "0")
    ).join("");
}

function hexToBytes(hex) {
    const output = new Uint8Array(hex.length / 2);

    for (let i = 0; i < output.length; i++) {
        output[i] = parseInt(
            hex.slice(i * 2, i * 2 + 2),
            16
        );
    }

    return output;
}

function createSalt() {
    const salt = new Uint8Array(16);
    crypto.getRandomValues(salt);
    return bytesToHex(salt);
}

async function hashPassword(password, saltHex) {
    if (!crypto.subtle) {
        throw new Error(
            "Запусти игру через VS Code Live Server."
        );
    }

    const key = await crypto.subtle.importKey(
        "raw",
        new TextEncoder().encode(password),
        "PBKDF2",
        false,
        ["deriveBits"]
    );

    const bits = await crypto.subtle.deriveBits(
        {
            name: "PBKDF2",
            salt: hexToBytes(saltHex),
            iterations: 120000,
            hash: "SHA-256"
        },
        key,
        256
    );

    return bytesToHex(new Uint8Array(bits));
}

function constantTimeEqual(a, b) {
    if (a.length !== b.length) return false;

    let difference = 0;

    for (let i = 0; i < a.length; i++) {
        difference |= a.charCodeAt(i) ^ b.charCodeAt(i);
    }

    return difference === 0;
}


// ============================================
// 11. ЦЕНЫ ЗЕЛИЙ
// ============================================

function getDoubleCodeCost() {
    if (!state) return DOUBLE_CODE_BASE_COST;

    return Math.max(
        DOUBLE_CODE_BASE_COST,
        Math.ceil(state.clickPower * DOUBLE_CODE_BASE_COST)
    );
}

function getSpeedPotionCost() {
    if (!state) return SPEED_POTION_BASE_COST;

    return Math.max(
        SPEED_POTION_BASE_COST,
        Math.ceil(state.clickPower * SPEED_POTION_BASE_COST)
    );
}


// ============================================
// 12. AUDIO SETTINGS
// ============================================

function clampVolume(value) {
    const number = Number(value);

    if (!Number.isFinite(number)) return 0;

    return Math.min(1, Math.max(0, number));
}

function loadAudioSettings() {
    const saved = readJson(KEYS.audioSettings, {});

    audioSettings = {
        enabled: saved.enabled !== false,
        musicEnabled: saved.musicEnabled !== false,

        master: clampVolume(
            saved.master ?? DEFAULT_AUDIO_SETTINGS.master
        ),

        music: clampVolume(
            saved.music ?? DEFAULT_AUDIO_SETTINGS.music
        ),

        typing: clampVolume(
            saved.typing ?? DEFAULT_AUDIO_SETTINGS.typing
        ),

        ui: clampVolume(
            saved.ui ?? DEFAULT_AUDIO_SETTINGS.ui
        ),

        animations: saved.animations !== false
    };

    renderAudioSettings();
    applyAudioSettings();
}

function saveAudioSettings() {
    try {
        localStorage.setItem(
            KEYS.audioSettings,
            JSON.stringify(audioSettings)
        );

    } catch (error) {
        console.warn(
            "Ошибка сохранения настроек звука:",
            error
        );
    }
}

function renderAudioSettings() {
    el.soundEnabled.checked = audioSettings.enabled;
    el.musicEnabled.checked = audioSettings.musicEnabled;

    el.masterVolume.value =
        Math.round(audioSettings.master * 100);

    el.musicVolume.value =
        Math.round(audioSettings.music * 100);

    el.typingVolume.value =
        Math.round(audioSettings.typing * 100);

    el.uiVolume.value =
        Math.round(audioSettings.ui * 100);

    el.animationsEnabled.checked =
        audioSettings.animations;

    el.masterVolumeValue.textContent =
        `${Math.round(audioSettings.master * 100)}%`;

    el.musicVolumeValue.textContent =
        `${Math.round(audioSettings.music * 100)}%`;

    el.typingVolumeValue.textContent =
        `${Math.round(audioSettings.typing * 100)}%`;

    el.uiVolumeValue.textContent =
        `${Math.round(audioSettings.ui * 100)}%`;

    el.audioStatus.textContent =
        window.AudioContext || window.webkitAudioContext
            ? "Ambient-музыка и звуки создаются игрой."
            : "Этот браузер не поддерживает Web Audio API.";
}


// ============================================
// 13. AUDIO CONTEXT
// ============================================

function applyAudioSettings() {
    document.body.classList.toggle(
        "no-animations",
        !audioSettings.animations
    );

    document.body.classList.toggle(
        "animations-forced",
        audioSettings.animations
    );

    if (!audioContext) return;

    const now = audioContext.currentTime;

    audioMasterGain.gain.setTargetAtTime(
        audioSettings.master,
        now,
        0.04
    );

    audioSfxGain.gain.setTargetAtTime(
        audioSettings.enabled ? 1 : 0,
        now,
        0.04
    );

    audioMusicGain.gain.setTargetAtTime(
        audioSettings.musicEnabled
            ? audioSettings.music
            : 0,
        now,
        0.05
    );

    audioTypingGain.gain.setTargetAtTime(
        audioSettings.typing,
        now,
        0.04
    );

    audioUiGain.gain.setTargetAtTime(
        audioSettings.ui,
        now,
        0.04
    );
}

function ensureAudioContext() {
    const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) return null;

    if (!audioContext) {
        audioContext = new AudioContextClass();

        audioMasterGain = audioContext.createGain();
        audioSfxGain = audioContext.createGain();
        audioMusicGain = audioContext.createGain();

        audioTypingGain = audioContext.createGain();
        audioUiGain = audioContext.createGain();

        audioTypingGain.connect(audioSfxGain);
        audioUiGain.connect(audioSfxGain);

        audioSfxGain.connect(audioMasterGain);
        audioMusicGain.connect(audioMasterGain);

        audioMasterGain.connect(audioContext.destination);

        applyAudioSettings();
    }

    if (audioContext.state === "suspended") {
        if (!audioResumePromise) {
            audioResumePromise = audioContext.resume()
                .then(() => {
                    audioResumePromise = null;

                    if (
                        audioSettings.musicEnabled &&
                        audioSettings.music > 0 &&
                        !document.hidden
                    ) {
                        startBackgroundMusic();
                    }
                })
                .catch(() => {
                    audioResumePromise = null;
                });
        }

    } else if (
        audioSettings.musicEnabled &&
        audioSettings.music > 0 &&
        !document.hidden
    ) {
        startBackgroundMusic();
    }

    return audioContext;
}


// ============================================
// 14. MUSIC NOTES
// ============================================

function midiToFrequency(note) {
    return 440 * Math.pow(
        2,
        (note - 69) / 12
    );
}

function playMusicVoice(
    note,
    startAt,
    duration,
    volume,
    type = "sine",
    attack = 0.15,
    target = audioMusicGain
) {
    if (!audioContext || !target) return;

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    const endAt = startAt + duration;

    oscillator.type = type;

    oscillator.frequency.setValueAtTime(
        midiToFrequency(note),
        startAt
    );

    const safeAttack = Math.min(
        attack,
        duration * 0.45
    );

    gain.gain.setValueAtTime(
        0.0001,
        startAt
    );

    gain.gain.linearRampToValueAtTime(
        volume,
        startAt + safeAttack
    );

    gain.gain.setValueAtTime(
        volume,
        Math.max(
            startAt + safeAttack,
            startAt + duration * 0.72
        )
    );

    gain.gain.exponentialRampToValueAtTime(
        0.0001,
        endAt
    );

    oscillator.connect(gain);
    gain.connect(target);

    oscillator.start(startAt);
    oscillator.stop(endAt + 0.025);
}


// ============================================
// 15. AMBIENT MUSIC
// ============================================

function scheduleMusicStep(startAt) {
    const step = musicBeatIndex % 16;

    const bar = Math.floor(step / 4);
    const beat = step % 4;

    const chord = MUSIC_CHORDS[bar];

    if (beat === 0) {
        chord.forEach((note, index) => {
            const volume = index === 0
                ? 0.16
                : 0.11;

            playMusicVoice(
                note,
                startAt,
                MUSIC_BEAT * 3.85,
                volume,
                "sine",
                0.75
            );
        });

        playMusicVoice(
            MUSIC_BASS[bar],
            startAt,
            MUSIC_BEAT * 3.5,
            0.14,
            "sine",
            0.25
        );
    }

    if (beat === 1) {
        playMusicVoice(
            chord[2] + 12,
            startAt,
            0.55,
            0.065,
            "triangle",
            0.035
        );
    }

    if (beat === 3) {
        playMusicVoice(
            chord[1] + 12,
            startAt,
            0.65,
            0.055,
            "sine",
            0.06
        );
    }

    if (bar % 2 === 1 && beat === 2) {
        playMusicVoice(
            chord[3] + 12,
            startAt,
            0.8,
            0.045,
            "sine",
            0.12
        );
    }
}

function scheduleBackgroundMusic() {
    if (
        !audioContext ||
        audioContext.state !== "running" ||
        !audioSettings.musicEnabled ||
        audioSettings.music <= 0 ||
        document.hidden
    ) {
        return;
    }

    const scheduleUntil =
        audioContext.currentTime + 0.22;

    while (nextMusicBeatAt < scheduleUntil) {
        scheduleMusicStep(nextMusicBeatAt);

        nextMusicBeatAt += MUSIC_BEAT;
        musicBeatIndex++;
    }
}

function startBackgroundMusic() {
    if (
        !audioContext ||
        audioContext.state !== "running" ||
        !audioSettings.musicEnabled ||
        audioSettings.music <= 0 ||
        document.hidden ||
        musicSchedulerTimer !== null
    ) {
        return;
    }

    musicBeatIndex = 0;

    nextMusicBeatAt =
        audioContext.currentTime + 0.12;

    musicSchedulerTimer = setInterval(
        scheduleBackgroundMusic,
        80
    );

    scheduleBackgroundMusic();
}

function stopBackgroundMusic() {
    if (musicSchedulerTimer !== null) {
        clearInterval(musicSchedulerTimer);
        musicSchedulerTimer = null;
    }

    musicBeatIndex = 0;
    nextMusicBeatAt = 0;
}


// ============================================
// 16. ЗВУКОВЫЕ ЭФФЕКТЫ
// ============================================

function playTone({
    frequency = 520,
    endFrequency = frequency,
    duration = 0.09,
    type = "sine",
    volume = 0.18,
    channel = "ui",
    delay = 0
} = {}) {
    if (!audioSettings.enabled) return;

    const context = ensureAudioContext();

    if (!context) return;

    const oscillator = context.createOscillator();
    const gain = context.createGain();

    const startAt = context.currentTime + delay;
    const endAt = startAt + duration;

    const target =
        channel === "typing"
            ? audioTypingGain
            : audioUiGain;

    oscillator.type = type;

    oscillator.frequency.setValueAtTime(
        Math.max(30, frequency),
        startAt
    );

    oscillator.frequency.exponentialRampToValueAtTime(
        Math.max(30, endFrequency),
        endAt
    );

    gain.gain.setValueAtTime(
        0.0001,
        startAt
    );

    gain.gain.exponentialRampToValueAtTime(
        Math.max(0.0002, volume),
        startAt + Math.min(0.012, duration / 3)
    );

    gain.gain.exponentialRampToValueAtTime(
        0.0001,
        endAt
    );

    oscillator.connect(gain);
    gain.connect(target);

    oscillator.start(startAt);
    oscillator.stop(endAt + 0.015);
}

function playNoiseClick({
    duration = 0.026,
    volume = 0.14,
    cutoff = 4200,
    channel = "typing"
} = {}) {
    if (!audioSettings.enabled) return;

    const context = ensureAudioContext();

    if (!context) return;

    const frameCount = Math.max(
        1,
        Math.floor(context.sampleRate * duration)
    );

    const buffer = context.createBuffer(
        1,
        frameCount,
        context.sampleRate
    );

    const data = buffer.getChannelData(0);

    for (let i = 0; i < frameCount; i++) {
        const fade = 1 - i / frameCount;

        data[i] =
            (Math.random() * 2 - 1) *
            fade *
            fade;
    }

    const source = context.createBufferSource();
    const filter = context.createBiquadFilter();
    const gain = context.createGain();

    const target =
        channel === "typing"
            ? audioTypingGain
            : audioUiGain;

    filter.type = "lowpass";
    filter.frequency.value = cutoff;

    gain.gain.value = volume;

    source.buffer = buffer;

    source.connect(filter);
    filter.connect(gain);
    gain.connect(target);

    source.start();
}


// ============================================
// 17. ЗВУК КЛИКА
// ============================================

function playTypingSound(source = "manual") {
    if (!audioSettings.enabled) return;

    const now = performance.now();
    const isAuto = source === "auto";

    if (
        isAuto &&
        (Math.random() > 0.35 ||
        now - lastTypingSoundAt < 90)
    ) {
        return;
    }

    lastTypingSoundAt = now;

    const volume = isAuto ? 0.035 : 0.085;

    playNoiseClick({
        duration: 0.018 + Math.random() * 0.012,
        volume,
        cutoff: 3000 + Math.random() * 1800
    });

    const chord = MUSIC_CHORDS[
        Math.floor((musicBeatIndex % 16) / 4)
    ];

    const possibleNotes = [
        chord[1] + 12,
        chord[2] + 12,
        chord[3] + 12
    ];

    const selectedNote =
        possibleNotes[
            randomInteger(0, possibleNotes.length - 1)
        ];

    playTone({
        frequency: midiToFrequency(selectedNote),
        endFrequency: midiToFrequency(selectedNote) * 0.97,
        duration: 0.045,
        type: "sine",
        volume: isAuto ? 0.009 : 0.018,
        channel: "typing"
    });
}


// ============================================
// 18. ЗВУКИ ИНТЕРФЕЙСА
// ============================================

function playUiSound() {
    playTone({
        frequency: 659,
        endFrequency: 784,
        duration: 0.07,
        type: "sine",
        volume: 0.085
    });
}

function playToggleSound() {
    playTone({
        frequency: 523,
        endFrequency: 392,
        duration: 0.09,
        type: "sine",
        volume: 0.075
    });
}

function playPurchaseSound() {
    playTone({
        frequency: 523,
        endFrequency: 523,
        duration: 0.1,
        type: "sine",
        volume: 0.085
    });

    playTone({
        frequency: 659,
        endFrequency: 659,
        duration: 0.12,
        type: "sine",
        volume: 0.085,
        delay: 0.07
    });

    playTone({
        frequency: 784,
        endFrequency: 784,
        duration: 0.17,
        type: "sine",
        volume: 0.08,
        delay: 0.14
    });
}

function playPotionSound() {
    playTone({
        frequency: 440,
        endFrequency: 523,
        duration: 0.13,
        type: "sine",
        volume: 0.09
    });

    playTone({
        frequency: 659,
        endFrequency: 784,
        duration: 0.2,
        type: "sine",
        volume: 0.075,
        delay: 0.09
    });
}

function playErrorSound() {
    playTone({
        frequency: 293,
        endFrequency: 220,
        duration: 0.2,
        type: "triangle",
        volume: 0.1
    });
}

function playVirusTargetSound() {
    playTone({
        frequency: 784,
        endFrequency: 659,
        duration: 0.075,
        type: "square",
        volume: 0.075
    });
}

function playVirusAlarmPulse() {
    playTone({
        frequency: 494,
        endFrequency: 440,
        duration: 0.14,
        type: "square",
        volume: 0.055
    });

    playTone({
        frequency: 494,
        endFrequency: 440,
        duration: 0.14,
        type: "square",
        volume: 0.055,
        delay: 0.2
    });
}

function startVirusAlarm() {
    stopVirusAlarm();

    playVirusAlarmPulse();

    virusAlarmInterval = setInterval(
        playVirusAlarmPulse,
        1250
    );
}

function stopVirusAlarm() {
    if (virusAlarmInterval !== null) {
        clearInterval(virusAlarmInterval);
        virusAlarmInterval = null;
    }
}


// ============================================
// 19. ЗВУКИ КНОПОК
// ============================================

function playButtonSound(id) {
    const buttonSounds = {
        "open-shop": [523, 659],
        "open-leaderboard": [587, 784],
        "open-settings": [659, 784],
        "open-branches": [784, 988],

        "close-shop": [440, 392],
        "close-leaderboard": [494, 392],
        "close-settings": [523, 392],
        "close-branches": [587, 440],

        "login-tab": [523, 587],
        "register-tab": [587, 659],
        "logout-button": [392, 330]
    };

    if (
        id.startsWith("buy-") ||
        id === "upgrade-auto-generator" ||
        id === "buy-upgrade" ||
        id === "branch-reset-button"
    ) {
        playPurchaseSound();
        return;
    }

    if (id.startsWith("use-")) {
        playPotionSound();
        return;
    }

    if (id.startsWith("toggle-")) {
        playToggleSound();
        return;
    }

    const pair = buttonSounds[id];

    if (pair) {
        playTone({
            frequency: pair[0],
            endFrequency: pair[1],
            duration: 0.085,
            type: "sine",
            volume: 0.085
        });

        return;
    }

    playUiSound();
}


// ============================================
// 20. УПРАВЛЕНИЕ ЗВУКОМ
// ============================================

function updateAudioSettingFromControls() {
    audioSettings.enabled = el.soundEnabled.checked;
    audioSettings.musicEnabled = el.musicEnabled.checked;

    audioSettings.master =
        Number(el.masterVolume.value) / 100;

    audioSettings.music =
        Number(el.musicVolume.value) / 100;

    audioSettings.typing =
        Number(el.typingVolume.value) / 100;

    audioSettings.ui =
        Number(el.uiVolume.value) / 100;

    audioSettings.animations =
        el.animationsEnabled.checked;

    renderAudioSettings();
    applyAudioSettings();
    saveAudioSettings();

    if (
        audioSettings.musicEnabled &&
        audioSettings.music > 0
    ) {
        ensureAudioContext();

    } else {
        stopBackgroundMusic();
    }
}

[
    el.soundEnabled,
    el.musicEnabled,
    el.masterVolume,
    el.musicVolume,
    el.typingVolume,
    el.uiVolume,
    el.animationsEnabled
].forEach(control => {
    control.addEventListener(
        "input",
        updateAudioSettingFromControls
    );

    control.addEventListener(
        "change",
        updateAudioSettingFromControls
    );
});

el.testTypingSound.addEventListener("click", () => {
    ensureAudioContext();

    playTypingSound("manual");

    setTimeout(() => playTypingSound("manual"), 100);
    setTimeout(() => playTypingSound("manual"), 190);
});

el.testUiSound.addEventListener("click", () => {
    ensureAudioContext();
    playPurchaseSound();
});

document.addEventListener(
    "pointerdown",
    ensureAudioContext,
    { once: true }
);

document.addEventListener(
    "keydown",
    ensureAudioContext,
    { once: true }
);


// ============================================
// 21. АВТОРИЗАЦИЯ
// ============================================

function showAuthMode(mode) {
    const registerMode = mode === "register";

    el.loginForm.hidden = registerMode;
    el.registerForm.hidden = !registerMode;

    el.loginTab.classList.toggle("active", !registerMode);
    el.registerTab.classList.toggle("active", registerMode);

    el.authMessage.textContent = "";
}

el.loginTab.addEventListener("click", () => {
    showAuthMode("login");
});

el.registerTab.addEventListener("click", () => {
    showAuthMode("register");
});


// ============================================
// 22. ГОСТЕВОЙ ВХОД
// ============================================

el.guestLoginButton.addEventListener("click", () => {
    el.authMessage.textContent = "";

    el.loginForm.reset();
    el.registerForm.reset();

    startSession(GUEST_USER_KEY);
});


// ============================================
// 23. РЕГИСТРАЦИЯ
// ============================================

el.registerForm.addEventListener("submit", async event => {
    event.preventDefault();

    el.authMessage.textContent = "";

    const displayName = el.registerUsername.value.trim();
    const usernameKey = normalizeUsername(displayName);

    const password = el.registerPassword.value;
    const repeatedPassword = el.registerConfirm.value;

    if (!/^[\p{L}\p{N}_-]{3,16}$/u.test(displayName)) {
        el.authMessage.textContent =
            "Имя должно содержать 3–16 символов.";
        return;
    }

    if (password.length < 6 || password.length > 128) {
        el.authMessage.textContent =
            "Пароль должен содержать 6–128 символов.";
        return;
    }

    if (password !== repeatedPassword) {
        el.authMessage.textContent =
            "Пароли не совпадают.";
        return;
    }

    if (accounts[usernameKey]) {
        el.authMessage.textContent =
            "Это имя уже занято.";
        return;
    }

    const submit = el.registerForm.querySelector(
        "button[type='submit']"
    );

    submit.disabled = true;

    try {
        const salt = createSalt();

        const passwordHash = await hashPassword(
            password,
            salt
        );

        if (accounts[usernameKey]) {
            throw new Error("Это имя уже занято.");
        }

        accounts[usernameKey] = {
            displayName,
            salt,
            passwordHash,
            createdAt: Date.now()
        };

        saveAccounts();
        el.registerForm.reset();

        startSession(usernameKey);

    } catch (error) {
        el.authMessage.textContent =
            error.message || "Ошибка регистрации.";

    } finally {
        submit.disabled = false;
    }
});


// ============================================
// 24. ВХОД
// ============================================

el.loginForm.addEventListener("submit", async event => {
    event.preventDefault();

    el.authMessage.textContent = "";

    const usernameKey =
        normalizeUsername(el.loginUsername.value);

    const password = el.loginPassword.value;
    const account = accounts[usernameKey];

    if (!account) {
        el.authMessage.textContent =
            "Аккаунт не найден.";
        return;
    }

    const submit = el.loginForm.querySelector(
        "button[type='submit']"
    );

    submit.disabled = true;

    try {
        const enteredHash = await hashPassword(
            password,
            account.salt
        );

        if (!constantTimeEqual(enteredHash, account.passwordHash)) {
            el.authMessage.textContent =
                "Неверное имя или пароль.";
            return;
        }

        el.loginForm.reset();
        startSession(usernameKey);

    } catch (error) {
        el.authMessage.textContent =
            error.message || "Ошибка входа.";

    } finally {
        submit.disabled = false;
    }
});


// ============================================
// 25. ЗАПУСК СЕССИИ
// ============================================

function startSession(usernameKey) {
    stopGameLoops();
    clearVirusTimers();
    stopVirusAlarm();

    currentUserKey = usernameKey;
    state = loadGame(usernameKey);

    localStorage.setItem(
        KEYS.currentUser,
        usernameKey
    );

    el.currentPlayerName.textContent =
        usernameKey === GUEST_USER_KEY
            ? "Guest"
            : accounts[usernameKey].displayName;

    el.authScreen.hidden = true;
    el.gameContainer.hidden = false;

    closeAllPanels();

    el.virusOverlay.hidden = true;

    generatorAccumulator = 0;
    clickerAccumulator = 0;
    lastManualClick = 0;

    virusActive = false;

    renderTerminal();
    createAutoScreenStream();

    startGameLoops();
    render();

    saveGame();
}


// ============================================
// 26. ВЫХОД ИЗ АККАУНТА
// ============================================

function logout() {
    saveGame();

    stopGameLoops();
    clearVirusTimers();
    stopVirusAlarm();

    currentUserKey = null;
    state = null;

    virusActive = false;

    localStorage.removeItem(KEYS.currentUser);

    el.gameContainer.hidden = true;
    el.authScreen.hidden = false;

    closeAllPanels();

    el.virusOverlay.hidden = true;

    el.loginForm.reset();
    el.registerForm.reset();

    showAuthMode("login");

    el.authMessage.textContent =
        "Сессия завершена.";
}

el.logoutButton.addEventListener("click", logout);


// ============================================
// 27. ЗАРАБОТОК И ПОКУПКА
// ============================================

function earn(amount, addDigit = false) {
    if (!state || amount <= 0) return;

    state.balance = roundNumber(
        state.balance + amount
    );

    state.totalEarned = roundNumber(
        state.totalEarned + amount
    );

    state.weeklyEarned = roundNumber(
        state.weeklyEarned + amount
    );

    if (addDigit) {
        addTerminalDigit();
    }
}

function spend(amount) {
    if (!state || state.balance < amount) {
        return false;
    }

    state.balance = roundNumber(
        state.balance - amount
    );

    return true;
}


// ============================================
// 28. МНОЖИТЕЛИ И ЗЕЛЬЯ
// ============================================

function isDoubleActive() {
    return Boolean(
        state &&
        state.doubleEndsAt &&
        Date.now() < state.doubleEndsAt
    );
}

function isSpeedActive() {
    return Boolean(
        state &&
        state.speedEndsAt &&
        Date.now() < state.speedEndsAt
    );
}

function getBranchPowerMultiplier() {
    if (
        !state ||
        state.branchPath !== "power" ||
        state.branchLevel <= 0
    ) {
        return 1;
    }

    return POWER_BRANCH_MULTIPLIERS[
        state.branchLevel - 1
    ] || 1;
}

function getClickMultiplier() {
    const potionMultiplier =
        isDoubleActive() ? 2 : 1;

    return getBranchPowerMultiplier() * potionMultiplier;
}

function getManualClickCooldown() {
    if (isSpeedActive()) {
        return SPEED_CLICK_COOLDOWN;
    }

    if (
        state &&
        state.branchPath === "speed" &&
        state.branchLevel > 0
    ) {
        return SPEED_BRANCH_COOLDOWNS[
            state.branchLevel - 1
        ] || CLICK_COOLDOWN;
    }

    return CLICK_COOLDOWN;
}


// ============================================
// 29. DIGITAL SCREEN — ТЕКУЩИЙ ДОХОД
// ============================================

function getDigitalScreenReward() {
    if (!state) return DIGITAL_SCREEN_REWARDS[0];

    const level = Math.min(
        state.digitalScreenLevel || 0,
        DIGITAL_SCREEN_MAX_LEVEL
    );

    return DIGITAL_SCREEN_REWARDS[level];
}


// ============================================
// 30. ДЕРЕВО ПРОКАЧКИ — СОЗДАНИЕ
// ============================================

const SVG_NS = "http://www.w3.org/2000/svg";

const ROOT_POSITION = {
    x: 70,
    y: 335
};

function createBranchLine(x1, y1, x2, y2, className) {
    const line = document.createElementNS(SVG_NS, "line");

    line.setAttribute("x1", x1);
    line.setAttribute("y1", y1);
    line.setAttribute("x2", x2);
    line.setAttribute("y2", y2);

    line.classList.add("branch-link", className);

    el.branchMapSvg.appendChild(line);

    return line;
}

function createBranchNode(path, index, position) {
    const button = document.createElement("button");

    button.type = "button";
    button.className = `branch-node ${path}-node`;

    button.style.left = `${position.x}px`;
    button.style.top = `${position.y}px`;

    button.textContent = String(index + 1);

    button.addEventListener("click", () => {
        const purchased = buyBranchNode(path, index);

        if (purchased) {
            playPurchaseSound();
        } else {
            playErrorSound();
        }
    });

    el.branchMapNodes.appendChild(button);

    return button;
}

function createDecorationNode(decoration) {
    const position =
        BRANCH_POSITIONS[decoration.path][decoration.from];

    createBranchLine(
        position.x,
        position.y,
        decoration.x,
        decoration.y,
        "decoration-link"
    );

    const dot = document.createElement("div");

    dot.className =
        `branch-satellite ${decoration.path}-satellite`;

    dot.style.left = `${decoration.x}px`;
    dot.style.top = `${decoration.y}px`;

    el.branchMapNodes.appendChild(dot);
}

function buildBranchMap() {
    el.branchMapSvg.replaceChildren();
    el.branchMapNodes.replaceChildren();

    branchNodeElements.speed = [];
    branchNodeElements.power = [];

    branchLineElements.speed = [];
    branchLineElements.power = [];

    const root = document.createElement("div");

    root.className = "branch-root-node";
    root.style.left = `${ROOT_POSITION.x}px`;
    root.style.top = `${ROOT_POSITION.y}px`;
    root.textContent = "HC";

    el.branchMapNodes.appendChild(root);

    const speedLabel = document.createElement("div");

    speedLabel.className = "branch-path-label speed-label";
    speedLabel.textContent = "SPEED PATH";
    speedLabel.style.left = "125px";
    speedLabel.style.top = "35px";

    const powerLabel = document.createElement("div");

    powerLabel.className = "branch-path-label power-label";
    powerLabel.textContent = "POWER PATH";
    powerLabel.style.left = "125px";
    powerLabel.style.top = "645px";

    el.branchMapNodes.append(speedLabel, powerLabel);

    for (const path of ["speed", "power"]) {
        const positions = BRANCH_POSITIONS[path];

        branchLineElements[path].push(
            createBranchLine(
                ROOT_POSITION.x,
                ROOT_POSITION.y,
                positions[0].x,
                positions[0].y,
                `${path}-link`
            )
        );

        for (let i = 1; i < positions.length; i++) {
            branchLineElements[path].push(
                createBranchLine(
                    positions[i - 1].x,
                    positions[i - 1].y,
                    positions[i].x,
                    positions[i].y,
                    `${path}-link`
                )
            );
        }

        positions.forEach((position, index) => {
            branchNodeElements[path].push(
                createBranchNode(path, index, position)
            );
        });
    }

    BRANCH_DECORATIONS.forEach(createDecorationNode);

    updateBranchMap();
}


// ============================================
// 31. ОБНОВЛЕНИЕ ДЕРЕВА
// ============================================

function getBranchNodeTitle(path, index) {
    const isSpeed = path === "speed";

    const effect = isSpeed
        ? `Задержка: ${formatCooldown(SPEED_BRANCH_COOLDOWNS[index])}`
        : `Множитель клика: ×${formatNumber(POWER_BRANCH_MULTIPLIERS[index])}`;

    const cost = isSpeed
        ? SPEED_BRANCH_COSTS[index]
        : POWER_BRANCH_COSTS[index];

    const free = state.branchFreeUpgrades > 0;

    return (
        `Уровень ${index + 1}\n` +
        `${effect}\n` +
        `Цена: ${free ? "БЕСПЛАТНО" : formatNumber(cost)}`
    );
}

function updateBranchMap() {
    if (!state) return;

    for (const path of ["speed", "power"]) {
        const selected = state.branchPath === path;

        const pathLocked =
            state.branchPath !== null &&
            state.branchPath !== path;

        const level = selected ? state.branchLevel : 0;

        const nodes = branchNodeElements[path];

        nodes.forEach((button, index) => {
            const purchased = selected && index < level;

            const available =
                !pathLocked &&
                index === level &&
                level < BRANCH_LEVELS;

            button.classList.toggle("purchased", purchased);
            button.classList.toggle("available", available);
            button.classList.toggle("locked", !purchased && !available);
            button.classList.toggle("next-node", available);

            button.disabled = !available;

            if (purchased) {
                button.textContent = "✓";
                button.title = "Уровень открыт";

            } else {
                button.textContent = String(index + 1);

                button.title = available
                    ? getBranchNodeTitle(path, index)
                    : pathLocked
                        ? "Эта ветка закрыта до сброса"
                        : "Сначала открой предыдущий узел";
            }
        });

        branchLineElements[path].forEach((line, index) => {
            const active = selected && index < level;

            line.classList.toggle("active", active);
            line.classList.toggle("inactive", !active);
        });
    }
}


// ============================================
// 32. ПОКУПКА УЗЛА
// ============================================

function buyBranchNode(path, index) {
    if (
        !state ||
        (path !== "speed" && path !== "power")
    ) {
        return false;
    }

    if (
        state.branchPath !== null &&
        state.branchPath !== path
    ) {
        showMessage(
            "Сначала заверши выбранную ветку и сбрось её."
        );

        return false;
    }

    if (
        index !== state.branchLevel ||
        state.branchLevel >= BRANCH_LEVELS
    ) {
        return false;
    }

    const costs =
        path === "speed"
            ? SPEED_BRANCH_COSTS
            : POWER_BRANCH_COSTS;

    const cost = costs[index];
    const isFree = state.branchFreeUpgrades > 0;

    if (!isFree && state.balance < cost) {
        showMessage(
            `Не хватает ${formatNumber(cost - state.balance)} строк кода.`
        );

        return false;
    }

    if (state.branchPath === null) {
        state.branchPath = path;
    }

    if (isFree) {
        state.branchFreeUpgrades--;
    } else {
        spend(cost);
    }

    state.branchLevel++;

    render();
    saveGame();

    if (path === "speed") {
        showMessage(
            `Скорость улучшена! Задержка: ${formatCooldown(SPEED_BRANCH_COOLDOWNS[index])}`
        );

    } else {
        showMessage(
            `Сила клика увеличена до ×${formatNumber(POWER_BRANCH_MULTIPLIERS[index])}!`
        );
    }

    if (state.branchLevel === BRANCH_LEVELS) {
        showMessage(
            "Ветка полностью прокачана! Теперь доступен сброс за 100 000."
        );
    }

    return true;
}


// ============================================
// 33. СБРОС ДЕРЕВА
// ============================================

function resetBranches() {
    if (
        !state ||
        !state.branchPath ||
        state.branchLevel < BRANCH_LEVELS
    ) {
        return;
    }

    if (!spend(BRANCH_RESET_COST)) {
        showMessage(
            `Для сброса нужно ${formatNumber(BRANCH_RESET_COST)} строк кода.`
        );

        return;
    }

    state.branchPath = null;
    state.branchLevel = 0;

    state.branchFreeUpgrades = 3;
    state.branchResets++;

    render();
    saveGame();

    showMessage(
        "Дерево сброшено! Первые 3 узла нового пути бесплатны."
    );
}

el.branchResetButton.addEventListener(
    "click",
    resetBranches
);


// ============================================
// 34. ИНФОРМАЦИЯ О ДЕРЕВЕ
// ============================================

function renderBranches() {
    if (!state) return;

    updateBranchMap();

    const hasPath = state.branchPath !== null;

    const maxReached =
        hasPath &&
        state.branchLevel >= BRANCH_LEVELS;

    if (!hasPath) {
        if (state.branchFreeUpgrades > 0) {
            el.branchOverallStatus.textContent =
                `Выбери один путь. Бесплатных улучшений после сброса: ${state.branchFreeUpgrades}.`;

        } else {
            el.branchOverallStatus.textContent =
                "Выбери верхнюю ветку скорости или нижнюю ветку силы.";
        }

    } else if (maxReached) {
        el.branchOverallStatus.textContent =
            `Ветка ${state.branchPath === "speed" ? "СКОРОСТИ" : "СИЛЫ"} полностью прокачана! Можно сбросить дерево и выбрать другой путь.`;

    } else {
        const pathName =
            state.branchPath === "speed"
                ? "СКОРОСТИ"
                : "СИЛЫ";

        el.branchOverallStatus.textContent =
            `Выбран путь ${pathName}. Открыто узлов: ${state.branchLevel}/${BRANCH_LEVELS}.`;
    }

    el.branchResetButton.hidden = !maxReached;
    el.branchResetNote.hidden = !maxReached;

    el.branchResetButton.disabled =
        !maxReached ||
        state.balance < BRANCH_RESET_COST;

    if (maxReached) {
        el.branchResetButton.textContent =
            `СБРОСИТЬ ДЕРЕВО — ${formatNumber(BRANCH_RESET_COST)}`;

        el.branchResetNote.textContent =
            `Сброс стоит ${formatNumber(BRANCH_RESET_COST)} строк кода. Сбросится только дерево навыков. Баланс, магазин, зелья, Digital Screen, Auto Clicker и остальной прогресс сохранятся. После сброса первые 3 узла будут бесплатными.`;
    }
}


// ============================================
// 35. ТЕРМИНАЛ
// ============================================

function addTerminalDigit() {
    if (!state) return;

    if (
        state.terminalLines.length === 0 ||
        state.digitsInCurrentLine >= state.currentLineLimit ||
        state.currentLineLimit === 0
    ) {
        state.terminalLines.push("");

        state.digitsInCurrentLine = 0;
        state.currentLineLimit = randomInteger(10, 30);
    }

    const lastIndex =
        state.terminalLines.length - 1;

    state.terminalLines[lastIndex] +=
        String(randomInteger(1, 9));

    state.digitsInCurrentLine++;

    if (state.terminalLines.length > MAX_TERMINAL_LINES) {
        state.terminalLines.shift();
    }

    appendLatestTerminalLine();
}

function appendLatestTerminalLine() {
    if (!state) return;

    const text =
        state.terminalLines[state.terminalLines.length - 1];

    let line = el.terminalOutput.lastElementChild;

    if (!line || line.textContent.length >= text.length) {
        line = document.createElement("div");
        line.className = "terminal-line";

        el.terminalOutput.appendChild(line);
    }

    line.textContent = text;

    while (
        el.terminalOutput.children.length > MAX_TERMINAL_LINES
    ) {
        el.terminalOutput.firstElementChild.remove();
    }

    requestAnimationFrame(() => {
        el.terminalBackground.scrollTo({
            top: el.terminalBackground.scrollHeight,
            behavior: "smooth"
        });
    });
}

function renderTerminal() {
    el.terminalOutput.replaceChildren();

    for (const text of state.terminalLines) {
        const line = document.createElement("div");

        line.className = "terminal-line";
        line.textContent = text;

        el.terminalOutput.appendChild(line);
    }

    requestAnimationFrame(() => {
        el.terminalBackground.scrollTop =
            el.terminalBackground.scrollHeight;
    });
}


// ============================================
// 36. ВИЗУАЛ DIGITAL SCREEN
// ============================================

function createAutoScreenStream() {
    const first = document.createElement("span");
    const second = document.createElement("span");

    const digits = Array.from(
        { length: 60 },
        () => randomInteger(0, 9)
    ).join(" ");

    first.textContent = digits;
    second.textContent = digits;

    el.autoScreenTrack.replaceChildren(
        first,
        second
    );
}


// ============================================
// 37. ЭФФЕКТ КЛИКА
// ============================================

function spawnClickFeedback(amount) {
    const button = el.codeButton;

    const feedback = document.createElement("span");

    feedback.className = "click-feedback";
    feedback.textContent = `+${formatNumber(amount)}`;

    feedback.style.left =
        `${25 + Math.random() * 50}%`;

    feedback.style.top =
        `${20 + Math.random() * 45}%`;

    button.appendChild(feedback);

    setTimeout(() => {
        feedback.remove();
    }, 850);

    for (let i = 0; i < 4; i++) {
        const spark = document.createElement("span");

        spark.className = "click-spark";

        spark.style.left =
            `${35 + Math.random() * 30}%`;

        spark.style.top =
            `${35 + Math.random() * 30}%`;

        spark.style.setProperty(
            "--spark-x",
            `${randomInteger(-45, 45)}px`
        );

        spark.style.setProperty(
            "--spark-y",
            `${randomInteger(-45, 45)}px`
        );

        button.appendChild(spark);

        setTimeout(() => {
            spark.remove();
        }, 650);
    }
}


// ============================================
// 38. VIRUS EVENT
// ============================================

function clearVirusTimers() {
    if (virusTimer !== null) {
        clearTimeout(virusTimer);
        virusTimer = null;
    }
}

function updateVirusProgress() {
    el.virusProgress.textContent =
        `Удаление вируса: ${virusHits}/${virusHitsRequired}`;
}

function startVirusEvent() {
    if (virusActive || !state) return;

    virusActive = true;

    state.autoClickerActive = false;
    clickerAccumulator = 0;

    virusHits = 0;
    virusHitsRequired = randomInteger(3, 7);

    el.virusOverlay.hidden = false;
    el.virusTarget.hidden = true;

    startVirusAlarm();
    updateVirusProgress();
    render();

    saveGame();

    showMessage("VIRUS DETECTED — удали вирус!");

    spawnVirusButton();
}

function spawnVirusButton() {
    if (!virusActive) return;

    const button = el.virusTarget;

    const buttonWidth = 145;
    const buttonHeight = 48;

    const maxX = Math.max(
        10,
        window.innerWidth - buttonWidth - 10
    );

    const maxY = Math.max(
        100,
        window.innerHeight - buttonHeight - 10
    );

    const x = randomInteger(10, maxX);
    const y = randomInteger(90, maxY);

    button.style.left = `${x}px`;
    button.style.top = `${y}px`;

    button.hidden = false;

    playVirusTargetSound();

    virusNextSpawnAt =
        Date.now() + VIRUS_BUTTON_INTERVAL;

    clearVirusTimers();

    virusTimer = setTimeout(() => {
        failVirusEvent();
    }, VIRUS_BUTTON_INTERVAL);
}

function handleVirusTargetClick() {
    if (!virusActive) return;

    clearVirusTimers();

    el.virusTarget.hidden = true;

    playPurchaseSound();

    virusHits++;

    updateVirusProgress();

    if (virusHits >= virusHitsRequired) {
        completeVirusEvent();
        return;
    }

    const delay = Math.max(
        0,
        virusNextSpawnAt - Date.now()
    );

    virusTimer = setTimeout(() => {
        spawnVirusButton();
    }, delay);
}

function completeVirusEvent() {
    clearVirusTimers();
    stopVirusAlarm();

    virusActive = false;

    el.virusTarget.hidden = true;
    el.virusOverlay.hidden = true;

    state.autoClickerActive = false;

    render();
    saveGame();

    showMessage("VIRUS REMOVED — SYSTEM RESTORED!");
}

function failVirusEvent() {
    clearVirusTimers();
    stopVirusAlarm();

    if (!virusActive || !state) return;

    const loss = roundNumber(
        state.balance * VIRUS_PENALTY
    );

    state.balance = roundNumber(
        Math.max(0, state.balance - loss)
    );

    virusActive = false;

    el.virusTarget.hidden = true;
    el.virusOverlay.hidden = true;

    state.autoClickerActive = false;

    render();
    saveGame();

    playErrorSound();

    showMessage(
        `SYSTEM FAILURE — потеряно ${formatNumber(loss)} строк кода.`
    );
}

el.virusTarget.addEventListener(
    "click",
    handleVirusTargetClick
);

function checkVirusChance() {
    if (
        virusActive ||
        !state ||
        Math.random() >= VIRUS_CHANCE
    ) {
        return false;
    }

    startVirusEvent();
    return true;
}


// ============================================
// 39. РУЧНОЙ КЛИК И АВТОКЛИК
// ============================================

function performGameClick(source = "manual") {
    if (!state || virusActive) return false;

    const earned = roundNumber(
        state.clickPower * getClickMultiplier()
    );

    earn(earned, true);

    playTypingSound(source);

    if (source === "manual") {
        el.counter.classList.remove("counter-pop");
        void el.counter.offsetWidth;
        el.counter.classList.add("counter-pop");

        el.codeButton.classList.remove("is-pressed");
        void el.codeButton.offsetWidth;
        el.codeButton.classList.add("is-pressed");

        spawnClickFeedback(earned);

        setTimeout(() => {
            el.codeButton.classList.remove("is-pressed");
        }, 130);
    }

    checkVirusChance();

    return true;
}

el.codeButton.addEventListener("click", () => {
    if (!state || virusActive) return;

    const now = performance.now();
    const cooldown = getManualClickCooldown();

    if (now - lastManualClick < cooldown) return;

    lastManualClick = now;

    performGameClick();

    render();
    saveGame();
});


// ============================================
// 40. ИГРОВОЙ ЦИКЛ
// ============================================

let lastLoopTime = Date.now();

function startGameLoops() {
    stopGameLoops();

    lastLoopTime = Date.now();

    gameLoopTimer = setInterval(() => {
        if (!state || !currentUserKey) {
            lastLoopTime = Date.now();
            return;
        }

        if (document.hidden) {
            lastLoopTime = Date.now();

            generatorAccumulator = 0;
            clickerAccumulator = 0;

            return;
        }

        const now = Date.now();

        const elapsed = Math.min(
            now - lastLoopTime,
            250
        );

        lastLoopTime = now;

        // DIGITAL SCREEN
        if (state.autoGeneratorActive) {
            generatorAccumulator += elapsed;

            while (
                generatorAccumulator >= AUTO_GENERATOR_INTERVAL
            ) {
                generatorAccumulator -= AUTO_GENERATOR_INTERVAL;
                earn(getDigitalScreenReward());
            }

        } else {
            generatorAccumulator = 0;
        }

        // AUTO CLICKER
        if (
            state.autoClickerActive &&
            !virusActive
        ) {
            clickerAccumulator += elapsed;

            let ticks = 0;

            while (
                clickerAccumulator >= AUTO_CLICKER_INTERVAL &&
                ticks < 5
            ) {
                clickerAccumulator -= AUTO_CLICKER_INTERVAL;
                ticks++;

                performGameClick("auto");

                if (virusActive) break;
            }

        } else {
            clickerAccumulator = 0;
        }

    }, 50);

    renderTimer = setInterval(() => {
        if (!state || !currentUserKey) return;

        render();
        saveGame();

    }, 1000);
}

function stopGameLoops() {
    if (gameLoopTimer !== null) {
        clearInterval(gameLoopTimer);
        gameLoopTimer = null;
    }

    if (renderTimer !== null) {
        clearInterval(renderTimer);
        renderTimer = null;
    }
}


// ============================================
// 41. ПОКУПКА УЛУЧШЕНИЙ КЛИКА
// ============================================

el.buyUpgrade.addEventListener("click", () => {
    if (!state) return;

    const upgrade =
        UPGRADES[state.nextUpgradeIndex];

    if (!upgrade || !spend(upgrade.cost)) return;

    state.clickPower = upgrade.power;
    state.nextUpgradeIndex++;

    render();
    saveGame();

    showMessage(
        `Сила клика увеличена до ${formatNumber(state.clickPower)}!`
    );
});


// ============================================
// 42. DIGITAL SCREEN — ПОКУПКА
// ============================================

el.buyGenerator.addEventListener("click", () => {
    if (
        !state ||
        state.autoGeneratorPurchased ||
        !spend(AUTO_GENERATOR_COST)
    ) {
        return;
    }

    state.autoGeneratorPurchased = true;
    state.autoGeneratorActive = true;
    state.digitalScreenLevel = 0;

    generatorAccumulator = 0;

    render();
    saveGame();

    showMessage(
        "DIGITAL SCREEN установлен! Теперь он приносит строки кода."
    );
});


// ============================================
// 43. DIGITAL SCREEN — ПРОКАЧКА
// ============================================

el.upgradeGenerator.addEventListener("click", () => {
    if (!state || !state.autoGeneratorPurchased) return;

    const level = state.digitalScreenLevel || 0;

    if (level >= DIGITAL_SCREEN_MAX_LEVEL) return;

    const cost = DIGITAL_SCREEN_UPGRADE_COSTS[level];

    if (!spend(cost)) return;

    state.digitalScreenLevel = level + 1;

    generatorAccumulator = 0;

    render();
    saveGame();

    showMessage(
        `DIGITAL SCREEN улучшен до уровня ${state.digitalScreenLevel}!`
    );
});


// ============================================
// 44. DIGITAL SCREEN — ВКЛЮЧЕНИЕ
// ============================================

el.toggleGenerator.addEventListener("click", () => {
    if (
        !state ||
        !state.autoGeneratorPurchased ||
        virusActive
    ) {
        return;
    }

    state.autoGeneratorActive =
        !state.autoGeneratorActive;

    generatorAccumulator = 0;

    render();
    saveGame();
});


// ============================================
// 45. AUTO CLICKER — ПОКУПКА
// ============================================

el.buyClicker.addEventListener("click", () => {
    if (
        !state ||
        state.autoClickerPurchased ||
        !spend(AUTO_CLICKER_COST)
    ) {
        return;
    }

    state.autoClickerPurchased = true;
    state.autoClickerActive = true;

    clickerAccumulator = 0;

    render();
    saveGame();

    showMessage(
        "Auto Clicker установлен! Он работает со скоростью 5 кликов/сек."
    );
});


// ============================================
// 46. AUTO CLICKER — ВКЛЮЧЕНИЕ
// ============================================

el.toggleClicker.addEventListener("click", () => {
    if (
        !state ||
        !state.autoClickerPurchased ||
        virusActive
    ) {
        return;
    }

    state.autoClickerActive =
        !state.autoClickerActive;

    clickerAccumulator = 0;

    render();
    saveGame();
});


// ============================================
// 47. DOUBLE CODE — ПОКУПКА
// ============================================

el.buyDouble.addEventListener("click", () => {
    if (!state) return;

    const cost = getDoubleCodeCost();

    if (!spend(cost)) return;

    state.doublePotions++;

    render();
    saveGame();

    showMessage(
        `Double Code куплено за ${formatNumber(cost)}.`
    );
});


// ============================================
// 48. DOUBLE CODE — ИСПОЛЬЗОВАНИЕ
// ============================================

el.useDouble.addEventListener("click", () => {
    if (
        !state ||
        state.doublePotions <= 0 ||
        isDoubleActive()
    ) {
        return;
    }

    state.doublePotions--;

    state.doubleEndsAt =
        Date.now() + DOUBLE_CODE_DURATION;

    render();
    saveGame();

    showMessage(
        "Double Code активировано на 3 минуты!"
    );
});


// ============================================
// 49. SPEED POTION — ПОКУПКА
// ============================================

el.buySpeed.addEventListener("click", () => {
    if (!state) return;

    const cost = getSpeedPotionCost();

    if (!spend(cost)) return;

    state.speedPotions++;

    render();
    saveGame();

    showMessage(
        `Speed Potion куплено за ${formatNumber(cost)}.`
    );
});


// ============================================
// 50. SPEED POTION — ИСПОЛЬЗОВАНИЕ
// ============================================

el.useSpeed.addEventListener("click", () => {
    if (
        !state ||
        state.speedPotions <= 0 ||
        isSpeedActive()
    ) {
        return;
    }

    state.speedPotions--;

    state.speedEndsAt =
        Date.now() + SPEED_POTION_DURATION;

    render();
    saveGame();

    showMessage(
        "Speed Potion активировано на 3 минуты!"
    );
});


// ============================================
// 51. ОБНОВЛЕНИЕ DIGITAL SCREEN
// ============================================

function renderDigitalScreen() {
    const purchased = state.autoGeneratorPurchased;

    const level = Math.min(
        state.digitalScreenLevel || 0,
        DIGITAL_SCREEN_MAX_LEVEL
    );

    const reward = DIGITAL_SCREEN_REWARDS[level];
    const nextReward = DIGITAL_SCREEN_REWARDS[level + 1];
    const nextCost = DIGITAL_SCREEN_UPGRADE_COSTS[level];

    el.digitalScreenLevel.textContent =
        `УРОВЕНЬ ${level}/${DIGITAL_SCREEN_MAX_LEVEL}`;

    el.digitalScreenIncome.textContent =
        `+${formatNumber(reward)} строк / 2 секунды`;

    el.autoScreenIncome.textContent =
        `Автоматический доход: +${formatNumber(reward)} строк / 2 сек.`;

    el.buyGenerator.hidden = purchased;

    el.buyGenerator.disabled =
        purchased ||
        state.balance < AUTO_GENERATOR_COST;

    el.buyGenerator.textContent =
        `Купить систему — ${formatNumber(AUTO_GENERATOR_COST)}`;

    el.upgradeGenerator.hidden = !purchased;
    el.toggleGenerator.hidden = !purchased;

    if (level < DIGITAL_SCREEN_MAX_LEVEL) {
        el.digitalScreenNextRow.hidden = false;
        el.digitalScreenCostRow.hidden = false;

        el.digitalScreenNext.textContent =
            `+${formatNumber(nextReward)} строк / 2 секунды`;

        el.digitalScreenUpgradeCost.textContent =
            formatNumber(nextCost);

        el.upgradeGenerator.textContent =
            `УЛУЧШИТЬ ДО УРОВНЯ ${level + 1} — ${formatNumber(nextCost)}`;

        el.upgradeGenerator.disabled =
            !purchased ||
            state.balance < nextCost;

    } else {
        el.digitalScreenNextRow.hidden = true;
        el.digitalScreenCostRow.hidden = true;

        el.upgradeGenerator.textContent =
            "МАКСИМАЛЬНЫЙ УРОВЕНЬ";

        el.upgradeGenerator.disabled = true;
    }

    el.toggleGenerator.textContent =
        state.autoGeneratorActive
            ? "Выключить систему"
            : "Включить систему";

    el.toggleGenerator.disabled = virusActive;

    if (!purchased) {
        el.generatorMessage.textContent =
            `Стоимость системы: ${formatNumber(AUTO_GENERATOR_COST)} строк кода. Она приносит +3 строки каждые 2 секунды.`;

    } else if (level >= DIGITAL_SCREEN_MAX_LEVEL) {
        el.generatorMessage.textContent =
            state.autoGeneratorActive
                ? "Максимальный уровень: +500 строк каждые 2 секунды."
                : "Максимальный уровень достигнут. Система выключена.";

    } else {
        el.generatorMessage.textContent =
            state.autoGeneratorActive
                ? `Система включена. Уровень ${level}/10.`
                : "Система выключена. Её можно улучшать даже в выключенном состоянии.";
    }

    el.autoScreen.hidden =
        !state.autoGeneratorActive;
}


// ============================================
// 52. ОБНОВЛЕНИЕ ЗЕЛИЙ
// ============================================

function updatePotionUI() {
    const now = Date.now();

    if (
        state.doubleEndsAt &&
        state.doubleEndsAt <= now
    ) {
        state.doubleEndsAt = null;
    }

    if (
        state.speedEndsAt &&
        state.speedEndsAt <= now
    ) {
        state.speedEndsAt = null;
    }

    const doubleActive = isDoubleActive();
    const speedActive = isSpeedActive();

    const doubleCost = getDoubleCodeCost();
    const speedCost = getSpeedPotionCost();

    el.doubleInventory.textContent =
        state.doublePotions;

    el.doubleMessage.textContent =
        doubleActive
            ? "Доход за клики удвоен!"
            : "Зелье не активно.";

    el.doubleTimer.textContent =
        doubleActive
            ? `Осталось: ${formatTime(state.doubleEndsAt - now)}`
            : "Не активно";

    el.doublePrice.textContent =
        formatNumber(doubleCost);

    el.buyDouble.textContent =
        `Купить Double Code — ${formatNumber(doubleCost)}`;

    el.useDouble.disabled =
        state.doublePotions <= 0 ||
        doubleActive;

    el.useDouble.textContent =
        doubleActive
            ? "Уже активно"
            : "Использовать Double Code";

    el.buyDouble.disabled =
        state.balance < doubleCost;

    el.speedInventory.textContent =
        state.speedPotions;

    el.speedMessage.textContent =
        speedActive
            ? "Скорость ручных кликов увеличена!"
            : "Зелье не активно.";

    el.speedTimer.textContent =
        speedActive
            ? `Осталось: ${formatTime(state.speedEndsAt - now)}`
            : "Не активно";

    el.speedPrice.textContent =
        formatNumber(speedCost);

    el.buySpeed.textContent =
        `Купить Speed Potion — ${formatNumber(speedCost)}`;

    el.useSpeed.disabled =
        state.speedPotions <= 0 ||
        speedActive;

    el.useSpeed.textContent =
        speedActive
            ? "Уже активно"
            : "Использовать Speed Potion";

    el.buySpeed.disabled =
        state.balance < speedCost;
}


// ============================================
// 53. ОБНОВЛЕНИЕ ИНТЕРФЕЙСА
// ============================================

function render() {
    if (!state) return;

    el.codeCounter.textContent =
        formatNumber(state.balance);

    el.totalEarned.textContent =
        formatNumber(state.totalEarned);

    el.codeButton.disabled = virusActive;

    // Улучшения клика.
    const upgrade =
        UPGRADES[state.nextUpgradeIndex];

    if (upgrade) {
        el.upgradePreview.textContent =
            `${formatNumber(state.clickPower)} → ${formatNumber(upgrade.power)}`;

        el.upgradeCost.textContent =
            formatNumber(upgrade.cost);

        el.buyUpgrade.disabled =
            state.balance < upgrade.cost;

        el.buyUpgrade.textContent =
            `УЛУЧШИТЬ — ${formatNumber(upgrade.cost)}`;

        el.shopMessage.textContent =
            state.balance >= upgrade.cost
                ? "Достаточно строк для покупки."
                : `Не хватает ${formatNumber(upgrade.cost - state.balance)} строк кода.`;

    } else {
        el.upgradePreview.textContent =
            "Все улучшения куплены";

        el.upgradeCost.textContent = "—";
        el.buyUpgrade.disabled = true;

        el.shopMessage.textContent =
            "Все доступные улучшения клика куплены.";
    }

    // Digital Screen.
    renderDigitalScreen();

    // Auto Clicker.
    el.buyClicker.disabled =
        state.autoClickerPurchased ||
        state.balance < AUTO_CLICKER_COST;

    el.buyClicker.textContent =
        state.autoClickerPurchased
            ? "Установлено"
            : `Купить Auto Clicker — ${formatNumber(AUTO_CLICKER_COST)}`;

    el.toggleClicker.hidden =
        !state.autoClickerPurchased;

    el.toggleClicker.textContent =
        state.autoClickerActive
            ? "Выключить Auto Clicker"
            : "Включить Auto Clicker";

    el.toggleClicker.disabled = virusActive;

    el.clickerMessage.textContent =
        state.autoClickerPurchased
            ? (
                state.autoClickerActive
                    ? "Работает: 5 кликов в секунду."
                    : "Auto Clicker выключен."
            )
            : "Автоматически нажимает CODE 5 раз в секунду.";

    // Зелья.
    updatePotionUI();

    // Дерево.
    renderBranches();
}


// ============================================
// 54. НЕДЕЛЬНЫЙ РЕЙТИНГ
// ============================================

function getWeekKey(date = new Date()) {
    const monday = new Date(Date.UTC(
        date.getUTCFullYear(),
        date.getUTCMonth(),
        date.getUTCDate()
    ));

    const day = (monday.getUTCDay() + 6) % 7;

    monday.setUTCDate(
        monday.getUTCDate() - day
    );

    return monday.toISOString().slice(0, 10);
}

function getLeaderboardEntries() {
    const entries = Object.keys(accounts).map(key => {
        const saved = readJson(
            accountSaveKey(key),
            defaultState()
        );

        return {
            key,
            username: accounts[key].displayName,
            weeklyEarned: Number(saved.weeklyEarned) || 0,
            totalEarned: Number(saved.totalEarned) || 0
        };
    });

    entries.sort((a, b) =>
        b.weeklyEarned - a.weeklyEarned ||
        b.totalEarned - a.totalEarned ||
        a.username.localeCompare(b.username)
    );

    return entries;
}


// ============================================
// 55. НЕДЕЛЬНЫЕ НАГРАДЫ
// ============================================

function checkWeekRollover() {
    const currentWeek = getWeekKey();

    const previousWeek = localStorage.getItem(KEYS.week);

    if (!previousWeek) {
        localStorage.setItem(KEYS.week, currentWeek);
        return false;
    }

    if (previousWeek === currentWeek) {
        return false;
    }

    saveGame();

    const ranking = getLeaderboardEntries();
    const winners = [];

    ranking.slice(0, 3).forEach((player, index) => {
        if (player.weeklyEarned <= 0) return;

        const saved = readJson(
            accountSaveKey(player.key),
            defaultState()
        );

        const reward = index === 0
            ? {
                balance: 25000,
                speed: 3,
                double: 1
            }
            : {
                balance: 10000,
                speed: 1,
                double: 1
            };

        saved.balance =
            roundNumber(saved.balance + reward.balance);

        saved.speedPotions += reward.speed;
        saved.doublePotions += reward.double;

        saved.weeklyEarned = 0;

        localStorage.setItem(
            accountSaveKey(player.key),
            JSON.stringify(saved)
        );

        winners.push({
            username: player.username,
            place: index + 1,
            week: previousWeek,
            score: player.weeklyEarned
        });
    });

    for (const key of Object.keys(accounts)) {
        const saved = readJson(
            accountSaveKey(key),
            defaultState()
        );

        saved.weeklyEarned = 0;

        localStorage.setItem(
            accountSaveKey(key),
            JSON.stringify(saved)
        );
    }

    const history = readJson(KEYS.winners, []);

    localStorage.setItem(
        KEYS.winners,
        JSON.stringify(
            [...winners, ...history].slice(0, 30)
        )
    );

    localStorage.setItem(KEYS.week, currentWeek);

    if (currentUserKey) {
        state = loadGame(currentUserKey);
    }

    return true;
}


// ============================================
// 56. TOP 100
// ============================================

function renderLeaderboard() {
    saveGame();
    checkWeekRollover();

    const allEntries = getLeaderboardEntries();
    const entries = allEntries.slice(0, 100);

    el.leaderboardList.replaceChildren();
    el.previousWinners.replaceChildren();

    const myPosition = allEntries.findIndex(
        entry => entry.key === currentUserKey
    );

    if (currentUserKey === GUEST_USER_KEY) {
        el.leaderboardRank.textContent =
            "Гостевой прогресс не участвует в рейтинге аккаунтов.";

    } else if (myPosition >= 0) {
        el.leaderboardRank.textContent =
            `Твоё место: #${myPosition + 1}. Заработано за неделю: ${formatNumber(allEntries[myPosition].weeklyEarned)}`;

    } else {
        el.leaderboardRank.textContent =
            "Твой аккаунт пока не попал в рейтинг.";
    }

    el.leaderboardWeekInfo.textContent =
        `Неделя началась: ${getWeekKey()}. Рейтинг обновляется по UTC.`;

    if (entries.length === 0) {
        const empty = document.createElement("li");

        empty.textContent =
            "Пока нет зарегистрированных игроков.";

        el.leaderboardList.appendChild(empty);
    }

    entries.forEach((entry, index) => {
        const item = document.createElement("li");

        if (entry.key === currentUserKey) {
            item.classList.add("current-player");
        }

        const row = document.createElement("div");
        row.className = "leaderboard-row";

        const name = document.createElement("span");
        name.textContent =
            `${index + 1}. ${entry.username}`;

        const score = document.createElement("strong");
        score.className = "leaderboard-score";
        score.textContent =
            formatNumber(entry.weeklyEarned);

        row.append(name, score);
        item.appendChild(row);

        el.leaderboardList.appendChild(item);
    });

    const history = readJson(KEYS.winners, []);

    if (history.length === 0) {
        const empty = document.createElement("p");

        empty.textContent = "Победителей пока нет.";
        el.previousWinners.appendChild(empty);

    } else {
        history.slice(0, 10).forEach(winner => {
            const item = document.createElement("p");

            item.textContent =
                `#${winner.place} ${winner.username} — ${winner.week}`;

            el.previousWinners.appendChild(item);
        });
    }

    saveGame();
}


// ============================================
// 57. ОКНА И ПАНЕЛИ
// ============================================

function closeAllPanels() {
    el.shopPanel.hidden = true;
    el.leaderboardPanel.hidden = true;
    el.settingsPanel.hidden = true;
    el.branchesPanel.hidden = true;

    el.openShop.setAttribute("aria-expanded", "false");
    el.openSettings.setAttribute("aria-expanded", "false");
    el.openBranches.setAttribute("aria-expanded", "false");
}

el.openShop.addEventListener("click", () => {
    closeAllPanels();

    el.shopPanel.hidden = false;
    el.openShop.setAttribute("aria-expanded", "true");
});

el.closeShop.addEventListener("click", () => {
    el.shopPanel.hidden = true;
    el.openShop.setAttribute("aria-expanded", "false");
});

el.openSettings.addEventListener("click", () => {
    closeAllPanels();

    el.settingsPanel.hidden = false;
    el.openSettings.setAttribute("aria-expanded", "true");
});

el.closeSettings.addEventListener("click", () => {
    el.settingsPanel.hidden = true;
    el.openSettings.setAttribute("aria-expanded", "false");
});

el.openBranches.addEventListener("click", () => {
    closeAllPanels();

    renderBranches();

    el.branchesPanel.hidden = false;
    el.openBranches.setAttribute("aria-expanded", "true");
});

el.closeBranches.addEventListener("click", () => {
    el.branchesPanel.hidden = true;
    el.openBranches.setAttribute("aria-expanded", "false");
});

el.openLeaderboard.addEventListener("click", () => {
    closeAllPanels();

    renderLeaderboard();

    el.leaderboardPanel.hidden = false;
});

el.closeLeaderboard.addEventListener("click", () => {
    el.leaderboardPanel.hidden = true;
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeAllPanels();
        el.leaderboardPanel.hidden = true;
    }
});


// ============================================
// 58. ПАУЗА И ТАЙМЕРЫ
// ============================================

function updateTimers() {
    if (!state) return;

    const now = Date.now();

    if (
        state.doubleEndsAt &&
        state.doubleEndsAt <= now
    ) {
        state.doubleEndsAt = null;
    }

    if (
        state.speedEndsAt &&
        state.speedEndsAt <= now
    ) {
        state.speedEndsAt = null;
    }

    updatePotionUI();
}

document.addEventListener("visibilitychange", () => {
    generatorAccumulator = 0;
    clickerAccumulator = 0;

    if (document.hidden) {
        saveGame();
        stopBackgroundMusic();

    } else if (
        audioContext &&
        audioSettings.musicEnabled &&
        audioSettings.music > 0
    ) {
        audioContext.resume()
            .then(startBackgroundMusic)
            .catch(() => {});
    }
});

window.addEventListener("pagehide", saveGame);


// ============================================
// 59. ИНИЦИАЛИЗАЦИЯ АККАУНТОВ
// ============================================

function initializeAccounts() {
    accounts = readJson(KEYS.accounts, {});

    if (
        !accounts ||
        typeof accounts !== "object" ||
        Array.isArray(accounts)
    ) {
        accounts = {};
    }

    checkWeekRollover();
}

function restoreLogin() {
    const remembered = localStorage.getItem(
        KEYS.currentUser
    );

    if (remembered === GUEST_USER_KEY) {
        startSession(GUEST_USER_KEY);

    } else if (
        remembered &&
        accounts[remembered]
    ) {
        startSession(remembered);

    } else {
        localStorage.removeItem(KEYS.currentUser);

        el.authScreen.hidden = false;
        el.gameContainer.hidden = true;

        showAuthMode("login");
    }
}


// ============================================
// 60. ПЕРИОДИЧЕСКОЕ СОХРАНЕНИЕ
// ============================================

setInterval(() => {
    if (!currentUserKey || !state) return;

    updateTimers();
    saveGame();

}, 1000);


// ============================================
// 61. ПРОВЕРКА НОВОЙ НЕДЕЛИ
// ============================================

setInterval(() => {
    const changed = checkWeekRollover();

    if (changed && state) {
        render();
        saveGame();

        showMessage("Началась новая неделя рейтинга!");
    }

}, 60000);


// ============================================
// 62. ЗВУКИ КНОПОК
// ============================================

document.addEventListener("click", event => {
    const button = event.target.closest("button");

    if (!button) return;

    const id = button.id;

    if (
        [
            "code-button",
            "virus-target",
            "test-typing-sound",
            "test-ui-sound"
        ].includes(id)
    ) {
        return;
    }

    if (button.classList.contains("branch-node")) {
        return;
    }

    playButtonSound(id);
});


// ============================================
// 63. ЗАПУСК
// ============================================

loadAudioSettings();

buildBranchMap();

accounts = readJson(KEYS.accounts, {});

if (
    !accounts ||
    typeof accounts !== "object" ||
    Array.isArray(accounts)
) {
    accounts = {};
}

initializeAccounts();
restoreLogin();
