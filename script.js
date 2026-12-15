// ============================================
// HACKER CLICKER — VERSION 1.0.1 BETA
// FULL ECONOMY REBALANCE: CLICK + RAM + STORAGE + DIGITAL SCREEN + HARDWARE + SKILL TREE
// COMPUTER + CPU + VIRUS + GPU + TEMPERATURE + COOLING
// AUTO CLICKER REMOVED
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

const CLICK_COOLDOWN = 50;
const SPEED_CLICK_COOLDOWN = 25;

const AUTO_GENERATOR_COST = 200;
const AUTO_GENERATOR_INTERVAL = 2000;

const DIGITAL_SCREEN_REWARDS = [
    3, 5, 9, 16, 28, 48, 80, 130, 210, 330, 500,
    800, 1300, 2100, 3400, 5500, 9000, 15000, 24000,
    38000, 60000, 95000, 150000, 240000, 380000,
    600000, 950000, 1500000, 2400000
];

const DIGITAL_SCREEN_UPGRADE_COSTS = [
    350, 800, 1800, 4000, 9000, 20000, 45000, 100000,
    220000, 480000, 1000000, 2200000, 4800000, 10000000,
    22000000, 48000000, 100000000, 220000000, 480000000,
    1000000000, 1800000000, 2800000000, 4000000000,
    5200000000, 6400000000, 7200000000, 8000000000,
    9000000000
];

const DIGITAL_SCREEN_MAX_LEVEL =
    DIGITAL_SCREEN_REWARDS.length - 1;

const DOUBLE_CODE_BASE_COST = 650;
const DOUBLE_CODE_DURATION = 3 * 60 * 1000;

const SPEED_POTION_BASE_COST = 500;
const SPEED_POTION_DURATION = 3 * 60 * 1000;

const MAX_TERMINAL_LINES = 300;


// ============================================
// 1.1. CPU
// ============================================

const CPU_LOAD_PER_CLICK = 0.65;
const CPU_LOAD_PER_GENERATOR_TICK = 2.5;

const CPU_LOAD_DECAY_PER_SECOND = 5;

const CPU_VIRUS_THRESHOLD = 85;
const CPU_AFTER_VIRUS = 25;

const VIRUS_HITS_REQUIRED = 3;
const VIRUS_REPAIR_TIME = 20000;
const VIRUS_PENALTY = 0.05;

// Hardware installation costs.
const MOTHERBOARD_COST = 1200;
const CPU_COST = 1800;

// GPU and cooling hardware.
const GPU_COST = 3200;
const COOLING_COST = 2600;
const GPU_INCOME_MULTIPLIER = 1.20;

// Temperature is independent from CPU LOAD.
const STARTING_TEMPERATURE = 35;
const MIN_TEMPERATURE = 25;
const MAX_TEMPERATURE = 100;
const HEAT_PER_CLICK = 0.22;
const HEAT_PER_GENERATOR_TICK = 2.8;
const HEAT_COOLING_PER_SECOND = 0.65;
const HEAT_COOLING_WITH_FAN = 2.2;
const FAN_HEAT_GAIN_MULTIPLIER = 0.75;

const TEMPERATURE_WARM = 70;
const TEMPERATURE_HOT = 85;
const TEMPERATURE_CRITICAL = 95;
const WARM_INCOME_MULTIPLIER = 0.90;
const HOT_INCOME_MULTIPLIER = 0.70;
const CRITICAL_INCOME_MULTIPLIER = 0.50;

// Active cooling: immediately removes 20°C, then boosts cooling for 5 sec.
const ACTIVE_COOLING_REDUCTION = 20;
const ACTIVE_COOLING_DURATION = 5000;
const ACTIVE_COOLING_COOLDOWN = 15000;
const ACTIVE_COOLING_MULTIPLIER = 2.5;

// Hardware progression. Level 1 preserves the original 1.0.2 hardware.
const MOTHERBOARD_LEVELS = [
    { level: 1, name: "BASIC ATX", cost: MOTHERBOARD_COST, incomeMultiplier: 1.00, cpuLoadMultiplier: 1.00 },
    { level: 2, name: "GAMING ATX", cost: 15000, incomeMultiplier: 1.04, cpuLoadMultiplier: 0.97 },
    { level: 3, name: "PRO GAMING BOARD", cost: 90000, incomeMultiplier: 1.08, cpuLoadMultiplier: 0.94 },
    { level: 4, name: "WORKSTATION BOARD", cost: 550000, incomeMultiplier: 1.13, cpuLoadMultiplier: 0.91 },
    { level: 5, name: "SERVER BOARD", cost: 3200000, incomeMultiplier: 1.19, cpuLoadMultiplier: 0.88 },
    { level: 6, name: "QUANTUM BOARD", cost: 18000000, incomeMultiplier: 1.27, cpuLoadMultiplier: 0.85 },
    { level: 7, name: "NEURAL BOARD", cost: 100000000, incomeMultiplier: 1.36, cpuLoadMultiplier: 0.82 },
    { level: 8, name: "AI MAINFRAME", cost: 550000000, incomeMultiplier: 1.48, cpuLoadMultiplier: 0.79 },
    { level: 9, name: "QUANTUM MAINFRAME", cost: 3000000000, incomeMultiplier: 1.62, cpuLoadMultiplier: 0.76 },
    { level: 10, name: "SINGULARITY BOARD", cost: 18000000000, incomeMultiplier: 1.80, cpuLoadMultiplier: 0.73 }
];

const CPU_LEVELS = [
    { level: 1, name: "BASIC CPU", cost: CPU_COST, motherboardRequirement: 1, incomeMultiplier: 1.00, loadMultiplier: 1.00, heatMultiplier: 1.00 },
    { level: 2, name: "DUAL CORE CPU", cost: 18000, motherboardRequirement: 1, incomeMultiplier: 1.06, loadMultiplier: 0.94, heatMultiplier: 0.97 },
    { level: 3, name: "QUAD CORE CPU", cost: 105000, motherboardRequirement: 2, incomeMultiplier: 1.13, loadMultiplier: 0.88, heatMultiplier: 0.94 },
    { level: 4, name: "HEXA CORE CPU", cost: 600000, motherboardRequirement: 3, incomeMultiplier: 1.22, loadMultiplier: 0.82, heatMultiplier: 0.91 },
    { level: 5, name: "OCTA CORE CPU", cost: 3500000, motherboardRequirement: 4, incomeMultiplier: 1.33, loadMultiplier: 0.76, heatMultiplier: 0.88 },
    { level: 6, name: "RYZEN PRO CPU", cost: 20000000, motherboardRequirement: 5, incomeMultiplier: 1.47, loadMultiplier: 0.70, heatMultiplier: 0.85 },
    { level: 7, name: "QUANTUM CPU", cost: 115000000, motherboardRequirement: 6, incomeMultiplier: 1.63, loadMultiplier: 0.64, heatMultiplier: 0.82 },
    { level: 8, name: "NEURAL CPU", cost: 650000000, motherboardRequirement: 7, incomeMultiplier: 1.82, loadMultiplier: 0.58, heatMultiplier: 0.79 },
    { level: 9, name: "AI CORE CPU", cost: 3700000000, motherboardRequirement: 8, incomeMultiplier: 2.03, loadMultiplier: 0.52, heatMultiplier: 0.76 },
    { level: 10, name: "SINGULARITY CPU", cost: 21000000000, motherboardRequirement: 10, incomeMultiplier: 2.27, loadMultiplier: 0.46, heatMultiplier: 0.73 }
];

const GPU_LEVELS = [
    { level: 1, name: "BASIC GPU", cost: GPU_COST, motherboardRequirement: 1, incomeMultiplier: 1.20 },
    { level: 2, name: "GAMING GPU", cost: 22000, motherboardRequirement: 1, incomeMultiplier: 1.30 },
    { level: 3, name: "RTX CLASS GPU", cost: 130000, motherboardRequirement: 2, incomeMultiplier: 1.45 },
    { level: 4, name: "WORKSTATION GPU", cost: 750000, motherboardRequirement: 3, incomeMultiplier: 1.65 },
    { level: 5, name: "DUAL GPU SYSTEM", cost: 4400000, motherboardRequirement: 4, incomeMultiplier: 1.90 },
    { level: 6, name: "QUANTUM GPU", cost: 25500000, motherboardRequirement: 5, incomeMultiplier: 2.20 },
    { level: 7, name: "NEURAL GPU", cost: 145000000, motherboardRequirement: 6, incomeMultiplier: 2.55 },
    { level: 8, name: "AI GPU ARRAY", cost: 820000000, motherboardRequirement: 7, incomeMultiplier: 3.00 },
    { level: 9, name: "QUANTUM AI GPU", cost: 4600000000, motherboardRequirement: 8, incomeMultiplier: 3.55 },
    { level: 10, name: "SINGULARITY GPU", cost: 26000000000, motherboardRequirement: 10, incomeMultiplier: 4.20 }
];

const COOLING_LEVELS = [
    { level: 1, name: "BASIC CASE FAN", cost: COOLING_COST, motherboardRequirement: 1, heatGainMultiplier: 0.75, coolingRate: 2.2, activeReduction: 20, activeDuration: 5000, activeCooldown: 15000 },
    { level: 2, name: "DUAL CASE FAN", cost: 16000, motherboardRequirement: 1, heatGainMultiplier: 0.70, coolingRate: 2.8, activeReduction: 22, activeDuration: 5500, activeCooldown: 14500 },
    { level: 3, name: "TOWER AIR COOLER", cost: 95000, motherboardRequirement: 2, heatGainMultiplier: 0.64, coolingRate: 3.5, activeReduction: 24, activeDuration: 6000, activeCooldown: 14000 },
    { level: 4, name: "DUAL TOWER COOLER", cost: 550000, motherboardRequirement: 3, heatGainMultiplier: 0.58, coolingRate: 4.3, activeReduction: 26, activeDuration: 6500, activeCooldown: 13500 },
    { level: 5, name: "LIQUID COOLING", cost: 3200000, motherboardRequirement: 4, heatGainMultiplier: 0.52, coolingRate: 5.2, activeReduction: 28, activeDuration: 7000, activeCooldown: 13000 },
    { level: 6, name: "DUAL LIQUID COOLING", cost: 18000000, motherboardRequirement: 5, heatGainMultiplier: 0.46, coolingRate: 6.2, activeReduction: 30, activeDuration: 7500, activeCooldown: 12500 },
    { level: 7, name: "CRYO COOLING", cost: 100000000, motherboardRequirement: 6, heatGainMultiplier: 0.40, coolingRate: 7.4, activeReduction: 32, activeDuration: 8000, activeCooldown: 12000 },
    { level: 8, name: "QUANTUM COOLING", cost: 560000000, motherboardRequirement: 7, heatGainMultiplier: 0.34, coolingRate: 8.8, activeReduction: 35, activeDuration: 9000, activeCooldown: 11500 },
    { level: 9, name: "NEURAL COOLING", cost: 3100000000, motherboardRequirement: 8, heatGainMultiplier: 0.28, coolingRate: 10.5, activeReduction: 38, activeDuration: 10000, activeCooldown: 11000 },
    { level: 10, name: "SINGULARITY COOLING", cost: 17500000000, motherboardRequirement: 10, heatGainMultiplier: 0.22, coolingRate: 12.5, activeReduction: 42, activeDuration: 11000, activeCooldown: 10000 }
];

const MAX_MOTHERBOARD_LEVEL = MOTHERBOARD_LEVELS.length;
const MAX_CPU_LEVEL = CPU_LEVELS.length;
const MAX_GPU_LEVEL = GPU_LEVELS.length;
const MAX_COOLING_LEVEL = COOLING_LEVELS.length;


// ============================================
// 1.2. RAM
// ============================================

