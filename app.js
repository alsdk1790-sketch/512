// Data Models
const data = {
    guides: [
        { id: 'otmt', title: 'OT / MT 문화', icon: '🍻', desc: '신입생 오리엔테이션과 멤버십 트레이닝의 의미와 예절', content: '<strong>OT (Orientation):</strong> 학교 및 학과 생활에 대한 전반적인 안내를 받는 자리입니다.<br><br><strong>MT (Membership Training):</strong> 선후배, 동기들과 친목을 도모하기 위해 1박 2일로 떠나는 여행입니다. 주로 술자리 게임과 장기자랑 등이 포함됩니다. 참석은 필수가 아니지만 친구를 사귀기 좋은 기회입니다.' },
        { id: 'team', title: '팀플 (조별과제)', icon: '👥', desc: '한국 대학의 조별과제 역할 분담과 진행 방식', content: '<strong>팀플 (Team Play):</strong> 조별 과제를 의미합니다.<br>보통 자료조사, PPT 제작, 발표자로 역할을 나눕니다. 연락이 두절되거나 맡은 바를 다하지 않는 것을 "무임승차"라고 하며 매우 부정적으로 여겨집니다. 카카오톡 단체방에서 주로 소통합니다.' },
        { id: 'class', title: '수업 참여 방식', icon: '📝', desc: '출결, 발표 태도, 이메일 예절', content: '<strong>출결:</strong> 지각이나 결석은 성적에 큰 영향을 미칩니다. 대리 출석은 엄격히 금지됩니다.<br><br><strong>이메일 예절:</strong> 교수님께 메일을 보낼 때는 제목에 [과목명]과 학번, 이름을 명시하고, 정중한 인사말로 시작해야 합니다.' },
        { id: 'event', title: '대학 행사 문화', icon: '🎉', desc: '축제, 체육대회 등 학교 행사 안내', content: '<strong>축제 (대동제):</strong> 5월 또는 9월에 열리며 연예인 공연과 학생들의 주점, 부스 운영이 있습니다.<br><br><strong>체육대회:</strong> 학과별 단합을 위한 운동 경기가 열립니다.' }
    ],
    dodont: [
        { title: '선배/교수님 대하기', type: 'do', text: '마주치면 가볍게 목례하며 "안녕하세요" 인사하기' },
        { title: '수업 시간', type: 'dont', text: '교수님 허락 없이 수업 중 사진 촬영하거나 녹음하기' },
        { title: '회식 자리', type: 'do', text: '건배할 때 어른이나 선배보다 잔을 살짝 낮게 부딪히기' },
        { title: '연락', type: 'dont', text: '늦은 밤이나 주말에 교수님이나 조교에게 개인적인 연락하기' },
        { title: '약속 시간', type: 'do', text: '코리안 타임은 옛말! 약속 시간 5분 전에는 도착하기' }
    ],
    qna: [
        { q: '수강신청은 어떻게 하나요?', a: '학교 포털 시스템에서 정해진 시간에 선착순으로 진행됩니다. PC방에서 하는 학생들도 많습니다.' },
        { q: '학식은 어디서 먹나요?', a: '학생식당에서 저렴한 가격에 식사할 수 있습니다. 키오스크나 식권 발매기를 통해 결제합니다.' },
        { q: '과잠이 무엇인가요?', a: '학과 이름이 적힌 야구 잠바(과 잠바)입니다. 소속감을 나타내며 주로 봄, 가을에 많이 입습니다.' },
        { q: '선배를 부를 때 호칭은 어떻게 하나요?', a: '나이가 많든 적든 학교를 먼저 다닌 사람에게는 "선배님"이라고 부르는 것이 일반적입니다.' }
    ]
};

