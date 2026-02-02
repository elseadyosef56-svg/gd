/**
 * YST PRO MAX | CORE ENGINE v3.0
 * Senior Expert Implementation (AI + Haptics + Background Notifs)
 */

const STATE = {
    user: { name: '', firstLaunch: true },
    tasks: [],
    settings: {
        soundEnabled: true,
        aiGreeting: true,
        themeColor: '#4CBCC2',
        cardStyle: 'glass'
    },
    lang: 'en'
};

const DB_KEY = 'YST_PRO_MAX_DB';

const AI_PHRASES = {
    morning: [
        "Good morning! Ready to conquer your goals?",
        "Rise and shine, it's a new opportunity to be better.",
        "Mornings are for champions. Let's start strong.",
        "Your future self will thank you for today's effort."
    ],
    afternoon: [
        "Good afternoon! Keep that momentum going.",
        "Stay focused, you're doing great things.",
        "Halfway through! Let's finish the day victory-style.",
        "Energy check! You've got this."
    ],
    evening: [
        "Good evening. Time to review your wins.",
        "Wind down, but don't lose sight of tomorrow.",
        "Success is built one evening at a time.",
        "Reflect, relax, and prepare for greatness."
    ]
};

const I18N = {
    en: {
        welcomeTitle: "Welcome to Elite",
        welcomeSubtitle: "Elevate your productivity with Apple-level precision. What shall we call you?",
        enterName: "Enter your name",
        taskPlaceholder: "What needs to be done?",
        setDate: "Set Date",
        setTime: "Set Time",
        duration: "Duration (min)",
        priority: "Priority",
        prioMed: "Medium",
        prioHigh: "Urgent",
        prioLow: "Low Key",
        scheduleBtn: "Schedule Mission",
        appPrefs: "App Preferences",
        soundsEngine: "Sounds Engine",
        aiGreetings: "AI Greetings",
        language: "Language",
        resetData: "Reset All Data",
        installPrompt: "Install Elite for faster access",
        installBtnLabel: "Install",
        taskScheduled: "Task Scheduled 🚀",
        taskReminderTitle: "Task Reminder ⏰",
        calendarTitle: "Year Calendar",
        pomodoroTitle: "Focus Session",
        timeline: "Timeline",
        dashboard: "Dashboard",
        identity: "Identity",
        // keys used by current html
        navHome: "Home",
        navCalendar: "Calendar",
        navFocus: "Focus",
        navSettings: "Settings",
        settingsTitle: "App Preferences",
        settingsSounds: "Sounds Engine",
        settingsGreetings: "AI Greetings",
        settingsLanguage: "Language",
        settingsTheme: "Theme Mode",
        resetAll: "Reset All Data",
        taskCreateTitle: "Create New Task",
        taskTitlePlaceholder: "What needs to be done?",
        taskTimeLabel: "Set Time",
        taskPriorityLabel: "Priority",
        priorityMed: "Medium",
        priorityHigh: "Urgent",
        priorityLow: "Low Key",
        taskDateLabel: "Date",
        taskDurationLabel: "Duration",
        taskCreateAction: "Schedule Mission",
        installTitle: "Install Smart Day Planner",
        installDesc: "Get faster access with offline support.",
        installLater: "Later",
        installNow: "Install",
        focusTitle: "Focus Mode",
        focusPhaseWork: "Deep Work",
        focusStart: "Start",
        focusReset: "Reset",
        focusPresets: "Presets"
    },
    ar: {
        welcomeTitle: "مرحبًا بك في Elite",
        welcomeSubtitle: "ارفع إنتاجيتك بدقة احترافية. ما اسمك؟",
        enterName: "اكتب اسمك",
        taskPlaceholder: "ما الذي يجب إنجازه؟",
        setDate: "تاريخ",
        setTime: "الوقت",
        duration: "المدة (دقائق)",
        priority: "الأهمية",
        prioMed: "متوسطة",
        prioHigh: "هامة",
        prioLow: "منخفضة",
        scheduleBtn: "جدولة المهمة",
        appPrefs: "تفضيلات التطبيق",
        soundsEngine: "الأصوات",
        aiGreetings: "تحيات الذكاء",
        language: "اللغة",
        resetData: "إعادة تعيين البيانات",
        installPrompt: "ثبّت Elite للوصول السريع",
        installBtnLabel: "تثبيت",
        taskScheduled: "تم جدولة المهمة 🚀",
        taskReminderTitle: "تذكير بالمهمة ⏰",
        calendarTitle: "تقويم السنة",
        pomodoroTitle: "جلسة تركيز",
        timeline: "الجدول",
        dashboard: "اللوحة",
        identity: "الهوية",
        // keys used by current html
        navHome: "الرئيسية",
        navCalendar: "التقويم",
        navFocus: "التركيز",
        navSettings: "الإعدادات",
        settingsTitle: "تفضيلات التطبيق",
        settingsSounds: "الأصوات",
        settingsGreetings: "تحيات الذكاء",
        settingsLanguage: "اللغة",
        settingsTheme: "مظهر التطبيق",
        resetAll: "إعادة تعيين البيانات",
        taskCreateTitle: "إنشاء مهمة جديدة",
        taskTitlePlaceholder: "ما الذي يجب إنجازه؟",
        taskTimeLabel: "الوقت",
        taskPriorityLabel: "الأولوية",
        priorityMed: "متوسطة",
        priorityHigh: "هامة",
        priorityLow: "منخفضة",
        taskDateLabel: "التاريخ",
        taskDurationLabel: "المدة",
        taskCreateAction: "جدولة المهمة",
        installTitle: "ثبّت Smart Day Planner",
        installDesc: "احصل على وصول أسرع ودعم دون اتصال.",
        installLater: "لاحقًا",
        installNow: "تثبيت",
        focusTitle: "وضع التركيز",
        focusPhaseWork: "عمل عميق",
        focusStart: "ابدأ",
        focusReset: "إعادة",
        focusPresets: "الاعدادات المسبقة"
    }
};