const RAM_LEVELS = [
    {
        level: 1,
        name: "OLD RAM",
        capacity: 1000,
        cost: 0
    },
    {
        level: 2,
        name: "RAM 2.5K",
        capacity: 2500,
        cost: 650
    },
    {
        level: 3,
        name: "RAM 5K",
        capacity: 5000,
        cost: 1800
    },
    {
        level: 4,
        name: "RAM 10K",
        capacity: 10000,
        cost: 5500
    },
    {
        level: 5,
        name: "RAM 20K",
        capacity: 20000,
        cost: 16000
    },
    {
        level: 6,
        name: "RAM 50K",
        capacity: 50000,
        cost: 50000
    },
    {
        level: 7,
        name: "RAM 100K",
        capacity: 100000,
        cost: 150000
    },
    {
        level: 8,
        name: "RAM 250K",
        capacity: 250000,
        cost: 450000
    },
    {
        level: 9,
        name: "RAM 500K",
        capacity: 500000,
        cost: 1300000
    },
    {
        level: 10,
        name: "RAM 1M",
        capacity: 1000000,
        cost: 3800000
    },
    {
        level: 11,
        name: "RAM 2.5M",
        capacity: 2500000,
        cost: 11000000
    },
    {
        level: 12,
        name: "RAM 5M",
        capacity: 5000000,
        cost: 32000000
    },
    {
        level: 13,
        name: "RAM 10M",
        capacity: 10000000,
        cost: 90000000
    },
    {
        level: 14,
        name: "RAM 25M",
        capacity: 25000000,
        cost: 250000000
    },
    {
        level: 15,
        name: "RAM 50M",
        capacity: 50000000,
        cost: 700000000
    },
    {
        level: 16,
        name: "RAM 100M",
        capacity: 100000000,
        cost: 1900000000
    },
    {
        level: 17,
        name: "RAM 250M",
        capacity: 250000000,
        cost: 5200000000
    },
    {
        level: 18,
        name: "RAM 500M",
        capacity: 500000000,
        cost: 14000000000
    },
    {
        level: 19,
        name: "RAM 1B",
        capacity: 1000000000,
        cost: 38000000000
    }
];

const MAX_RAM_LEVEL = RAM_LEVELS.length;


// ============================================
// 1.3. SSD / HDD
// ============================================

const STORAGE_LEVELS = [
    {
        level: 0,
        name: "NO STORAGE",
        multiplier: 1.00,
        cost: 0
    },
    {
        level: 1,
        name: "HDD 128GB",
        multiplier: 1.10,
        cost: 500
    },
    {
        level: 2,
        name: "HDD 256GB",
        multiplier: 1.30,
        cost: 1500
    },
    {
        level: 3,
        name: "SSD 512GB",
        multiplier: 1.60,
        cost: 4500
    },
    {
        level: 4,
        name: "SSD 1TB",
        multiplier: 2.00,
        cost: 12000
    },
    {
        level: 5,
        name: "SSD 2TB",
        multiplier: 2.50,
        cost: 35000
    },
    {
        level: 6,
        name: "SSD 4TB",
        multiplier: 3.50,
        cost: 100000
    },
    {
        level: 7,
        name: "SSD 8TB",
        multiplier: 5.00,
        cost: 300000
    },
    {
        level: 8,
        name: "SSD 16TB",
        multiplier: 7.50,
        cost: 900000
    },
    {
        level: 9,
        name: "SSD 32TB",
        multiplier: 10.00,
        cost: 2500000
    },
    {
        level: 10,
        name: "SSD 64TB",
        multiplier: 15.00,
        cost: 7000000
    },
    {
        level: 11,
        name: "SSD 128TB",
        multiplier: 20.00,
        cost: 20000000
    },
    {
        level: 12,
        name: "SSD 256TB",
        multiplier: 30.00,
        cost: 60000000
    },
    {
        level: 13,
        name: "QUANTUM SSD 1PB",
        multiplier: 50.00,
        cost: 180000000
    },
    {
        level: 14,
        name: "QUANTUM SSD 2PB",
        multiplier: 75.00,
        cost: 550000000
    },
    {
        level: 15,
        name: "QUANTUM SSD 4PB",
        multiplier: 100.00,
        cost: 1600000000
    }
];

const MAX_STORAGE_LEVEL = STORAGE_LEVELS.length - 1;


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
    { cost: 100000, power: 85 },
    { cost: 250000, power: 130 },
    { cost: 600000, power: 200 },
    { cost: 1400000, power: 300 },
    { cost: 3200000, power: 450 },
    { cost: 7200000, power: 700 },
    { cost: 16000000, power: 1100 },
    { cost: 35000000, power: 1800 },
    { cost: 75000000, power: 3000 },
    { cost: 160000000, power: 5000 },
    { cost: 340000000, power: 8500 },
    { cost: 720000000, power: 14000 },
    { cost: 1500000000, power: 25000 },
    { cost: 3100000000, power: 50000 },
    { cost: 6500000000, power: 100000 },
    { cost: 13000000000, power: 200000 }
];


// ============================================
// 3. ДЕРЕВО ПРОКАЧКИ
// ============================================

const BRANCH_RESET_COST = 25000000;
const BRANCH_LEVELS = 10;

const SPEED_BRANCH_COOLDOWNS = [
    45, 43, 41, 39, 37,
    35, 33, 31, 28, 25
];

const SPEED_BRANCH_COSTS = [
    250, 1200, 5500, 25000, 110000,
    480000, 2100000, 9000000, 38000000, 160000000
];

const POWER_BRANCH_MULTIPLIERS = [
    1.1, 1.25, 1.45, 1.7, 2,
    2.4, 2.9, 3.5, 4.2, 5
];

const POWER_BRANCH_COSTS = [
    400, 1800, 8000, 35000, 150000,
    650000, 2800000, 12000000, 50000000, 200000000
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


// ============================================
// 5.1. АВТОМАТИЧЕСКАЯ ПОДГОТОВКА CPU HTML
// ============================================

function ensureCpuMarkup() {
    const computerPanel = $("computer-panel");

    if (!computerPanel) return;

    const statGrid = computerPanel.querySelector(
        ".computer-stat-grid"
    );

    if (statGrid && !$("cpu-usage")) {
        const stat = document.createElement("div");

        stat.className = "computer-stat";

        const label = document.createElement("span");
        label.textContent = "CPU LOAD";

        const value = document.createElement("strong");
        value.id = "cpu-usage";
        value.textContent = "0%";

        stat.append(label, value);
        statGrid.appendChild(stat);
    }

    const ramBar = $("ram-storage-fill");

    if (ramBar && !$("cpu-load-fill")) {
        const bar = document.createElement("div");

        bar.className = "ram-storage-bar cpu-usage-bar";
        bar.style.marginTop = "10px";

        const fill = document.createElement("div");

        fill.id = "cpu-load-fill";
        fill.style.width = "0%";
        fill.style.height = "100%";
        fill.style.borderRadius = "inherit";
        fill.style.background =
            "linear-gradient(90deg, #31b95e, #9affb4)";
        fill.style.transition =
            "width .25s ease, background .25s ease";

        bar.appendChild(fill);

        const status = document.createElement("p");

        status.id = "cpu-status-message";
        status.className = "computer-status-message";
        status.textContent = "CPU работает нормально.";

        ramBar.parentElement.insertAdjacentElement(
            "afterend",
            bar
        );

        bar.insertAdjacentElement(
            "afterend",
            status
        );
    }

    // Перемещаем кнопку вируса внутрь CPU.
    // Поэтому отдельная правка HTML не требуется.

    const virusTarget = $("virus-target");
    const cpuSlot = $("pc-cpu");

    if (
        virusTarget &&
        cpuSlot &&
        virusTarget.parentElement !== cpuSlot
    ) {
        cpuSlot.appendChild(virusTarget);
    }

    if (virusTarget) {
        virusTarget.style.position = "absolute";
        virusTarget.style.left = "50%";
        virusTarget.style.top = "50%";
        virusTarget.style.width = "calc(100% - 20px)";
        virusTarget.style.transform = "translate(-50%, -50%)";
        virusTarget.style.zIndex = "10";
        virusTarget.style.pointerEvents = "auto";
    }

    const warning = computerPanel.ownerDocument.querySelector(
        ".virus-warning p"
    );

    if (warning) {
        warning.textContent =
            "OPEN MY COMPUTER AND REMOVE THE VIRUS";
    }
}

function ensureHardwareMarkup() {
    const computerPanel = $("computer-panel");
    const partsShopPanel = $("parts-shop-panel");

    if (!computerPanel || !partsShopPanel) return;

    // Temperature monitor is inserted into MY COMPUTER.
    if (!$('temperature-panel')) {
        const ramBar = $('ram-storage-fill');
        const computerStatus = $('computer-status-message');

        if (ramBar && computerStatus) {
            const panel = document.createElement('section');
            panel.id = 'temperature-panel';
            panel.className = 'temperature-panel';
            panel.innerHTML = `
                <div class="temperature-heading">
                    <span>PC TEMPERATURE</span>
                    <strong id="temperature-value">35°C</strong>
                </div>
                <div class="temperature-track">
                    <div id="temperature-fill"></div>
                </div>
                <p id="temperature-status-message">
                    Установи CPU, чтобы включить монитор температуры.
                </p>
            `;

            ramBar.parentElement.insertAdjacentElement('afterend', panel);

            const coolingButton = document.createElement('button');
            coolingButton.id = 'activate-cooling';
            coolingButton.type = 'button';
            coolingButton.className = 'computer-shop-button cooling-action-button';
            coolingButton.textContent = 'ACTIVATE TURBO COOLING —20°C';
            coolingButton.hidden = true;

            panel.insertAdjacentElement('afterend', coolingButton);
        }
    }

    // Replace the existing GPU and Cooling placeholders in the shop.
    const lockedCards = Array.from(
        partsShopPanel.querySelectorAll('.upgrade-card.hardware-locked')
    );

    if (!$('buy-gpu') && lockedCards[0]) {
        lockedCards[0].className = 'upgrade-card gpu-shop-card';
        lockedCards[0].innerHTML = `
            <div class="card-title-row">
                <h3>GPU — GRAPHICS CARD</h3>
                <span id="gpu-level" class="level-chip">LOCKED</span>
            </div>
            <p>Install and upgrade graphics cards to multiply all CODE income.</p>
            <p>Next GPU: <strong id="gpu-shop-name">BASIC GPU</strong></p>
            <p>Income multiplier: <strong id="gpu-shop-effect">×1.20</strong></p>
            <p>Next upgrade cost: <strong id="gpu-cost">3,200 CODE</strong></p>
            <button id="buy-gpu" type="button" disabled>INSTALL BASIC GPU — 3,200 CODE</button>
            <p id="gpu-shop-message">LOCKED: install the motherboard and CPU first.</p>
        `;
    }

    if (!$('buy-cooling') && lockedCards[1]) {
        lockedCards[1].className = 'upgrade-card cooling-shop-card';
        lockedCards[1].innerHTML = `
            <div class="card-title-row">
                <h3>COOLING — CASE FAN</h3>
                <span id="cooling-level" class="level-chip">LOCKED</span>
            </div>
            <p>Upgrade fans, air coolers, liquid systems and experimental cooling.</p>
            <p>Next system: <strong id="cooling-shop-name">BASIC CASE FAN</strong></p>
            <p>Heat control: <strong id="cooling-shop-effect">-25% heat gain</strong></p>
            <p>Next upgrade cost: <strong id="cooling-cost">2,600 CODE</strong></p>
            <button id="buy-cooling" type="button" disabled>INSTALL BASIC CASE FAN — 2,600 CODE</button>
            <p id="cooling-shop-message">LOCKED: install the motherboard and CPU first.</p>
        `;
    }

    // Add only the styles required by the new mechanics.
    if (!$('hc-hardware-dynamic-styles')) {
        const style = document.createElement('style');
        style.id = 'hc-hardware-dynamic-styles';
        style.textContent = `
            .temperature-panel {
                padding: 12px 13px;
                margin-top: 13px;
                border: 1px solid #485156;
                border-radius: 7px;
                background: linear-gradient(145deg, #252c30, #14191c);
                box-shadow: inset 0 1px 0 rgba(255,255,255,.045), 0 3px 8px rgba(0,0,0,.2);
                transition: border-color .2s ease, box-shadow .2s ease;
            }
            .temperature-heading {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 12px;
            }
            .temperature-heading span {
                color: #a0aaae;
                font: 700 9px Consolas, monospace;
                letter-spacing: .12em;
            }
            .temperature-heading strong {
                color: #b4d2bb;
                font: 800 15px Consolas, monospace;
                font-variant-numeric: tabular-nums;
            }
            .temperature-track {
                width: 100%;
                height: 9px;
                margin-top: 9px;
                overflow: hidden;
                border: 1px solid #596367;
                border-radius: 3px;
                background: #090c0e;
            }
            #temperature-fill {
                width: 35%;
                height: 100%;
                border-radius: 2px;
                background: linear-gradient(90deg, #42895a, #9bd5a9);
                transition: width .25s ease, background .25s ease;
            }
            #temperature-status-message {
                min-height: 15px;
                margin: 8px 0 0;
                color: #aebdb2;
                font-size: 10px;
                line-height: 1.45;
            }
            .temperature-panel.is-warm { border-color: rgba(209,174,88,.55); }
            .temperature-panel.is-warm .temperature-heading strong { color: #f0d47a; }
            .temperature-panel.is-hot {
                border-color: rgba(216,139,65,.72);
                box-shadow: inset 0 0 18px rgba(216,139,65,.06), 0 0 12px rgba(216,139,65,.07);
            }
            .temperature-panel.is-hot .temperature-heading strong { color: #ffb568; }
            .temperature-panel.is-critical {
                border-color: rgba(222,78,83,.82);
                box-shadow: inset 0 0 18px rgba(222,78,83,.08), 0 0 14px rgba(222,78,83,.12);
            }
            .temperature-panel.is-critical .temperature-heading strong { color: #ff7279; }
            .cooling-action-button { margin-top: 10px; }
            .cooling-action-button:disabled {
                opacity: .58;
                color: #c4cfca;
                border-color: #596367;
                background: linear-gradient(180deg, #424c51, #2c3438);
                cursor: not-allowed;
            }
            .gpu-shop-card { border-color: rgba(111,157,191,.30); }
            .gpu-shop-card h3 { color: #b9d8ec; }
            .gpu-shop-card .level-chip {
                color: #b9d8ec;
                border-color: rgba(111,157,191,.32);
                background: rgba(71,125,165,.10);
            }
            .cooling-shop-card { border-color: rgba(151,168,158,.28); }
            .cooling-shop-card h3 { color: #c2cec6; }
            .pc-slot.installed .gpu-core {
                border-color: #8c989d;
                background:
                    radial-gradient(circle at 25% 50%, #111719 0 10px, #aeb6b8 10.5px 12px, #384145 13px 16px, transparent 17px),
                    radial-gradient(circle at 75% 50%, #111719 0 10px, #aeb6b8 10.5px 12px, #384145 13px 16px, transparent 17px),
                    linear-gradient(180deg, #687378, #252d31 55%, #0b0f11);
                box-shadow: 0 3px 6px #050707, inset 0 1px 0 rgba(255,255,255,.18);
            }
            .pc-slot.installed .cooling-fan {
                opacity: 1;
                filter: none;
                animation: pc-fan-spin 1.35s linear infinite;
            }
            .pc-slot.missing .cooling-fan { animation: none; }
            @media (max-width: 700px) {
                .temperature-panel { padding: 10px; }
                #temperature-status-message { font-size: 9px; }
            }
        `;
        document.head.appendChild(style);
    }
}

ensureCpuMarkup();
ensureHardwareMarkup();


// ============================================
// 5.2. ОБЪЕКТ HTML-ЭЛЕМЕНТОВ
// ============================================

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
    rewardBankBalance: $("reward-bank-balance"),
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
    virusProgress: $("virus-progress"),

    // COMPUTER
    openComputer: $("open-computer"),
    closeComputer: $("close-computer"),
    computerPanel: $("computer-panel"),

    // COMPONENT SHOP
    openPartsShop: $("open-parts-shop"),
    closePartsShop: $("close-parts-shop"),
    partsShopPanel: $("parts-shop-panel"),

    // RAM
    buyRamUpgrade: $("buy-ram-upgrade"),
    ramComputerLevel: $("ram-computer-level"),
    ramCapacity: $("ram-capacity"),
    ramUsed: $("ram-used"),
    ramFree: $("ram-free"),
    ramStorageFill: $("ram-storage-fill"),
    computerStatusMessage: $("computer-status-message"),

    ramSlotName: $("ram-slot-name"),
    ramSlotCapacity: $("ram-slot-capacity"),

    // RAM SHOP
    ramShopLevel: $("ram-level"),
    ramShopCurrent: $("ram-shop-current"),
    ramShopNext: $("ram-shop-next"),
    ramShopCost: $("ram-upgrade-cost"),
    ramShopMessage: $("ram-shop-message"),

    // STORAGE SHOP
    storageUpgradeButton: $("buy-storage-upgrade"),
    storageShopLevel: $("storage-level"),
    storageShopCurrent: $("storage-current"),
    storageShopNext: $("storage-next"),
    storageShopMultiplier: $("storage-multiplier"),
    storageShopCost: $("storage-cost"),
    storageShopMessage: $("storage-shop-message"),

    // STORAGE SLOT
    storageSlotName: $("storage-slot-name"),
    storageSlotMultiplier: $("storage-slot-multiplier"),

    // CPU
    cpuUsage: $("cpu-usage"),
    cpuLoadFill: $("cpu-load-fill"),
    cpuStatusMessage: $("cpu-status-message"),

    // MOTHERBOARD SHOP
    buyMotherboard: $("buy-motherboard"),
    motherboardLevel: $("motherboard-level"),
    motherboardCost: $("motherboard-cost"),
    motherboardShopMessage: $("motherboard-shop-message"),

    // CPU SHOP
    buyCpu: $("buy-cpu"),
    cpuLevel: $("cpu-level"),
    cpuShopName: $("cpu-shop-name"),
    cpuCost: $("cpu-cost"),
    cpuShopMessage: $("cpu-shop-message"),

    // GPU SHOP
    buyGpu: $("buy-gpu"),
    gpuLevel: $("gpu-level"),
    gpuCost: $("gpu-cost"),
    gpuShopMessage: $("gpu-shop-message"),

    // COOLING SHOP
    buyCooling: $("buy-cooling"),
    coolingLevel: $("cooling-level"),
    coolingCost: $("cooling-cost"),
    coolingShopMessage: $("cooling-shop-message"),

    // TEMPERATURE
    temperatureValue: $("temperature-value"),
    temperatureFill: $("temperature-fill"),
    temperatureStatusMessage: $("temperature-status-message"),
    activateCooling: $("activate-cooling")
};


