// --- إعدادات أساسية ---
const myPhoneNumber = "201014084157"; 

// --- 1. لوجيك شاشة الترحيب (Welcome Screen) ---
function startJourney() {
    const nameInput = document.getElementById('guestName').value.trim();
    
    // لو مكتبش اسمه، هنسميه "يا بطل" كديفولت
    const finalName = nameInput === "" ? "يا بطل" : nameInput;
    
    // نحط الاسم في الموقع جوه
    document.getElementById('displayName').innerText = finalName;
    
    // نخفي شاشة الترحيب بانيميشن (Slide up)
    const welcomeScreen = document.getElementById('welcomeScreen');
    welcomeScreen.classList.add('slide-up');
    
    // نظهر الموقع الأساسي
    const mainSite = document.getElementById('mainSite');
    mainSite.classList.remove('hidden');
    
    // نشيل شاشة الترحيب من الـ DOM عشان متعملش مساحة فاضية
    setTimeout(() => {
        welcomeScreen.style.display = 'none';
    }, 800);
}

// عشان لو العميل داس Enter في الكيبورد يدخل على طول
function handleEnter(event) {
    if (event.key === 'Enter') {
        startJourney();
    }
}

// --- 2. بيانات الخدمات (البورتفوليو) ---
const servicesData = {
    'design': {
        title: 'باكدج الجرافيك ديزاين', icon: '<i class="fas fa-layer-group"></i>',
        desc: 'مش مجرد صور، دي هوية بتعبر عنك. بنستلم صفحاتك نغير شكلها بالكامل بتصميمات بروفيشنال وإعلانات معمولة بالذكاء الاصطناعي تجيب من الآخر.',
        msg: 'أهلاً بيك، محتاج تفاصيل باكدج الجرافيك وإعلانات الـ AI.',
        projects: [
            { name: 'تصميم بوست', type: 'image', file: 'portfolio/design1.jpg', thumb: 'var(--primary)' }, 
            { name: 'هوية بصرية', type: 'image', file: 'portfolio/design2.jpg', thumb: 'var(--accent)' }, 
            { name: 'فيديو AI', type: 'video', file: 'portfolio/video1.mp4', thumb: '#1e293b' }
        ]
    },
    'web': {
        title: 'برمجة المواقع والمتاجر', icon: '<i class="fas fa-laptop-code"></i>',
        desc: 'بنبرمجلك موقع أو متجر إلكتروني سريع جداً، شكله شيك، وبيشتغل على الموبايل كأنه أبلكيشن عشان يسهل على عميلك يشتري فوراً.',
        msg: 'أهلاً بيك، محتاج أعمل موقع/متجر إلكتروني.',
        projects: [
            { name: 'متجر إلكتروني', type: 'image', file: 'portfolio/web1.jpg', thumb: 'var(--primary)' }, 
            { name: 'بورتفوليو', type: 'image', file: 'portfolio/web2.jpg', thumb: 'var(--accent)' }, 
            { name: 'تطبيق ويب', type: 'image', file: 'portfolio/web3.jpg', thumb: '#1e293b' }
        ]
    },
    'pos': {
        title: 'سيستم محلات (POS)', icon: '<i class="fas fa-cash-register"></i>',
        desc: 'مهما كان نشاطك (سوبر ماركت، صيدلية، مطعم)، هنعملك سيستم كاشير ومخازن متكامل يحميك من السرقة ويظبطلك حساباتك بضغطة زرار.',
        msg: 'أهلاً بيك، محتاج تفاصيل سيستم المحلات (POS).',
        projects: [
            { name: 'سيستم سوبر ماركت', type: 'image', file: 'portfolio/pos1.jpg', thumb: 'var(--primary)' }, 
            { name: 'نظام مخازن', type: 'image', file: 'portfolio/pos2.jpg', thumb: 'var(--accent)' }, 
            { name: 'لوحة تحكم', type: 'image', file: 'portfolio/pos3.jpg', thumb: '#1e293b' }
        ]
    }
};

let currentService = "";

// --- 3. وظائف النوافذ (Modals) ---
function openModal(id) { 
    document.getElementById(id).style.display = 'flex'; 
}

function closeModal(id) { 
    document.getElementById(id).style.display = 'none'; 
    if(id === 'mediaModal') {
        document.getElementById('mediaVideo').pause(); 
    }
}

function openServiceDetails(type) {
    currentService = type;
    const data = servicesData[type];
    
    document.getElementById('serviceTitle').innerText = data.title;
    document.getElementById('serviceDesc').innerText = data.desc;
    document.getElementById('serviceIcon').innerHTML = data.icon;
    
    const container = document.getElementById('projectsContainer');
    container.innerHTML = '';
    
    data.projects.forEach(p => {
        const div = document.createElement('div');
        div.className = 'project-item';
        div.innerHTML = `<span>${p.name}</span>`;
        div.style.backgroundColor = p.thumb; 
        div.style.backgroundImage = `url(${p.file})`; 
        
        div.onclick = () => openMedia(p.file, p.type);
        container.appendChild(div);
    });
    openModal('serviceModal');
}

function openMedia(fileUrl, fileType) {
    const imgEl = document.getElementById('mediaImage');
    const vidEl = document.getElementById('mediaVideo');
    
    if (fileType === 'image') {
        imgEl.src = fileUrl;
        imgEl.style.display = 'block';
        vidEl.style.display = 'none';
        vidEl.pause();
    } else if (fileType === 'video') {
        vidEl.src = fileUrl;
        vidEl.style.display = 'block';
        imgEl.style.display = 'none';
        vidEl.play();
    }
    openModal('mediaModal');
}

function contactWhatsApp(source) {
    let message = '';
    let guestName = document.getElementById('guestName').value.trim();
    let namePrefix = guestName ? `أنا ${guestName}، ` : '';

    if (source === 'service' && currentService) {
        message = namePrefix + servicesData[currentService].msg;
    } else {
        message = namePrefix + 'شفت موقعكم وحابب أستفسر عن خدماتكم.';
    }
    window.open(`https://wa.me/${myPhoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
}

// --- 4. تغيير الوضع (Light / Dark Theme) ---
function toggleTheme() {
    const body = document.body;
    const btn = document.getElementById('themeBtn');
    
    if (body.getAttribute('data-theme') === 'dark') {
        body.removeAttribute('data-theme'); // ارجع للون الفاتح (الأخضر/أبيض)
        btn.className = 'fas fa-sun nav-btn';
    } else {
        body.setAttribute('data-theme', 'dark'); // روح للون الغامق (الكحلي)
        btn.className = 'fas fa-moon nav-btn';
    }
}

// قفل النوافذ لما تدوس برا
window.onclick = function(e) {
    if (e.target.classList.contains('modal')) {
        e.target.style.display = 'none';
        document.getElementById('mediaVideo').pause();
    }
}