let deferredInstallPrompt = null;

function applyLanguage() {
    const lang = STATE.lang || 'en';
    const dict = I18N[lang] || I18N.en;
    // set dir and font
    document.documentElement.lang = lang;
    document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
    if (lang === 'ar') {
        document.body.style.fontFamily = "'Tajawal', 'Outfit', sans-serif";
    } else {
        document.body.style.fontFamily = "'Outfit', 'Tajawal', sans-serif";
    }

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.innerText = dict[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dict[key]) el.placeholder = dict[key];
    });

    // Update select values
    const langSelect = document.getElementById('langSelect');
    if (langSelect) langSelect.value = lang;

    // Update toggles
    const soundToggle = document.getElementById('soundToggle');
    if (soundToggle) soundToggle.checked = STATE.settings.soundEnabled;
    const aiToggle = document.getElementById('aiToggle');
    if (aiToggle) aiToggle.checked = STATE.settings.aiGreeting;
}

function setLanguage(lang) {
    STATE.lang = lang;
    saveData();
    applyLanguage();
    renderAIHeader();
    renderTasks();
    renderCalendar(new Date().getFullYear());
}

function showNotificationUI(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.innerText = msg;
    t.classList.add('visible');
    setTimeout(() => t.classList.remove('visible'), 3500);
}

function formatDateLocal(dateStr) {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    if (isNaN(d)) return dateStr;
    return d.toLocaleDateString(STATE.lang === 'ar' ? 'ar-SA' : undefined, { month: 'short', day: 'numeric' });
}

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const banner = document.getElementById('installBanner');
    if (banner) banner.style.display = 'flex';
    const installBtn = document.getElementById('installBtn');
    if (installBtn) installBtn.style.display = 'inline-block';
});

function promptInstall() {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    deferredInstallPrompt.userChoice.then(choice => {
        if (choice.outcome === 'accepted') {
            showNotificationUI(I18N[STATE.lang].installBtnLabel + ' ✓');
        }
        deferredInstallPrompt = null;
        hideInstallBanner();
    });
}

function hideInstallBanner() {
    const banner = document.getElementById('installBanner');
    if (banner) banner.style.display = 'none';
}

// --- CORE BOOT ---
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    applyLanguage();
    setupCore();
    initHaptics();
    const installBtn = document.getElementById('installBtn');
    if (installBtn && deferredInstallPrompt) installBtn.style.display = 'inline-block';
});

function setupCore() {
    applyLanguage();
    if (STATE.user.firstLaunch) {
        showOnboarding();
    } else {
        renderAIHeader();
        renderTasks();
        startAlarmObserver();
        renderCalendar(new Date().getFullYear());
        registerSW();
    }
}

// --- AI GREETING ENGINE ---
function renderAIHeader() {
    const hour = new Date().getHours();
    let timeKey = 'evening';
    if (hour >= 5 && hour < 12) timeKey = 'morning';
    else if (hour >= 12 && hour < 18) timeKey = 'afternoon';

    const greeting = `${timeKey.charAt(0).toUpperCase() + timeKey.slice(1)}, ${STATE.user.name} 👋`;
    const phrase = AI_PHRASES[timeKey][Math.floor(Math.random() * AI_PHRASES[timeKey].length)];

    document.getElementById('aiGreetText').innerText = greeting;
    document.getElementById('aiSubText').innerText = phrase;
}