// ============================================
// 6. УДАЛЕНИЕ СТАРОГО AUTO CLICKER
// ============================================

function removeAutoClickerMarkup() {
    const button = $("buy-auto-clicker");

    if (button) {
        const card = button.closest(
            ".shop-card, .shop-item, .upgrade-card, .shop-upgrade, article"
        );

        if (card) {
            card.remove();
        } else {
            button.remove();
        }
    }

    const toggle = $("toggle-auto-clicker");

    if (toggle) {
        toggle.remove();
    }

    const message = $("auto-clicker-message");

    if (message) {
        message.remove();
    }
}


// ============================================
// 7. ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ
// ============================================

let accounts = {};
let currentUserKey = null;
let state = null;

let lastManualClick = 0;

let generatorAccumulator = 0;

let gameLoopTimer = null;
let renderTimer = null;
let messageTimer = null;

let virusActive = false;
let virusHits = 0;
let virusTimer = null;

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

let ramFullMessageShown = false;


// ============================================
// 8. НАЧАЛЬНОЕ СОСТОЯНИЕ
// ============================================

function defaultState() {
    return {
        balance: STARTING_BALANCE,
        rewardBank: 0,
        lastWeeklyReward: null,

        totalEarned: 0,
        weeklyEarned: 0,

        clickPower: 1,
        nextUpgradeIndex: 0,

        autoGeneratorPurchased: false,
        autoGeneratorActive: false,
        digitalScreenLevel: 0,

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
        branchFreeUpgrades: 0,

        ramLevel: 1,
        storageLevel: 0,

        motherboardLevel: 0,
        cpuLevel: 0,
        gpuLevel: 0,
        coolingLevel: 0,

        motherboardInstalled: false,
        cpuInstalled: false,
        cpuLoad: 0,

        gpuInstalled: false,
        coolingInstalled: false,
        temperature: STARTING_TEMPERATURE,
        coolingBoostEndsAt: null,
        coolingCooldownEndsAt: null
    };
}


// ============================================
// 9. ОБЩИЕ ФУНКЦИИ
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

function setText(element, value) {
    if (element) {
        element.textContent = value;
    }
}


// ============================================
// 10. RAM И STORAGE — ХАРАКТЕРИСТИКИ
// ============================================

function getRamLevel() {
    if (!state) return 1;

    const level = Number(state.ramLevel);

    if (!Number.isInteger(level)) {
        return 1;
    }

    return Math.min(
        MAX_RAM_LEVEL,
        Math.max(1, level)
    );
}

function getRamData() {
    return RAM_LEVELS[getRamLevel() - 1];
}

function getStorageLevel() {
    if (!state) return 0;

    const level = Number(state.storageLevel);

    if (!Number.isInteger(level)) {
        return 0;
    }

    return Math.min(
        MAX_STORAGE_LEVEL,
        Math.max(0, level)
    );
}

function getStorageData() {
    return STORAGE_LEVELS[getStorageLevel()];
}

function getStorageMultiplier() {
    return getStorageData().multiplier;
}

function readComponentLevel(field, maxLevel, legacyField) {
    if (!state) return 0;

    const value = Number(state[field]);
    if (Number.isInteger(value) && value >= 0) {
        return Math.min(maxLevel, value);
    }

    return state[legacyField] === true ? 1 : 0;
}

function getMotherboardLevel() {
    return readComponentLevel("motherboardLevel", MAX_MOTHERBOARD_LEVEL, "motherboardInstalled");
}

function getCpuLevel() {
    return readComponentLevel("cpuLevel", MAX_CPU_LEVEL, "cpuInstalled");
}

function getGpuLevel() {
    return readComponentLevel("gpuLevel", MAX_GPU_LEVEL, "gpuInstalled");
}

function getCoolingLevel() {
    return readComponentLevel("coolingLevel", MAX_COOLING_LEVEL, "coolingInstalled");
}

function getMotherboardData() {
    return MOTHERBOARD_LEVELS[getMotherboardLevel() - 1] || null;
}

function getCpuData() {
    return CPU_LEVELS[getCpuLevel() - 1] || null;
}

function getGpuData() {
    return GPU_LEVELS[getGpuLevel() - 1] || null;
}

function getCoolingData() {
    return COOLING_LEVELS[getCoolingLevel() - 1] || null;
}

function getNextComponentLevel(levels, currentLevel) {
    return levels[currentLevel] || null;
}

function hasMotherboard() {
    return Boolean(state && getMotherboardLevel() > 0);
}

function hasCpu() {
    return Boolean(state && getCpuLevel() > 0 && hasMotherboard());
}

function hasGpu() {
    return Boolean(state && getGpuLevel() > 0 && hasCpu());
}

function hasCooling() {
    return Boolean(state && getCoolingLevel() > 0 && hasCpu());
}

function getGpuIncomeMultiplier() {
    return hasGpu() ? getGpuData().incomeMultiplier : 1;
}

function getMotherboardIncomeMultiplier() {
    return hasMotherboard() ? getMotherboardData().incomeMultiplier : 1;
}

function getCpuIncomeMultiplier() {
    return hasCpu() ? getCpuData().incomeMultiplier : 1;
}

function getCpuLoadMultiplier() {
    if (!hasCpu()) return 1;
    return getCpuData().loadMultiplier * getMotherboardData().cpuLoadMultiplier;
}

function getCpuHeatMultiplier() {
    return hasCpu() ? getCpuData().heatMultiplier : 1;
}

function getCoolingHeatGainMultiplier() {
    return hasCooling() ? getCoolingData().heatGainMultiplier : 1;
}

function getTemperatureIncomeMultiplier() {
    if (!state || !hasCpu()) return 1;

    const temperature = Number(state.temperature) || STARTING_TEMPERATURE;

    if (temperature >= TEMPERATURE_CRITICAL) {
        return CRITICAL_INCOME_MULTIPLIER;
    }

    if (temperature >= TEMPERATURE_HOT) {
        return HOT_INCOME_MULTIPLIER;
    }

    if (temperature >= TEMPERATURE_WARM) {
        return WARM_INCOME_MULTIPLIER;
    }

    return 1;
}

function getRamCapacity() {
    return roundNumber(
        getRamData().capacity * getStorageMultiplier()
    );
}

