let currentDirectLink = "";
let activeCategory = "mods";

const data = {
    mods: [
        { id: 'm1', name: 'مود التحليل السريع للموارد', img: 'Ta.jpg', desc:'يسمح لك بتحليل الموارد بسرعة فائقة مثل نسخة الجافا.', stars: '⭐⭐⭐⭐', link:'https://drive.google.com/file/d/16OfO55F-afNLmnNLyPUma54PW3UyG2K0/view' },
        { id: 'm2', name: 'اللغة العربية اخر اصدار', img:'Ar.jpg', desc:'تعريب كامل وشامل للعبة ماين كرافت.', stars: '⭐⭐⭐⭐⭐', link: 'https://drive.google.com/file/d/1EgXrj9-dR1vSWrCNKZ0T2pEWmqQ_xlrV/view' },
        { id: 'm3', name: 'كيانات نيون', img:'Ni.jpg', desc:'سكنات نيون مضيئة رائعة.', stars: '⭐⭐⭐⭐⭐', link: 'https://drive.google.com/file/d/1SKqF4ogeNpI660fhh0HKcSHXgBfho0FF/view' },
        { id: 'm4', name:'رسوس باك برتقالي', img:'Or.jpg', desc:'رسوس باك مخصص للـ PVP باللون البرتقالي.', stars: '⭐⭐⭐', link: 'https://drive.google.com/file/d/1wdG2rQt0_CLz0u6neh0IlNbitCClhTkD/view' },
        { id: 'm5', name: 'الصعوبة المستحيلة', img:'lm.jpg', desc:'تحديات البقاء الأصعب على الإطلاق.', stars: '⭐⭐⭐⭐', link: 'https://drive.google.com/file/d/1GYJpMMZSIoJDBLwDpKQZojHq1aREpJKF/view' }
    ],
    maps: [
        { id: 'p1', name: 'One Block', img: 'one.jpg', desc: 'البقاء على بلوكة واحدة متجددة.', stars: '⭐⭐⭐⭐⭐', link: 'https://drive.google.com/file/d/10GKytFdZlqleM_TQn84tqFdDYAL_niOE/view' },
        { id: 'p2', name: 'ارتفاع الحمم', img: 'bor.jpg', desc:'اهرب من الحمم البركانية قبل أن تصل إليك.', stars: '⭐⭐⭐', link: 'https://drive.google.com/file/d/1eMLgfJbCd-3sgJGJnW2VCGt7jZNl7M8s/view' },
        { id: 'p3', name: 'ماب التدريب pvp', img: 'pvp.jpg', desc: 'خريطة لتدريب مهارات القتال والباركور.', stars: '⭐⭐⭐⭐⭐', link: 'https://drive.google.com/file/d/1F84TkAoXZC_d5J6w-1TKphO4Ei8kQA-S/view' }
    ],
    mc: [
        { id: 'v1', name: 'كومندات مهمة', img: 'mi.jpg', desc: 'اوامر وكوماندات', stars: '⭐⭐⭐⭐⭐', link: 'قريبا' }
    ],
    skins: [
        { id: 's1', name: 'Goku UI', img: 'Sk.png', desc: 'سكن جوكو الغريزة الفائقة.', stars: '⭐⭐⭐⭐⭐', link: '#' }
    ]
};

// --- إضافة دالة القائمة الجانبية ---
function toggleSidebar() {
    playClick();
    const s = document.getElementById("sidebar");
    const o = document.getElementById("sidebar-overlay");
    if (s.classList.contains("active")) {
        s.classList.remove("active");
        o.style.display = "none";
    } else {
        s.classList.add("active");
        o.style.display = "block";
    }
}

function filterSearch() {
    const query = document.getElementById("searchInput").value.toLowerCase();
    renderList(activeCategory, query);
}

function renderList(category, filter = "") {
    const list = document.getElementById(`${category}-list`);
    if (!list) return;
    const items = data[category].filter(item => item.name.toLowerCase().includes(filter));
    list.innerHTML = items.map(item => `
        <div class="mod-box" onclick="openDetail('${category}', '${item.id}')">
            <div class="mod-img-container"><img src="${item.img}"></div>
            <h3>${item.name}</h3>
            <div class="stars">${item.stars}</div>
            <button class="download-btn" onclick="playClick(); event.stopPropagation(); window.open('${item.link}', '_blank');">تنزيل</button>
        </div>
    `).join('');
}

function showTab(cat, el) {
    playClick();
    activeCategory = cat;
    document.querySelectorAll('.tab-content').forEach(c => c.style.display = "none");
    const targetCat = document.getElementById(cat);
    if(targetCat) targetCat.style.display = "block";
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
    document.getElementById("searchInput").value = "";
    renderList(cat);
}

function openDetail(cat, id) {
    playClick();
    const item = data[cat].find(i => i.id === id);
    if(item) {
        document.getElementById("mod-name").innerText = item.name;
        document.getElementById("mod-img").src = item.img;
        document.getElementById("mod-desc").innerText = item.desc;
        currentDirectLink = item.link;
        document.getElementById("mod-detail").style.display = "flex";
    }
}

function downloadMod() {
    playClick();
    if (currentDirectLink && currentDirectLink !== "#") { window.open(currentDirectLink, '_blank'); }
}

function closeModDetail() { document.getElementById("mod-detail").style.display = "none"; }
function closeModDetailOutside(e) { if(e.target.id === "mod-detail") closeModDetail(); }

function playClick() {
    const s = document.getElementById("click-sound");
    if(s) { s.currentTime = 0; s.play().catch(() => {}); }
}

window.onload = () => {
    renderList("mods");
    setTimeout(() => {
        const s = document.getElementById("splash");
        if(s) { s.style.opacity = "0"; setTimeout(() => s.style.display = "none", 800); }
    }, 3000);
};

// --- ميزة التحقق من الإنترنت ---

function checkInternet() {
    const offlineScreen = document.getElementById("no-internet");
    
    if (!navigator.onLine) {
        // إذا كان المستخدم أوفلاين
        offlineScreen.style.display = "flex";
    } else {
        // إذا رجع الإنترنت
        offlineScreen.style.display = "none";
    }
}

// تشغيل الفحص عند تحميل التطبيق
window.addEventListener('load', checkInternet);

// تشغيل الفحص فوراً لو انقطع النت أو رجع والمستخدم داخل التطبيق
window.addEventListener('online', checkInternet);
window.addEventListener('offline', checkInternet);