// --- TASK MANAGEMENT ---
function addTask() {
    const title = document.getElementById('taskTitle').value.trim();
    const date = document.getElementById('taskDate').value;
    const time = document.getElementById('taskTime').value;
    const duration = parseInt(document.getElementById('taskDuration').value, 10) || 25;
    const priority = document.getElementById('taskPrio').value;

    if (!title || !time) return;

    const d = date ? date : new Date().toISOString().slice(0,10);
    const iso = `${d}T${time}`;

    const newTask = {
        id: Date.now(),
        title,
        date: iso,
        time,
        duration,
        priority,
        completed: false,
        notified: false
    };

    STATE.tasks.push(newTask);
    saveData();
    renderTasks();
    closeSheet('taskSheet');
    playFeedbackSound('add');
    showNotificationUI(I18N[STATE.lang].taskScheduled);
}

function renderTasks() {
    const list = document.getElementById('homeTaskList');
    list.innerHTML = '';

    STATE.tasks.sort((a, b) => (a.date || a.time).localeCompare(b.date || b.time)).forEach(task => {
        const item = document.createElement('div');
        item.className = `task-item fade-in ${task.completed ? 'completed' : ''}`;
        item.onclick = () => toggleTask(task.id);

        item.innerHTML = `
            <div class="priority-tag p-${task.priority}"></div>
            <div class="check-container">
                ${task.completed ? '✔' : ''}
            </div>
            <div style="flex:1">
                <div style="font-weight:700; font-size:1.1rem;">${task.title}</div>
                <div style="font-size:0.8rem; color:var(--text-secondary);">${formatDateLocal(task.date)} • ${task.time} • ${task.duration || 0}m</div>
            </div>
            <div class="delete-btn" onclick="event.stopPropagation(); deleteTask(${task.id})">🗑</div>
        `;
        list.appendChild(item);
    });
}

function toggleTask(id) {
    const task = STATE.tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        saveData();
        renderTasks();
        if (task.completed) {
            playFeedbackSound('complete');
            vibrate(50);
        }
    }
}

// --- NOTIFICATIONS (BACKGROUND READY) ---
function startAlarmObserver() {
    setInterval(() => {
        const now = new Date();
        const curMinute = now.toISOString().slice(0,16); // YYYY-MM-DDTHH:MM

        STATE.tasks.forEach(task => {
            if (!task.completed && !task.notified) {
                const taskIso = (task.date || `${new Date().toISOString().slice(0,10)}T${task.time}`).slice(0,16);
                if (taskIso === curMinute) {
                    fireLocalNotification(task);
                    task.notified = true;
                    saveData();
                }
            }
        });
    }, 15000);
}

async function fireLocalNotification(task) {
    const title = I18N[STATE.lang].taskReminderTitle || "Task Reminder ⏰";
    const body = `${task.title} • ${task.priority.toUpperCase()}`;

    if (Notification.permission === "granted") {
        const registration = await navigator.serviceWorker.getRegistration();
        const options = {
            body,
            icon: 'icon.png',
            vibrate: [200, 100, 200],
            badge: 'icon.png',
            tag: `task-alert-${task.id}`
        };

        if (registration) {
            registration.showNotification(title, options);
        } else {
            new Notification(title, options);
        }
    }

    if (STATE.settings.soundEnabled) {
        playFeedbackSound('alarm');
    }
    vibrate([200, 50, 200]);
}