function getRamFree() {
    if (!state) return 0;

    return Math.max(
        0,
        roundNumber(getRamCapacity() - state.balance)
    );
}

function isRamFull() {
    return getRamFree() <= 0;
}

function getNextRamLevel() {
    if (!state) return null;

    const nextLevel = getRamLevel() + 1;

    if (nextLevel > MAX_RAM_LEVEL) {
        return null;
    }

    return RAM_LEVELS[nextLevel - 1];
}

function getNextStorageLevel() {
    if (!state) return null;

    const nextLevel = getStorageLevel() + 1;

    if (nextLevel > MAX_STORAGE_LEVEL) {
        return null;
    }

    return STORAGE_LEVELS[nextLevel];
}


// ============================================
// 11. ПОКУПКА RAM
// ============================================

function buyRamUpgrade() {
    if (!state) return;

    const nextRam = getNextRamLevel();

    if (!nextRam) {
        showMessage(
            "RAM уже прокачана до максимального уровня."
        );

        return;
    }

    if (getWalletBalance() < nextRam.cost) {
        const missing = nextRam.cost - getWalletBalance();

        showMessage(
            `Не хватает ${formatNumber(missing)} CODE.`
        );

        return;
    }

    if (!spend(nextRam.cost)) return;

    state.ramLevel = nextRam.level;

    ramFullMessageShown = false;

    render();
    saveGame();

    showMessage(
        `RAM обновлена! Новая вместимость: ${formatNumber(getRamCapacity())} CODE.`
    );
}


// ============================================
// 12. ПОКУПКА SSD / HDD
// ============================================

function buyStorageUpgrade() {
    if (!state) return;

    const nextStorage = getNextStorageLevel();

    if (!nextStorage) {
        showMessage(
            "Накопитель уже достиг максимального уровня."
        );

        return;
    }

    if (getWalletBalance() < nextStorage.cost) {
        const missing = nextStorage.cost - getWalletBalance();

        showMessage(
            `Не хватает ${formatNumber(missing)} CODE.`
        );

        return;
    }

    if (!spend(nextStorage.cost)) return;

    state.storageLevel = nextStorage.level;

    ramFullMessageShown = false;

    render();
    saveGame();

    showMessage(
        `${nextStorage.name} установлен! Вместимость RAM увеличена до ${formatNumber(getRamCapacity())} CODE.`
    );
}


// ============================================
// 12.1. УСТАНОВКА MOTHERBOARD
// ============================================

function buyMotherboard() {
    if (!state) return;

    const next = getNextComponentLevel(MOTHERBOARD_LEVELS, getMotherboardLevel());
    if (!next) {
        showMessage("Материнская плата достигла максимального уровня.");
        return;
    }

    if (getWalletBalance() < next.cost) {
        showMessage(`Не хватает ${formatNumber(next.cost - getWalletBalance())} CODE для ${next.name}.`);
        return;
    }

    if (!spend(next.cost)) return;

    state.motherboardLevel = next.level;
    state.motherboardInstalled = true;

    render();
    saveGame();
    showMessage(`${next.name} установлена! Бонус дохода ×${next.incomeMultiplier.toFixed(2)}.`);
}


// ============================================
// 12.2. CPU — ПОКУПКА И ПРОКАЧКА
// ============================================

function buyCpu() {
    if (!state) return;

    if (!hasMotherboard()) {
        showMessage("Сначала установи материнскую плату.");
        return;
    }

    const next = getNextComponentLevel(CPU_LEVELS, getCpuLevel());
    if (!next) {
        showMessage("CPU достиг максимального уровня.");
        return;
    }

    if (getMotherboardLevel() < next.motherboardRequirement) {
        showMessage(`Для ${next.name} нужна материнская плата уровня ${next.motherboardRequirement}.`);
        return;
    }

    if (getWalletBalance() < next.cost) {
        showMessage(`Не хватает ${formatNumber(next.cost - getWalletBalance())} CODE для ${next.name}.`);
        return;
    }

    if (!spend(next.cost)) return;

    const isFirstCpu = getCpuLevel() === 0;
    state.cpuLevel = next.level;
    state.cpuInstalled = true;

    if (isFirstCpu) {
        state.cpuLoad = 0;
        state.temperature = Math.max(MIN_TEMPERATURE, Number(state.temperature) || STARTING_TEMPERATURE);
    }

    render();
    saveGame();
    showMessage(`${next.name} установлен! Множитель дохода CPU ×${next.incomeMultiplier.toFixed(2)}.`);
}


// ============================================
// 12.3. GPU — ПОКУПКА И ПРОКАЧКА
// ============================================

function buyGpu() {
    if (!state) return;

    if (!hasCpu()) {
        showMessage("Для установки GPU сначала нужны MOTHERBOARD и CPU.");
        return;
    }

    const next = getNextComponentLevel(GPU_LEVELS, getGpuLevel());
    if (!next) {
        showMessage("GPU достиг максимального уровня.");
        return;
    }

    if (getMotherboardLevel() < next.motherboardRequirement) {
        showMessage(`Для ${next.name} нужна материнская плата уровня ${next.motherboardRequirement}.`);
        return;
    }

    if (getWalletBalance() < next.cost) {
        showMessage(`Не хватает ${formatNumber(next.cost - getWalletBalance())} CODE для ${next.name}.`);
        return;
    }

    if (!spend(next.cost)) return;

    state.gpuLevel = next.level;
    state.gpuInstalled = true;

    render();
    saveGame();
    showMessage(`${next.name} установлена! Общий GPU-множитель ×${next.incomeMultiplier.toFixed(2)}.`);
}


// ============================================
// 12.4. COOLING — ПОКУПКА И ПРОКАЧКА
// ============================================

function buyCooling() {
    if (!state) return;

    if (!hasCpu()) {
        showMessage("Для установки охлаждения сначала нужны MOTHERBOARD и CPU.");
        return;
    }

    const next = getNextComponentLevel(COOLING_LEVELS, getCoolingLevel());
    if (!next) {
        showMessage("Система охлаждения достигла максимального уровня.");
        return;
    }

    if (getMotherboardLevel() < next.motherboardRequirement) {
        showMessage(`Для ${next.name} нужна материнская плата уровня ${next.motherboardRequirement}.`);
        return;
    }

    if (getWalletBalance() < next.cost) {
        showMessage(`Не хватает ${formatNumber(next.cost - getWalletBalance())} CODE для ${next.name}.`);
        return;
    }

    if (!spend(next.cost)) return;

    state.coolingLevel = next.level;
    state.coolingInstalled = true;

    render();
    saveGame();
    showMessage(`${next.name} установлена! Охлаждение усилено до ${next.coolingRate}°C/сек.`);
}


// ============================================
// 12.5. АКТИВНОЕ ОХЛАЖДЕНИЕ
// ============================================

function activateCooling() {
    if (!state || !hasCooling()) return;

    const now = Date.now();
    const cooldownRemaining =
        (Number(state.coolingCooldownEndsAt) || 0) - now;

    if (cooldownRemaining > 0) {
        showMessage(
            `Активное охлаждение перезаряжается: ${Math.ceil(cooldownRemaining / 1000)} сек.`
        );
        return;
    }

    const cooling = getCoolingData();

    state.temperature = Math.max(
        MIN_TEMPERATURE,
        (Number(state.temperature) || STARTING_TEMPERATURE) - cooling.activeReduction
    );

    state.coolingBoostEndsAt = now + cooling.activeDuration;
    state.coolingCooldownEndsAt = now + cooling.activeCooldown;

    render();
    saveGame();

    playToggleSound();
    showMessage(`TURBO COOLING: -${cooling.activeReduction}°C и усиленное охлаждение на ${cooling.activeDuration / 1000} сек.!`);
}


// ============================================
// 13. ОБНОВЛЕНИЕ КОМПЬЮТЕРА
// ============================================