// Views
const views = {
    home: `
        <div class="fade-in">
            <div class="hero">
                <h1>Hello,<br>Exchange Student! 👋</h1>
                <p>한국 대학 생활 완벽 적응 가이드</p>
            </div>
            <div class="card-grid">
                <div class="feature-card glass" onclick="navigate('guide')">
                    <div class="icon-wrapper" style="background: rgba(99, 102, 241, 0.1); color: var(--primary)">📖</div>
                    <h3>상황별 가이드</h3>
                    <p>OT, MT, 팀플 등</p>
                </div>
                <div class="feature-card glass" onclick="navigate('dodont')">
                    <div class="icon-wrapper" style="background: rgba(236, 72, 153, 0.1); color: var(--secondary)">✅</div>
                    <h3>Do & Don't</h3>
                    <p>행동 기준 안내</p>
                </div>
                <div class="feature-card glass" onclick="showDetail('팀플 (조별과제)', data.guides.find(g => g.id === 'team').content)">
                    <div class="icon-wrapper" style="background: rgba(16, 185, 129, 0.1); color: #10b981">👥</div>
                    <h3>팀플 가이드</h3>
                    <p>성공적인 조별과제</p>
                </div>
                <div class="feature-card glass" onclick="navigate('qna')">
                    <div class="icon-wrapper" style="background: rgba(245, 158, 11, 0.1); color: #f59e0b">❓</div>
                    <h3>문화 Q&A</h3>
                    <p>궁금한 점 검색</p>
                </div>
            </div>
        </div>
    `,
    guide: `
        <div class="fade-in">
            <h2 style="margin-bottom: 20px;">상황별 가이드</h2>
            <div class="guide-list">
                ${data.guides.map(g => `
                    <div class="guide-item glass" onclick="showDetail('${g.title}', '${g.content}')" style="cursor: pointer;">
                        <div class="guide-icon">${g.icon}</div>
                        <div class="guide-content">
                            <h3>${g.title}</h3>
                            <p>${g.desc}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `,
    dodont: `
        <div class="fade-in">
            <h2 style="margin-bottom: 20px;">Do & Don't</h2>
            <div class="guide-list">
                ${data.dodont.map(item => `
                    <div class="guide-item glass" style="border-left: 4px solid ${item.type === 'do' ? '#10b981' : '#ef4444'}">
                        <div class="guide-icon">${item.type === 'do' ? '⭕' : '❌'}</div>
                        <div class="guide-content">
                            <h3>${item.title}</h3>
                            <p>${item.text}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `,
    qna: `
        <div class="fade-in">
            <div class="search-container">
                <span class="search-icon">🔍</span>
                <input type="text" class="search-input" placeholder="무엇이 궁금하신가요?" onkeyup="filterQnA(this.value)">
            </div>
            <div class="guide-list" id="qna-list">
                ${data.qna.map(item => `
                    <div class="guide-item glass qna-item">
                        <div class="guide-content" style="width: 100%;">
                            <h3 style="color: var(--primary); margin-bottom: 8px;">Q. ${item.q}</h3>
                            <p style="color: var(--text-main);">A. ${item.a}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `
};

// State
let currentTheme = 'light';
let previousView = 'home';

// DOM Elements
const mainContent = document.getElementById('main-content');
const navItems = document.querySelectorAll('.nav-item');
const themeToggle = document.getElementById('theme-toggle');

// Navigation
window.navigate = function(viewId) {
    if (views[viewId]) {
        mainContent.innerHTML = views[viewId];
        updateNav(viewId);
        previousView = viewId;
    }
};

window.showDetail = function(title, content) {
    mainContent.innerHTML = `
        <div class="fade-in detail-view">
            <h2><button class="back-btn" onclick="navigate(previousView === 'home' ? 'home' : 'guide')">←</button> ${title}</h2>
            <div class="glass" style="padding: 20px; border-radius: 16px;">
                <div class="detail-content">
                    ${content}
                </div>
            </div>
        </div>
    `;
    updateNav(''); // Clear nav highlight or keep current
};

function updateNav(viewId) {
    navItems.forEach(item => {
        if (item.dataset.target === viewId) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// QnA Filter
window.filterQnA = function(query) {
    const list = document.getElementById('qna-list');
    if (!list) return;
    
    const lowerQuery = query.toLowerCase();
    const filtered = data.qna.filter(item => 
        item.q.toLowerCase().includes(lowerQuery) || 
        item.a.toLowerCase().includes(lowerQuery)
    );
    
    list.innerHTML = filtered.map(item => `
        <div class="guide-item glass qna-item">
            <div class="guide-content" style="width: 100%;">
                <h3 style="color: var(--primary); margin-bottom: 8px;">Q. ${item.q}</h3>
                <p style="color: var(--text-main);">A. ${item.a}</p>
            </div>
        </div>
    `).join('');
};

// Theme Toggle
themeToggle.addEventListener('click', () => {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.body.setAttribute('data-theme', currentTheme);
    themeToggle.textContent = currentTheme === 'light' ? '🌙' : '☀️';
});

// Event Listeners for Nav
navItems.forEach(item => {
    item.addEventListener('click', () => {
        navigate(item.dataset.target);
    });
});

// Initialize
navigate('home');