function renderCalendar(year) {
    const root = document.getElementById('yearCalendar');
    if (!root) return;
    root.innerHTML = '';
    const monthsContainer = document.createElement('div');
    monthsContainer.style.display = 'grid';
    monthsContainer.style.gridTemplateColumns = 'repeat(3, 1fr)';
    monthsContainer.style.gap = '12px';

    for (let m = 0; m < 12; m++) {
        const card = document.createElement('div');
        card.className = 'glass-card';
        const monthName = new Date(year, m, 1).toLocaleString(STATE.lang === 'ar' ? 'ar-SA' : undefined, { month: 'long' });
        let html = `<h4 style="margin-top:0;">${monthName} ${year}</h4><div style="display:flex; flex-wrap:wrap; gap:6px;">`;
        const daysInMonth = new Date(year, m + 1, 0).getDate();
        for (let d = 1; d <= daysInMonth; d++) {
            const iso = `${year}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
            html += `<button class="ghost-btn" style="padding:6px 8px; font-size:0.85rem;">${d}</button>`;
        }
        html += '</div>';
        card.innerHTML = html;
        monthsContainer.appendChild(card);
    }
    root.appendChild(monthsContainer);
}

// --- POMODORO (basic implementation) ---
const POM = {
    work: 25,
    rest: 5,
    running: false,
    phase: 'work',
    remaining: 25 * 60,
    timerId: null
};

function setPomodoroPreset(w, r) {
    POM.work = w; POM.rest = r; resetPomodoro();
    showNotificationUI(`Preset ${w}/${r} set`);
}

function updatePomodoroUI() {
    const timerEl = document.getElementById('focusTimer');
    const phaseEl = document.getElementById('focusPhase');
    if (!timerEl) return;
    const m = Math.floor(POM.remaining / 60).toString().padStart(2, '0');
    const s = (POM.remaining % 60).toString().padStart(2, '0');
    timerEl.innerText = `${m}:${s}`;
    if (phaseEl) phaseEl.innerText = POM.phase === 'work' ? I18N[STATE.lang].focusPhaseWork : 'Break';
}

function tickPomodoro() {
    if (POM.remaining <= 0) {
        // switch phase
        if (POM.phase === 'work') {
            POM.phase = 'rest';
            POM.remaining = POM.rest * 60;
            showNotificationUI('Focus session finished');
            playFeedbackSound('alarm');
        } else {
            POM.phase = 'work';
            POM.remaining = POM.work * 60;
            showNotificationUI('Break finished');
            playFeedbackSound('add');
        }
        updatePomodoroUI();
        return;
    }

    POM.remaining -= 1;
    updatePomodoroUI();
}

function togglePomodoro() {
    if (POM.running) {
        clearInterval(POM.timerId); POM.running = false; document.getElementById('focusToggle').innerText = I18N[STATE.lang].focusStart;
    } else {
        POM.running = true; POM.timerId = setInterval(tickPomodoro, 1000); document.getElementById('focusToggle').innerText = 'Pause';
    }
}

function resetPomodoro() {
    clearInterval(POM.timerId);
    POM.running = false;
    POM.phase = 'work';
    POM.remaining = POM.work * 60;
    document.getElementById('focusToggle').innerText = I18N[STATE.lang].focusStart;
    updatePomodoroUI();
}

// --- FEEDBACK & SOUNDS ---
function playFeedbackSound(type) {
    if (!STATE.settings.soundEnabled) return;

    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === 'add') {
        osc.frequency.setValueAtTime(600, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(800, audioCtx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
        osc.start(); osc.stop(audioCtx.currentTime + 0.1);
    } else if (type === 'complete') {
        osc.frequency.setValueAtTime(400, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1000, audioCtx.currentTime + 0.2);
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
        osc.start(); osc.stop(audioCtx.currentTime + 0.2);
    } else if (type === 'alarm') {
        osc.frequency.setValueAtTime(440, audioCtx.currentTime);
        osc.type = 'square';
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        osc.start(); osc.stop(audioCtx.currentTime + 0.5);
    }
}

function setThemeMode(mode) {
    if (mode === 'dark') document.body.setAttribute('data-theme', 'dark');
    else if (mode === 'light') document.body.setAttribute('data-theme', 'light');
    else {
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.body.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
    }
    STATE.settings.themeMode = mode;
    saveData();
}

// --- SYSTEM UTILS ---
function saveData() { localStorage.setItem(DB_KEY, JSON.stringify(STATE)); }
function loadData() {
    const data = localStorage.getItem(DB_KEY);
    if (data) Object.assign(STATE, JSON.parse(data));
}

function vibrate(ms) { if (navigator.vibrate) navigator.vibrate(ms); }

function showOnboarding() {
    document.getElementById('onboarding').style.display = 'flex';
}

function completeOnboarding() {
    const name = document.getElementById('userNameInput').value.trim();
    if (!name) return;
    STATE.user.name = name;
    STATE.user.firstLaunch = false;
    saveData();
    document.getElementById('onboarding').style.display = 'none';
    applyLanguage();
    setupCore();
    Notification.requestPermission();
}

function navigateTo(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');

    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    document.querySelector(`[data-screen="${id}"]`).classList.add('active');
}

function openSheet(id) { document.getElementById(id).classList.add('active'); }
function closeSheet(id) { document.getElementById(id).classList.remove('active'); }

function deleteTask(id) {
    STATE.tasks = STATE.tasks.filter(t => t.id !== id);
    saveData();
    renderTasks();
}

function registerSW() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js').then(reg => {
            console.log('App ready for offline mode.');
        });
    }
}

function initHaptics() {
    // minimal haptics support: use navigator.vibrate when available
    if (navigator.vibrate) {
        // warm up or test pulse
        // navigator.vibrate(5);
    }
}

function triggerInstall() {
    // alias for existing prompt flow
    promptInstall();
}

function dismissInstallPrompt() {
    const el = document.getElementById('installPrompt');
    if (el) el.style.display = 'none';
    hideInstallBanner();
}

// Global UI Binders
window.completeOnboarding = completeOnboarding;
window.addTask = addTask;
window.openSheet = openSheet;
window.closeSheet = closeSheet;
window.navigateTo = navigateTo;
window.deleteTask = deleteTask;