function renderComputer() {
    if (!state) return;

    const ram = getRamData();
    const storage = getStorageData();

    const baseCapacity = ram.capacity;
    const multiplier = getStorageMultiplier();
    const capacity = getRamCapacity();

    const used = state.balance;
    const free = getRamFree();

    const percentage = Math.min(
        100,
        Math.max(0, (used / capacity) * 100)
    );

    const nextRam = getNextRamLevel();
    const nextStorage = getNextStorageLevel();

    // RAM INFORMATION

    setText(
        el.ramComputerLevel,
        `${ram.level} / ${MAX_RAM_LEVEL}`
    );

    setText(
        el.ramCapacity,
        `${formatNumber(capacity)} CODE`
    );

    setText(
        el.ramUsed,
        formatNumber(used)
    );

    setText(
        el.ramFree,
        formatNumber(free)
    );

    setText(
        el.ramSlotName,
        ram.name
    );

    setText(
        el.ramSlotCapacity,
        `${formatNumber(baseCapacity)} CODE BASE`
    );

    if (el.ramStorageFill) {
        el.ramStorageFill.style.width =
            `${percentage}%`;
    }

    const ramSlot = $("pc-ram");

    if (ramSlot) {
        ramSlot.classList.add("installed");
        ramSlot.classList.remove("missing");

        ramSlot.classList.toggle(
            "ram-full",
            isRamFull()
        );
    }

    // MOTHERBOARD SLOT

    const motherboardSlot = $("pc-motherboard");
    const motherboardInstalled = hasMotherboard();

    if (motherboardSlot) {
        motherboardSlot.classList.toggle(
            "installed",
            motherboardInstalled
        );

        motherboardSlot.classList.toggle(
            "missing",
            !motherboardInstalled
        );

        const status = motherboardSlot.querySelector(
            ".pc-slot-heading span"
        );

        if (status) {
            status.textContent = motherboardInstalled
                ? `LEVEL ${getMotherboardLevel()}/${MAX_MOTHERBOARD_LEVEL}`
                : "NOT INSTALLED";
        }

        const description = motherboardSlot.querySelector("p");

        if (description) {
            description.textContent = motherboardInstalled
                ? getMotherboardData().name
                : "Main computer board";
        }
    }

    // CPU SLOT

    const cpuSlot = $("pc-cpu");
    const cpuInstalled = hasCpu();

    if (cpuSlot) {
        cpuSlot.classList.toggle(
            "installed",
            cpuInstalled
        );

        cpuSlot.classList.toggle(
            "missing",
            !cpuInstalled
        );

        const status = cpuSlot.querySelector(
            ".pc-slot-heading span"
        );

        if (status) {
            status.textContent = cpuInstalled
                ? `LEVEL ${getCpuLevel()}/${MAX_CPU_LEVEL}`
                : "NOT INSTALLED";
        }

        const description = cpuSlot.querySelector("p");

        if (description) {
            description.textContent = cpuInstalled
                ? getCpuData().name + " — ACTIVE"
                : motherboardInstalled
                    ? "CPU socket ready"
                    : "Requires motherboard";
        }
    }

    // STORAGE SLOT

    const storageSlot = $("pc-storage");

    if (storageSlot) {
        const installed = getStorageLevel() > 0;

        storageSlot.classList.toggle(
            "installed",
            installed
        );

        storageSlot.classList.toggle(
            "missing",
            !installed
        );

        const status = storageSlot.querySelector(
            ".pc-slot-heading span"
        );

        if (status) {
            status.textContent = installed
                ? "INSTALLED"
                : "NOT INSTALLED";
        }
    }

    setText(
        el.storageSlotName,
        storage.name
    );

    setText(
        el.storageSlotMultiplier,
        `×${multiplier.toFixed(2)} RAM CAPACITY`
    );

    // COMPUTER STATUS

    if (isRamFull()) {
        setText(
            el.computerStatusMessage,
            "RAM заполнена. Купи новую память или потрать CODE."
        );
    } else {
        setText(
            el.computerStatusMessage,
            "Компьютер работает нормально. Свободное место есть."
        );
    }

    // RAM SHOP

    setText(
        el.ramShopLevel,
        `LEVEL ${ram.level}/${MAX_RAM_LEVEL}`
    );

    setText(
        el.ramShopCurrent,
        `${formatNumber(capacity)} CODE`
    );

    setText(
        el.ramShopNext,
        nextRam
            ? `${formatNumber(roundNumber(nextRam.capacity * multiplier))} CODE`
            : "MAX"
    );

    setText(
        el.ramShopCost,
        nextRam
            ? `${formatNumber(nextRam.cost)} CODE`
            : "MAX"
    );

    if (el.buyRamUpgrade) {
        if (nextRam) {
            el.buyRamUpgrade.hidden = false;

            el.buyRamUpgrade.textContent =
                `УЛУЧШИТЬ RAM — ${formatNumber(nextRam.cost)} CODE`;

            el.buyRamUpgrade.disabled =
                getWalletBalance() < nextRam.cost;

        } else {
            el.buyRamUpgrade.textContent =
                "МАКСИМАЛЬНЫЙ УРОВЕНЬ";

            el.buyRamUpgrade.disabled = true;
        }
    }

    if (el.ramShopMessage) {
        if (!nextRam) {
            el.ramShopMessage.textContent =
                "Достигнут максимальный уровень RAM.";

        } else if (getWalletBalance() < nextRam.cost) {
            el.ramShopMessage.textContent =
                `Не хватает ${formatNumber(nextRam.cost - getWalletBalance())} CODE.`;

        } else {
            el.ramShopMessage.textContent =
                "Улучшение RAM доступно для покупки.";
        }
    }

    // STORAGE SHOP

    setText(
        el.storageShopLevel,
        getStorageLevel() === 0
            ? "NOT INSTALLED"
            : `LEVEL ${getStorageLevel()}/${MAX_STORAGE_LEVEL}`
    );

    setText(
        el.storageShopCurrent,
        storage.name
    );

    setText(
        el.storageShopNext,
        nextStorage
            ? `${nextStorage.name} ×${nextStorage.multiplier.toFixed(2)}`
            : "MAX"
    );

    setText(
        el.storageShopMultiplier,
        `×${multiplier.toFixed(2)}`
    );

    setText(
        el.storageShopCost,
        nextStorage
            ? `${formatNumber(nextStorage.cost)} CODE`
            : "MAX"
    );

    if (el.storageUpgradeButton) {
        if (nextStorage) {
            el.storageUpgradeButton.textContent =
                `${getStorageLevel() === 0 ? "INSTALL" : "UPGRADE"} ${nextStorage.name} — ${formatNumber(nextStorage.cost)} CODE`;

            el.storageUpgradeButton.disabled =
                getWalletBalance() < nextStorage.cost;

        } else {
            el.storageUpgradeButton.textContent =
                "MAXIMUM STORAGE LEVEL";

            el.storageUpgradeButton.disabled = true;
        }
    }

    if (el.storageShopMessage) {
        if (!nextStorage) {
            el.storageShopMessage.textContent =
                "Maximum storage level reached.";

        } else if (getWalletBalance() < nextStorage.cost) {
            el.storageShopMessage.textContent =
                `Not enough CODE. Missing ${formatNumber(nextStorage.cost - getWalletBalance())}.`;

        } else {
            el.storageShopMessage.textContent =
                "Storage upgrade available.";
        }
    }

    // MOTHERBOARD SHOP
    const nextMotherboard = getNextComponentLevel(MOTHERBOARD_LEVELS, getMotherboardLevel());
    const motherboardData = getMotherboardData();

    setText(
        el.motherboardLevel,
        motherboardData ? `LEVEL ${getMotherboardLevel()}/${MAX_MOTHERBOARD_LEVEL}` : "NOT INSTALLED"
    );

    setText(
        el.motherboardCost,
        nextMotherboard ? `${formatNumber(nextMotherboard.cost)} CODE` : "MAX"
    );
    setText($("motherboard-shop-name"), nextMotherboard ? nextMotherboard.name : "MAX LEVEL REACHED");
    setText(
        $("motherboard-shop-effect"),
        nextMotherboard
            ? `Income ×${nextMotherboard.incomeMultiplier.toFixed(2)} · CPU load ×${nextMotherboard.cpuLoadMultiplier.toFixed(2)}`
            : "Maximum motherboard performance"
    );

    if (el.buyMotherboard) {
        el.buyMotherboard.disabled = !nextMotherboard || getWalletBalance() < nextMotherboard.cost;
        el.buyMotherboard.textContent = !nextMotherboard
            ? "MAXIMUM MOTHERBOARD LEVEL"
            : `${motherboardData ? "UPGRADE" : "INSTALL"} ${nextMotherboard.name} — ${formatNumber(nextMotherboard.cost)} CODE`;
    }

    if (el.motherboardShopMessage) {
        if (!nextMotherboard) {
            el.motherboardShopMessage.textContent = "Maximum motherboard level reached.";
        } else if (getWalletBalance() < nextMotherboard.cost) {
            el.motherboardShopMessage.textContent = `Not enough CODE. Missing ${formatNumber(nextMotherboard.cost - getWalletBalance())}.`;
        } else {
            el.motherboardShopMessage.textContent = "Upgrade the motherboard to unlock stronger CPUs, GPUs and cooling systems.";
        }
    }

    // CPU SHOP
    const nextCpu = getNextComponentLevel(CPU_LEVELS, getCpuLevel());
    const cpuData = getCpuData();
    const cpuRequirementMet = nextCpu && getMotherboardLevel() >= nextCpu.motherboardRequirement;

    setText(
        el.cpuLevel,
        cpuData ? `LEVEL ${getCpuLevel()}/${MAX_CPU_LEVEL}` : hasMotherboard() ? "READY" : "LOCKED"
    );
    setText(el.cpuShopName, nextCpu ? nextCpu.name : "MAX LEVEL REACHED");
    setText(el.cpuCost, nextCpu ? `${formatNumber(nextCpu.cost)} CODE` : "MAX");
    setText(
        $("cpu-shop-effect"),
        nextCpu
            ? `Income ×${nextCpu.incomeMultiplier.toFixed(2)} · CPU load ×${nextCpu.loadMultiplier.toFixed(2)} · heat ×${nextCpu.heatMultiplier.toFixed(2)}`
            : "Maximum CPU performance"
    );

    if (el.buyCpu) {
        el.buyCpu.disabled = !nextCpu || !cpuRequirementMet || getWalletBalance() < nextCpu.cost;
        el.buyCpu.textContent = !nextCpu
            ? "MAXIMUM CPU LEVEL"
            : `${cpuData ? "UPGRADE" : "INSTALL"} ${nextCpu.name} — ${formatNumber(nextCpu.cost)} CODE`;
    }

    if (el.cpuShopMessage) {
        if (!nextCpu) {
            el.cpuShopMessage.textContent = "Maximum CPU level reached.";
        } else if (!cpuRequirementMet) {
            el.cpuShopMessage.textContent = `Requires motherboard level ${nextCpu.motherboardRequirement}.`;
        } else if (getWalletBalance() < nextCpu.cost) {
            el.cpuShopMessage.textContent = `Not enough CODE. Missing ${formatNumber(nextCpu.cost - getWalletBalance())}.`;
        } else {
            el.cpuShopMessage.textContent = "CPU upgrade available. Better processors earn more and reduce system load and heat.";
        }
    }

    // GPU SLOT AND SHOP
    const gpuSlot = $("pc-gpu");
    const gpuInstalled = hasGpu();
    const gpuData = getGpuData();
    const nextGpu = getNextComponentLevel(GPU_LEVELS, getGpuLevel());
    const gpuRequirementMet = nextGpu && getMotherboardLevel() >= nextGpu.motherboardRequirement;

    if (gpuSlot) {
        gpuSlot.classList.toggle("installed", gpuInstalled);
        gpuSlot.classList.toggle("missing", !gpuInstalled);

        const status = gpuSlot.querySelector(".pc-slot-heading span");
        if (status) {
            status.textContent = gpuInstalled ? `LEVEL ${getGpuLevel()}/${MAX_GPU_LEVEL}` : "NOT INSTALLED";
        }

        const description = gpuSlot.querySelector("p");
        if (description) {
            description.textContent = gpuInstalled
                ? `${gpuData.name} — ×${gpuData.incomeMultiplier.toFixed(2)} INCOME`
                : hasCpu() ? "GPU SLOT READY" : "Requires motherboard and CPU";
        }
    }

    setText(el.gpuLevel, gpuData ? `LEVEL ${getGpuLevel()}/${MAX_GPU_LEVEL}` : hasCpu() ? "READY" : "LOCKED");
    setText($("gpu-shop-name"), nextGpu ? nextGpu.name : "MAX LEVEL REACHED");
    setText(el.gpuCost, nextGpu ? `${formatNumber(nextGpu.cost)} CODE` : "MAX");
    setText($("gpu-shop-effect"), nextGpu ? `×${nextGpu.incomeMultiplier.toFixed(2)} total income` : "Maximum GPU performance");

    if (el.buyGpu) {
        el.buyGpu.disabled = !nextGpu || !hasCpu() || !gpuRequirementMet || getWalletBalance() < nextGpu.cost;
        el.buyGpu.textContent = !nextGpu
            ? "MAXIMUM GPU LEVEL"
            : `${gpuData ? "UPGRADE" : "INSTALL"} ${nextGpu.name} — ${formatNumber(nextGpu.cost)} CODE`;
    }

    if (el.gpuShopMessage) {
        if (!hasCpu()) {
            el.gpuShopMessage.textContent = "LOCKED: install the motherboard and CPU first.";
        } else if (!nextGpu) {
            el.gpuShopMessage.textContent = "Maximum GPU level reached.";
        } else if (!gpuRequirementMet) {
            el.gpuShopMessage.textContent = `Requires motherboard level ${nextGpu.motherboardRequirement}.`;
        } else if (getWalletBalance() < nextGpu.cost) {
            el.gpuShopMessage.textContent = `Not enough CODE. Missing ${formatNumber(nextGpu.cost - getWalletBalance())}.`;
        } else {
            el.gpuShopMessage.textContent = "GPU upgrade available. The multiplier applies to all CODE income.";
        }
    }

    // COOLING SLOT AND SHOP
    const coolingSlot = $("pc-cooling");
    const coolingInstalled = hasCooling();
    const coolingData = getCoolingData();
    const nextCooling = getNextComponentLevel(COOLING_LEVELS, getCoolingLevel());
    const coolingRequirementMet = nextCooling && getMotherboardLevel() >= nextCooling.motherboardRequirement;

    if (coolingSlot) {
        coolingSlot.classList.toggle("installed", coolingInstalled);
        coolingSlot.classList.toggle("missing", !coolingInstalled);

        const status = coolingSlot.querySelector(".pc-slot-heading span");
        if (status) {
            status.textContent = coolingInstalled ? `LEVEL ${getCoolingLevel()}/${MAX_COOLING_LEVEL}` : "NOT INSTALLED";
        }

        const description = coolingSlot.querySelector("p");
        if (description) {
            description.textContent = coolingInstalled
                ? coolingData.name + " — ACTIVE"
                : hasCpu() ? "Cooling slot ready" : "Requires motherboard and CPU";
        }
    }

    setText(el.coolingLevel, coolingData ? `LEVEL ${getCoolingLevel()}/${MAX_COOLING_LEVEL}` : hasCpu() ? "READY" : "LOCKED");
    setText($("cooling-shop-name"), nextCooling ? nextCooling.name : "MAX LEVEL REACHED");
    setText(el.coolingCost, nextCooling ? `${formatNumber(nextCooling.cost)} CODE` : "MAX");
    setText(
        $("cooling-shop-effect"),
        nextCooling ? `-${Math.round((1 - nextCooling.heatGainMultiplier) * 100)}% heat · ${nextCooling.coolingRate}°C/sec` : "Maximum cooling performance"
    );

    if (el.buyCooling) {
        el.buyCooling.disabled = !nextCooling || !hasCpu() || !coolingRequirementMet || getWalletBalance() < nextCooling.cost;
        el.buyCooling.textContent = !nextCooling
            ? "MAXIMUM COOLING LEVEL"
            : `${coolingData ? "UPGRADE" : "INSTALL"} ${nextCooling.name} — ${formatNumber(nextCooling.cost)} CODE`;
    }

    if (el.coolingShopMessage) {
        if (!hasCpu()) {
            el.coolingShopMessage.textContent = "LOCKED: install the motherboard and CPU first.";
        } else if (!nextCooling) {
            el.coolingShopMessage.textContent = "Maximum cooling level reached.";
        } else if (!coolingRequirementMet) {
            el.coolingShopMessage.textContent = `Requires motherboard level ${nextCooling.motherboardRequirement}.`;
        } else if (getWalletBalance() < nextCooling.cost) {
            el.coolingShopMessage.textContent = `Not enough CODE. Missing ${formatNumber(nextCooling.cost - getWalletBalance())}.`;
        } else {
            el.coolingShopMessage.textContent = `Upgrade available. Turbo removes ${nextCooling.activeReduction}°C and lasts ${nextCooling.activeDuration / 1000} seconds.`;
        }
    }

}


// ============================================
// 14. CPU — ОТОБРАЖЕНИЕ
// ============================================

function renderCpu() {
    if (!state) return;

    const cpuInstalled = hasCpu();
    const load = cpuInstalled
        ? Math.min(100, Math.max(0, Number(state.cpuLoad) || 0))
        : 0;

    const percentage = Math.round(load);

    setText(
        el.cpuUsage,
        cpuInstalled ? `${percentage}%` : "OFF"
    );

    if (el.cpuLoadFill) {
        el.cpuLoadFill.style.width = `${percentage}%`;

        const bar = el.cpuLoadFill.parentElement;

        if (bar) {
            if (!cpuInstalled) {
                el.cpuLoadFill.style.background =
                    "linear-gradient(90deg, #66716a, #9aa39b)";
                bar.style.boxShadow = "none";

            } else if (percentage >= CPU_VIRUS_THRESHOLD) {
                el.cpuLoadFill.style.background =
                    "linear-gradient(90deg, #d52d3a, #ff858b)";
                bar.style.boxShadow =
                    "0 0 15px rgba(255,65,75,.3)";

            } else if (percentage >= 60) {
                el.cpuLoadFill.style.background =
                    "linear-gradient(90deg, #d6a52e, #ffe179)";
                bar.style.boxShadow =
                    "0 0 12px rgba(255,215,100,.3)";

            } else {
                el.cpuLoadFill.style.background =
                    "linear-gradient(90deg, #31b95e, #9affb4)";
                bar.style.boxShadow = "none";
            }
        }
    }

    const cpuSlot = $("pc-cpu");

    if (cpuSlot) {
        cpuSlot.classList.toggle("installed", cpuInstalled);
        cpuSlot.classList.toggle("missing", !cpuInstalled);
        cpuSlot.classList.toggle("cpu-overloaded", virusActive);

        const status = cpuSlot.querySelector(
            ".pc-slot-heading span"
        );

        if (status) {
            status.textContent = cpuInstalled
                ? `LEVEL ${getCpuLevel()}/${MAX_CPU_LEVEL}`
                : "NOT INSTALLED";
        }
    }

    if (!cpuInstalled) {
        setText(
            el.cpuStatusMessage,
            hasMotherboard()
                ? "Установи CPU через COMPONENT SHOP, чтобы включить монитор загрузки."
                : "Сначала установи MOTHERBOARD, затем CPU."
        );

    } else if (virusActive) {
        setText(
            el.cpuStatusMessage,
            "ВНИМАНИЕ! В CPU ОБНАРУЖЕН ВИРУС! Открой MY COMPUTER и нажми на процессор 3 раза."
        );

    } else if (percentage >= 60) {
        setText(
            el.cpuStatusMessage,
            "Высокая загрузка CPU. При 85% будет запущен вирус!"
        );

    } else {
        setText(
            el.cpuStatusMessage,
            "CPU работает нормально."
        );
    }

    updateVirusProgress();
}


// ============================================
// 14.1. ТЕМПЕРАТУРА И ПЕРЕГРЕВ
// ============================================

function renderTemperature() {
    if (!state) return;

    const temperature = hasCpu()
        ? Math.min(MAX_TEMPERATURE, Math.max(MIN_TEMPERATURE, Number(state.temperature) || STARTING_TEMPERATURE))
        : MIN_TEMPERATURE;

    const percentage = Math.round(temperature);

    setText(el.temperatureValue, `${percentage}°C`);

    if (el.temperatureFill) {
        el.temperatureFill.style.width = `${percentage}%`;

        if (temperature >= TEMPERATURE_CRITICAL) {
            el.temperatureFill.style.background =
                "linear-gradient(90deg, #a92531, #ff626b)";
        } else if (temperature >= TEMPERATURE_HOT) {
            el.temperatureFill.style.background =
                "linear-gradient(90deg, #c87927, #ffb45c)";
        } else if (temperature >= TEMPERATURE_WARM) {
            el.temperatureFill.style.background =
                "linear-gradient(90deg, #bba343, #ffe17b)";
        } else {
            el.temperatureFill.style.background =
                "linear-gradient(90deg, #42895a, #9bd5a9)";
        }
    }

    const temperaturePanel = $("temperature-panel");
    if (temperaturePanel) {
        temperaturePanel.classList.toggle("is-warm", temperature >= TEMPERATURE_WARM);
        temperaturePanel.classList.toggle("is-hot", temperature >= TEMPERATURE_HOT);
        temperaturePanel.classList.toggle("is-critical", temperature >= TEMPERATURE_CRITICAL);
    }

    if (!hasCpu()) {
        setText(el.temperatureStatusMessage, "Установи CPU, чтобы включить монитор температуры.");
    } else if (temperature >= TEMPERATURE_CRITICAL) {
        setText(el.temperatureStatusMessage, "CRITICAL: перегрев! Доход снижен на 50%. Срочно охлади компьютер.");
    } else if (temperature >= TEMPERATURE_HOT) {
        setText(el.temperatureStatusMessage, "ВЫСОКАЯ ТЕМПЕРАТУРА: доход снижен на 30%.");
    } else if (temperature >= TEMPERATURE_WARM) {
        setText(el.temperatureStatusMessage, "Компьютер нагревается. Доход снижен на 10%.");
    } else {
        setText(el.temperatureStatusMessage, "Температура в норме. Производительность не снижена.");
    }

    if (el.activateCooling) {
        const installed = hasCooling();
        el.activateCooling.hidden = !installed;

        if (!installed) {
            el.activateCooling.disabled = true;
            el.activateCooling.textContent = "INSTALL COOLING TO UNLOCK";
        } else {
            const now = Date.now();
            const boostRemaining = (Number(state.coolingBoostEndsAt) || 0) - now;
            const cooldownRemaining = (Number(state.coolingCooldownEndsAt) || 0) - now;

            const coolingData = getCoolingData();
            if (boostRemaining > 0) {
                el.activateCooling.textContent =
                    `TURBO COOLING ACTIVE — ${Math.ceil(boostRemaining / 1000)}s`;
                el.activateCooling.disabled = true;
            } else if (cooldownRemaining > 0) {
                el.activateCooling.textContent =
                    `COOLING COOLDOWN — ${Math.ceil(cooldownRemaining / 1000)}s`;
                el.activateCooling.disabled = true;
            } else {
                el.activateCooling.textContent = `ACTIVATE TURBO COOLING —${coolingData.activeReduction}°C`;
                el.activateCooling.disabled = false;
            }
        }
    }
}


// ============================================
// 14.2. ДОБАВЛЕНИЕ И УБЫВАНИЕ ТЕПЛА
// ============================================

function addHeat(amount) {
    if (!state || !hasCpu() || amount <= 0) return;

    const previousTemperature = Number(state.temperature) || STARTING_TEMPERATURE;
    const heatMultiplier = getCpuHeatMultiplier() * getCoolingHeatGainMultiplier();

    state.temperature = Math.min(
        MAX_TEMPERATURE,
        Math.max(MIN_TEMPERATURE, previousTemperature + amount * heatMultiplier)
    );

    if (previousTemperature < TEMPERATURE_WARM && state.temperature >= TEMPERATURE_WARM) {
        showMessage("PC WARMING UP — температура достигла 70°C.");
    } else if (previousTemperature < TEMPERATURE_HOT && state.temperature >= TEMPERATURE_HOT) {
        showMessage("WARNING: HIGH TEMPERATURE — доход снижен на 30%!");
    } else if (previousTemperature < TEMPERATURE_CRITICAL && state.temperature >= TEMPERATURE_CRITICAL) {
        showMessage("CRITICAL OVERHEATING — доход снижен вдвое!");
        playErrorSound();
    }
}

function updateTemperature(elapsedMilliseconds) {
    if (!state || !hasCpu()) {
        if (state) state.temperature = MIN_TEMPERATURE;
        return;
    }

    const now = Date.now();
    const coolingRate = hasCooling()
        ? getCoolingData().coolingRate
        : HEAT_COOLING_PER_SECOND;

    const boostActive =
        (Number(state.coolingBoostEndsAt) || 0) > now;

    const effectiveCoolingRate = boostActive
        ? coolingRate * ACTIVE_COOLING_MULTIPLIER
        : coolingRate;

    const coolingAmount =
        effectiveCoolingRate * (elapsedMilliseconds / 1000);

    state.temperature = Math.max(
        MIN_TEMPERATURE,
        roundNumber((Number(state.temperature) || STARTING_TEMPERATURE) - coolingAmount)
    );
}


// ============================================
// 15. LOCAL STORAGE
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
        "rewardBank",
        "totalEarned",
        "weeklyEarned",
        "clickPower",
        "cpuLoad",
        "temperature",
        "coolingBoostEndsAt",
        "coolingCooldownEndsAt"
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

    fresh.rewardBank = Math.max(0, Number(fresh.rewardBank) || 0);

    if (
        saved.lastWeeklyReward &&
        typeof saved.lastWeeklyReward === "object" &&
        Number.isFinite(Number(saved.lastWeeklyReward.amount)) &&
        Number(saved.lastWeeklyReward.amount) >= 0
    ) {
        fresh.lastWeeklyReward = {
            week: String(saved.lastWeeklyReward.week || ""),
            place: Math.max(1, Math.min(3, Number(saved.lastWeeklyReward.place) || 1)),
            amount: Number(saved.lastWeeklyReward.amount),
            paid: saved.lastWeeklyReward.paid === true,
            notified: saved.lastWeeklyReward.notified === true
        };
    }

    fresh.cpuLoad = Math.min(
        100,
        Math.max(0, fresh.cpuLoad)
    );

    if (
        Number.isInteger(saved.nextUpgradeIndex) &&
        saved.nextUpgradeIndex >= 0 &&
        saved.nextUpgradeIndex <= UPGRADES.length
    ) {
        fresh.nextUpgradeIndex = saved.nextUpgradeIndex;
    }

    const booleanFields = [
        "autoGeneratorPurchased",
        "autoGeneratorActive"
    ];

    for (const field of booleanFields) {
        fresh[field] = saved[field] === true;
    }

    fresh.autoGeneratorActive =
        fresh.autoGeneratorPurchased &&
        fresh.autoGeneratorActive;

    const readSavedHardwareLevel = (field, legacyFlag, maxLevel) => {
        const value = saved[field];
        if (Number.isInteger(value) && value >= 0) {
            return Math.min(maxLevel, value);
        }
        return saved[legacyFlag] === true ? 1 : 0;
    };

    // Migrate 1.0.1 / 1.0.2 boolean hardware saves to tier 1.
    fresh.motherboardLevel = readSavedHardwareLevel("motherboardLevel", "motherboardInstalled", MAX_MOTHERBOARD_LEVEL);
    fresh.cpuLevel = readSavedHardwareLevel("cpuLevel", "cpuInstalled", MAX_CPU_LEVEL);
    fresh.gpuLevel = readSavedHardwareLevel("gpuLevel", "gpuInstalled", MAX_GPU_LEVEL);
    fresh.coolingLevel = readSavedHardwareLevel("coolingLevel", "coolingInstalled", MAX_COOLING_LEVEL);

    fresh.motherboardInstalled = fresh.motherboardLevel > 0;
    fresh.cpuInstalled = fresh.motherboardInstalled && fresh.cpuLevel > 0;
    fresh.gpuInstalled = fresh.cpuInstalled && fresh.gpuLevel > 0;
    fresh.coolingInstalled = fresh.cpuInstalled && fresh.coolingLevel > 0;

    if (!fresh.cpuInstalled) {
        fresh.cpuLevel = 0;
        fresh.cpuLoad = 0;
        fresh.gpuLevel = 0;
        fresh.coolingLevel = 0;
        fresh.gpuInstalled = false;
        fresh.coolingInstalled = false;
        fresh.temperature = MIN_TEMPERATURE;
        fresh.coolingBoostEndsAt = null;
        fresh.coolingCooldownEndsAt = null;
    } else {
        fresh.temperature = Math.min(
            MAX_TEMPERATURE,
            Math.max(MIN_TEMPERATURE, Number(fresh.temperature) || STARTING_TEMPERATURE)
        );
    }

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

    // RAM

    if (
        Number.isInteger(saved.ramLevel) &&
        saved.ramLevel >= 1
    ) {
        fresh.ramLevel = Math.min(
            saved.ramLevel,
            MAX_RAM_LEVEL
        );
    } else {
        fresh.ramLevel = 1;
    }

    // STORAGE

    if (
        Number.isInteger(saved.storageLevel) &&
        saved.storageLevel >= 0
    ) {
        fresh.storageLevel = Math.min(
            saved.storageLevel,
            MAX_STORAGE_LEVEL
        );
    } else {
        fresh.storageLevel = 0;
    }

    // Старые поля Auto Clicker намеренно не загружаются.

    return fresh;
}


// ============================================
// 16. ХЕШИРОВАНИЕ ПАРОЛЕЙ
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
// 17. ЦЕНЫ ЗЕЛИЙ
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
// 18. AUDIO SETTINGS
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
// 19. AUDIO CONTEXT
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
// 20. MUSIC NOTES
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
// 21. AMBIENT MUSIC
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
// 22. ЗВУКОВЫЕ ЭФФЕКТЫ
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
// 23. ЗВУК КЛИКА
// ============================================

function playTypingSound() {
    if (!audioSettings.enabled) return;

    lastTypingSoundAt = performance.now();

    playNoiseClick({
        duration: 0.018 + Math.random() * 0.012,
        volume: 0.085,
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
        volume: 0.018,
        channel: "typing"
    });
}


// ============================================
// 24. ЗВУКИ ИНТЕРФЕЙСА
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
// 25. ЗВУКИ КНОПОК
// ============================================

function playButtonSound(id) {
    const buttonSounds = {
        "open-shop": [523, 659],
        "open-leaderboard": [587, 784],
        "open-settings": [659, 784],
        "open-branches": [784, 988],

        "open-computer": [392, 587],
        "open-parts-shop": [440, 659],

        "close-shop": [440, 392],
        "close-leaderboard": [494, 392],
        "close-settings": [523, 392],
        "close-branches": [587, 440],

        "close-computer": [494, 392],
        "close-parts-shop": [494, 392],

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
// 26. УПРАВЛЕНИЕ ЗВУКОМ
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

    playTypingSound();

    setTimeout(() => playTypingSound(), 100);
    setTimeout(() => playTypingSound(), 190);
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
// 27. АВТОРИЗАЦИЯ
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
// 28. ГОСТЕВОЙ ВХОД
// ============================================

el.guestLoginButton.addEventListener("click", () => {
    el.authMessage.textContent = "";

    el.loginForm.reset();
    el.registerForm.reset();

    startSession(GUEST_USER_KEY);
});


// ============================================
// 29. РЕГИСТРАЦИЯ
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
// 30. ВХОД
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
// 31. ЗАПУСК СЕССИИ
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
    el.virusTarget.hidden = true;

    generatorAccumulator = 0;
    lastManualClick = 0;

    virusActive = false;
    virusHits = 0;

    ramFullMessageShown = false;

    renderTerminal();
    createAutoScreenStream();

    startGameLoops();
    render();

    // Если CPU сохранился перегруженным,
    // событие вируса запускается снова.
    checkCpuVirus();

    notifyWeeklyRewardIfNeeded();
    saveGame();
}


// ============================================
// 32. ВЫХОД ИЗ АККАУНТА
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
    el.virusTarget.hidden = true;

    el.loginForm.reset();
    el.registerForm.reset();

    showAuthMode("login");

    el.authMessage.textContent =
        "Сессия завершена.";
}

el.logoutButton.addEventListener("click", logout);


// ============================================
// 33. ЗАРАБОТОК И ПОКУПКА
// ============================================

function getWalletBalance() {
    if (!state) return 0;

    return roundNumber(
        Math.max(0, Number(state.balance) || 0) +
        Math.max(0, Number(state.rewardBank) || 0)
    );
}

function earn(amount, addDigit = false) {
    if (!state || amount <= 0) return 0;

    // GPU boosts production; high temperature reduces it.
    const adjustedAmount = amount *
        getMotherboardIncomeMultiplier() *
        getCpuIncomeMultiplier() *
        getGpuIncomeMultiplier() *
        getTemperatureIncomeMultiplier();

    const freeSpace = getRamFree();

    if (freeSpace <= 0) {
        return 0;
    }

    const actualAmount = roundNumber(
        Math.min(adjustedAmount, freeSpace)
    );

    if (actualAmount <= 0) {
        return 0;
    }

    state.balance = roundNumber(
        state.balance + actualAmount
    );

    state.totalEarned = roundNumber(
        state.totalEarned + actualAmount
    );

    state.weeklyEarned = roundNumber(
        state.weeklyEarned + actualAmount
    );

    if (addDigit) {
        addTerminalDigit();
    }

    return actualAmount;
}

function spend(amount) {
    const cost = Number(amount);

    if (!state || !Number.isFinite(cost) || cost < 0 || getWalletBalance() < cost) {
        return false;
    }

    // Spend RAM-stored CODE first so purchases free RAM capacity.
    const fromRam = Math.min(Number(state.balance) || 0, cost);
    state.balance = roundNumber((Number(state.balance) || 0) - fromRam);

    const remaining = roundNumber(cost - fromRam);
    if (remaining > 0) {
        state.rewardBank = roundNumber(
            Math.max(0, (Number(state.rewardBank) || 0) - remaining)
        );
    }

    ramFullMessageShown = false;

    return true;
}


// ============================================
// 34. МНОЖИТЕЛИ И ЗЕЛЬЯ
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
// 35. DIGITAL SCREEN — ТЕКУЩИЙ ДОХОД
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
// 36. ДЕРЕВО ПРОКАЧКИ — СОЗДАНИЕ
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
// 37. ОБНОВЛЕНИЕ ДЕРЕВА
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
// 38. ПОКУПКА УЗЛА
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

    if (!isFree && getWalletBalance() < cost) {
        showMessage(
            `Не хватает ${formatNumber(cost - getWalletBalance())} строк кода.`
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
            `Ветка полностью прокачана! Теперь доступен сброс за ${formatNumber(BRANCH_RESET_COST)} CODE.`
        );
    }

    return true;
}


// ============================================
// 39. СБРОС ДЕРЕВА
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
// 40. ИНФОРМАЦИЯ О ДЕРЕВЕ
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
        getWalletBalance() < BRANCH_RESET_COST;

    if (maxReached) {
        el.branchResetButton.textContent =
            `СБРОСИТЬ ДЕРЕВО — ${formatNumber(BRANCH_RESET_COST)}`;

        el.branchResetNote.textContent =
            `Сброс стоит ${formatNumber(BRANCH_RESET_COST)} строк кода. Сбросится только дерево навыков. Баланс, магазин, зелья, Digital Screen и остальной прогресс сохранятся. После сброса первые 3 узла будут бесплатными.`;
    }
}


// ============================================
// 41. ТЕРМИНАЛ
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
// 42. ВИЗУАЛ DIGITAL SCREEN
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
// 43. ЭФФЕКТ КЛИКА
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
// 44. CPU — ЗАГРУЗКА
// ============================================

function addCpuLoad(amount) {
    if (!state || !hasCpu() || virusActive || amount <= 0) return;

    const effectiveLoad = amount * getCpuLoadMultiplier();

    state.cpuLoad = Math.min(
        100,
        roundNumber(state.cpuLoad + effectiveLoad)
    );

    renderCpu();

    if (state.cpuLoad >= CPU_VIRUS_THRESHOLD) {
        startVirusEvent();
    }
}

function updateCpuLoad(elapsedMilliseconds) {
    if (!state || !hasCpu() || virusActive) return;

    const decay =
        CPU_LOAD_DECAY_PER_SECOND *
        (elapsedMilliseconds / 1000);

    state.cpuLoad = Math.max(
        0,
        roundNumber(state.cpuLoad - decay)
    );

    renderCpu();
}

function checkCpuVirus() {
    if (
        !state ||
        !hasCpu() ||
        virusActive ||
        state.cpuLoad < CPU_VIRUS_THRESHOLD
    ) {
        return false;
    }

    startVirusEvent();

    return true;
}


// ============================================
// 45. VIRUS EVENT
// ============================================

function clearVirusTimers() {
    if (virusTimer !== null) {
        clearTimeout(virusTimer);
        virusTimer = null;
    }
}

function updateVirusProgress() {
    setText(
        el.virusProgress,
        `Удаление вируса: ${virusHits}/${VIRUS_HITS_REQUIRED}`
    );

    setText(
        el.virusTarget,
        `REMOVE VIRUS ${virusHits}/${VIRUS_HITS_REQUIRED}`
    );
}

function startVirusEvent() {
    if (virusActive || !state || !hasCpu()) return;

    virusActive = true;

    virusHits = 0;

    state.cpuLoad = 100;

    el.virusOverlay.hidden = false;
    el.virusTarget.hidden = false;

    updateVirusProgress();

    startVirusAlarm();

    render();
    saveGame();

    showMessage(
        "CPU OVERLOAD! Открой MY COMPUTER и удали вирус!"
    );

    clearVirusTimers();

    virusTimer = setTimeout(() => {
        failVirusEvent();
    }, VIRUS_REPAIR_TIME);
}

function handleVirusTargetClick() {
    if (!virusActive) return;

    virusHits++;

    playVirusTargetSound();

    updateVirusProgress();

    if (virusHits >= VIRUS_HITS_REQUIRED) {
        completeVirusEvent();
        return;
    }

    render();
}

function completeVirusEvent() {
    clearVirusTimers();
    stopVirusAlarm();

    virusActive = false;

    state.cpuLoad = CPU_AFTER_VIRUS;

    el.virusTarget.hidden = true;
    el.virusOverlay.hidden = true;

    render();
    saveGame();

    showMessage(
        "VIRUS REMOVED — SYSTEM RESTORED!"
    );
}

function failVirusEvent() {
    clearVirusTimers();
    stopVirusAlarm();

    if (!virusActive || !state) return;

    const loss = roundNumber(
        getWalletBalance() * VIRUS_PENALTY
    );

    spend(loss);

    virusActive = false;

    state.cpuLoad = CPU_AFTER_VIRUS;

    el.virusTarget.hidden = true;
    el.virusOverlay.hidden = true;

    render();
    saveGame();

    playErrorSound();

    showMessage(
        `SYSTEM FAILURE — потеряно ${formatNumber(loss)} CODE.`
    );
}

el.virusTarget.addEventListener(
    "click",
    handleVirusTargetClick
);


// ============================================
// 46. РУЧНОЙ КЛИК
// ============================================

function performGameClick() {
    if (!state || virusActive) return false;

    const earned = roundNumber(
        state.clickPower * getClickMultiplier()
    );

    const actualEarned = earn(earned, true);

    if (actualEarned <= 0) {
        if (!ramFullMessageShown) {
            showMessage(
                "RAM заполнена! Установи новую память или потрать CODE."
            );

            ramFullMessageShown = true;
        }

        return false;
    }

    playTypingSound();

    el.counter.classList.remove("counter-pop");
    void el.counter.offsetWidth;
    el.counter.classList.add("counter-pop");

    el.codeButton.classList.remove("is-pressed");
    void el.codeButton.offsetWidth;
    el.codeButton.classList.add("is-pressed");

    spawnClickFeedback(actualEarned);

    setTimeout(() => {
        el.codeButton.classList.remove("is-pressed");
    }, 130);

    // CPU LOAD and temperature are separate systems.
    addCpuLoad(CPU_LOAD_PER_CLICK);
    addHeat(HEAT_PER_CLICK);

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
// 47. ИГРОВОЙ ЦИКЛ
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

            return;
        }

        const now = Date.now();

        const elapsed = Math.min(
            now - lastLoopTime,
            250
        );

        lastLoopTime = now;

        // CPU LOAD and PC temperature cool down independently.
        updateCpuLoad(elapsed);
        updateTemperature(elapsed);

        if (state.autoGeneratorActive && !virusActive) {
            generatorAccumulator += elapsed;

            while (
                !virusActive &&
                generatorAccumulator >= AUTO_GENERATOR_INTERVAL
            ) {
                generatorAccumulator -= AUTO_GENERATOR_INTERVAL;

                const generatorEarned = earn(getDigitalScreenReward());

                if (generatorEarned > 0) {
                    addHeat(HEAT_PER_GENERATOR_TICK);
                }

                addCpuLoad(
                    CPU_LOAD_PER_GENERATOR_TICK
                );
            }

        } else if (!state.autoGeneratorActive) {
            generatorAccumulator = 0;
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
// 48. ПОКУПКА УЛУЧШЕНИЙ КЛИКА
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
// 49. DIGITAL SCREEN — ПОКУПКА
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
// 50. DIGITAL SCREEN — ПРОКАЧКА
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
// 51. DIGITAL SCREEN — ВКЛЮЧЕНИЕ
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
// 52. DOUBLE CODE — ПОКУПКА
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
// 53. DOUBLE CODE — ИСПОЛЬЗОВАНИЕ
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
// 54. SPEED POTION — ПОКУПКА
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
// 55. SPEED POTION — ИСПОЛЬЗОВАНИЕ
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
// 56. ОБНОВЛЕНИЕ DIGITAL SCREEN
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
        getWalletBalance() < AUTO_GENERATOR_COST;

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
            getWalletBalance() < nextCost;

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
                ? `Система включена. Уровень ${level}/${DIGITAL_SCREEN_MAX_LEVEL}.`
                : "Система выключена. Её можно улучшать даже в выключенном состоянии.";
    }

    el.autoScreen.hidden =
        !state.autoGeneratorActive;
}


// ============================================
// 57. ОБНОВЛЕНИЕ ЗЕЛИЙ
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
        getWalletBalance() < doubleCost;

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
        getWalletBalance() < speedCost;
}


// ============================================
// 58. ОБНОВЛЕНИЕ ИНТЕРФЕЙСА
// ============================================

function render() {
    if (!state) return;

    el.codeCounter.textContent =
        formatNumber(getWalletBalance());

    el.totalEarned.textContent =
        formatNumber(state.totalEarned);

    setText(
        el.rewardBankBalance,
        formatNumber(state.rewardBank || 0)
    );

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
            getWalletBalance() < upgrade.cost;

        el.buyUpgrade.textContent =
            `УЛУЧШИТЬ — ${formatNumber(upgrade.cost)}`;

        el.shopMessage.textContent =
            getWalletBalance() >= upgrade.cost
                ? "Достаточно строк для покупки."
                : `Не хватает ${formatNumber(upgrade.cost - getWalletBalance())} строк кода.`;

    } else {
        el.upgradePreview.textContent =
            "Все улучшения куплены";

        el.upgradeCost.textContent = "—";
        el.buyUpgrade.disabled = true;

        el.shopMessage.textContent =
            "Все доступные улучшения клика куплены.";
    }

    renderDigitalScreen();
    updatePotionUI();
    renderBranches();
    renderComputer();
    renderCpu();
    renderTemperature();
}


// ============================================
// 59. НЕДЕЛЬНЫЙ РЕЙТИНГ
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
// 60. НЕДЕЛЬНЫЕ НАГРАДЫ
// ============================================

function notifyWeeklyRewardIfNeeded() {
    if (!state || !state.lastWeeklyReward || state.lastWeeklyReward.notified) {
        return false;
    }

    const paid = state.lastWeeklyReward;
    state.lastWeeklyReward.notified = true;
    saveGame();
    showMessage(`Недельная награда за место #${paid.place}: +${formatNumber(paid.amount)} CODE зачислено в бонусный кошелёк!`);
    return true;
}

function calculateWeeklyPrize(score, place) {
    const rates = {
        1: { rate: 0.02, minimum: 500, maximum: 5000000, speed: 3, double: 1 },
        2: { rate: 0.01, minimum: 300, maximum: 2500000, speed: 1, double: 1 },
        3: { rate: 0.005, minimum: 150, maximum: 1000000, speed: 1, double: 1 }
    };

    const tier = rates[place];
    if (!tier || score < 1000) return null;

    const amount = Math.min(
        tier.maximum,
        Math.max(tier.minimum, Math.floor(score * tier.rate))
    );

    return {
        amount,
        speed: tier.speed,
        double: tier.double
    };
}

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
        if (player.weeklyEarned < 1000) return;

        const place = index + 1;
        const prize = calculateWeeklyPrize(player.weeklyEarned, place);
        if (!prize) return;

        const saved = readJson(accountSaveKey(player.key), defaultState());
        const alreadyPaid = Boolean(
            saved.lastWeeklyReward &&
            saved.lastWeeklyReward.week === previousWeek &&
            saved.lastWeeklyReward.paid === true
        );

        if (!alreadyPaid) {
            saved.rewardBank = roundNumber(
                Math.max(0, Number(saved.rewardBank) || 0) + prize.amount
            );
            saved.speedPotions = (Number(saved.speedPotions) || 0) + prize.speed;
            saved.doublePotions = (Number(saved.doublePotions) || 0) + prize.double;
            saved.lastWeeklyReward = {
                week: previousWeek,
                place,
                amount: prize.amount,
                paid: true,
                notified: false
            };
        }

        saved.weeklyEarned = 0;

        localStorage.setItem(
            accountSaveKey(player.key),
            JSON.stringify(saved)
        );

        winners.push({
            username: player.username,
            place,
            week: previousWeek,
            score: player.weeklyEarned,
            reward: prize.amount,
            paid: true
        });
    });

    // Reset weekly totals for every account saved on this browser.
    for (const key of Object.keys(accounts)) {
        const saved = readJson(accountSaveKey(key), defaultState());
        saved.weeklyEarned = 0;
        localStorage.setItem(accountSaveKey(key), JSON.stringify(saved));
    }

    const history = readJson(KEYS.winners, []);
    localStorage.setItem(
        KEYS.winners,
        JSON.stringify([...winners, ...history].slice(0, 30))
    );

    localStorage.setItem(KEYS.week, currentWeek);

    if (currentUserKey) {
        state = loadGame(currentUserKey);
    }

    return true;
}


// ============================================
// 61. TOP 100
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
        `Неделя началась: ${getWeekKey()} (UTC). Рейтинг и выплаты работают среди аккаунтов этого браузера.`;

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

            item.textContent = winner.paid
                ? `#${winner.place} ${winner.username} — ${winner.week} · выплачено +${formatNumber(winner.reward || 0)} CODE`
                : `#${winner.place} ${winner.username} — ${winner.week}`;

            el.previousWinners.appendChild(item);
        });
    }

    saveGame();
}


// ============================================
// 62. ОКНА И ПАНЕЛИ
// ============================================

function closeAllPanels() {
    el.shopPanel.hidden = true;
    el.leaderboardPanel.hidden = true;
    el.settingsPanel.hidden = true;
    el.branchesPanel.hidden = true;

    if (el.computerPanel) {
        el.computerPanel.hidden = true;
    }

    if (el.partsShopPanel) {
        el.partsShopPanel.hidden = true;
    }

    el.openShop.setAttribute("aria-expanded", "false");
    el.openSettings.setAttribute("aria-expanded", "false");
    el.openBranches.setAttribute("aria-expanded", "false");

    if (el.openComputer) {
        el.openComputer.setAttribute("aria-expanded", "false");
    }

    if (el.openPartsShop) {
        el.openPartsShop.setAttribute("aria-expanded", "false");
    }
}


// ============================================
// 62.1. ОБЫЧНЫЙ МАГАЗИН
// ============================================

el.openShop.addEventListener("click", () => {
    closeAllPanels();

    el.shopPanel.hidden = false;
    el.openShop.setAttribute("aria-expanded", "true");
});

el.closeShop.addEventListener("click", () => {
    el.shopPanel.hidden = true;
    el.openShop.setAttribute("aria-expanded", "false");
});


// ============================================
// 62.2. НАСТРОЙКИ
// ============================================

el.openSettings.addEventListener("click", () => {
    closeAllPanels();

    el.settingsPanel.hidden = false;
    el.openSettings.setAttribute("aria-expanded", "true");
});

el.closeSettings.addEventListener("click", () => {
    el.settingsPanel.hidden = true;
    el.openSettings.setAttribute("aria-expanded", "false");
});


// ============================================
// 62.3. ДЕРЕВО ПРОКАЧКИ
// ============================================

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


// ============================================
// 62.4. MY COMPUTER
// ============================================

if (el.openComputer) {
    el.openComputer.addEventListener("click", () => {
        closeAllPanels();

        if (!el.computerPanel) return;

        renderComputer();
        renderCpu();

        el.computerPanel.hidden = false;

        el.openComputer.setAttribute(
            "aria-expanded",
            "true"
        );
    });
}

if (el.closeComputer) {
    el.closeComputer.addEventListener("click", () => {
        if (el.computerPanel) {
            el.computerPanel.hidden = true;
        }

        if (el.openComputer) {
            el.openComputer.setAttribute(
                "aria-expanded",
                "false"
            );
        }
    });
}


// ============================================
// 62.5. COMPONENT SHOP
// ============================================

if (el.openPartsShop) {
    el.openPartsShop.addEventListener("click", () => {
        closeAllPanels();

        if (!el.partsShopPanel) return;

        renderComputer();

        el.partsShopPanel.hidden = false;

        el.openPartsShop.setAttribute(
            "aria-expanded",
            "true"
        );
    });
}

if (el.closePartsShop) {
    el.closePartsShop.addEventListener("click", () => {
        if (el.partsShopPanel) {
            el.partsShopPanel.hidden = true;
        }

        if (el.openPartsShop) {
            el.openPartsShop.setAttribute(
                "aria-expanded",
                "false"
            );
        }
    });
}


// ============================================
// 62.6. ПОКУПКА RAM
// ============================================

if (el.buyRamUpgrade) {
    el.buyRamUpgrade.addEventListener(
        "click",
        buyRamUpgrade
    );
}


// ============================================
// 62.7. ПОКУПКА STORAGE
// ============================================

if (el.storageUpgradeButton) {
    el.storageUpgradeButton.addEventListener(
        "click",
        buyStorageUpgrade
    );
}

// ============================================
// 62.8. MOTHERBOARD И CPU
// ============================================

if (el.buyMotherboard) {
    el.buyMotherboard.addEventListener(
        "click",
        buyMotherboard
    );
}

if (el.buyCpu) {
    el.buyCpu.addEventListener(
        "click",
        buyCpu
    );
}

if (el.buyGpu) {
    el.buyGpu.addEventListener(
        "click",
        buyGpu
    );
}

if (el.buyCooling) {
    el.buyCooling.addEventListener(
        "click",
        buyCooling
    );
}

if (el.activateCooling) {
    el.activateCooling.addEventListener(
        "click",
        activateCooling
    );
}


// ============================================
// 62.9. РЕЙТИНГ
// ============================================

el.openLeaderboard.addEventListener("click", () => {
    closeAllPanels();

    renderLeaderboard();

    el.leaderboardPanel.hidden = false;
});

el.closeLeaderboard.addEventListener("click", () => {
    el.leaderboardPanel.hidden = true;
});


// ============================================
// 62.9. ЗАКРЫТИЕ ОКОН
// ============================================

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeAllPanels();
        el.leaderboardPanel.hidden = true;
    }
});


// ============================================
// 63. ПАУЗА И ТАЙМЕРЫ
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
// 64. ИНИЦИАЛИЗАЦИЯ АККАУНТОВ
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
// 65. ПЕРИОДИЧЕСКОЕ СОХРАНЕНИЕ
// ============================================

setInterval(() => {
    if (!currentUserKey || !state) return;

    updateTimers();
    saveGame();

}, 1000);


// ============================================
// 66. ПРОВЕРКА НОВОЙ НЕДЕЛИ
// ============================================

setInterval(() => {
    const changed = checkWeekRollover();

    if (changed && state) {
        render();
        const rewardNotified = notifyWeeklyRewardIfNeeded();
        saveGame();

        if (!rewardNotified) {
            showMessage("Началась новая неделя рейтинга!");
        }
    }

}, 60000);


// ============================================
// 67. ЗВУКИ КНОПОК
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
// 68. ЗАПУСК
// ============================================

removeAutoClickerMarkup();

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
