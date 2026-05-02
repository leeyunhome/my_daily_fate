const fortunes = {
    fire: [
        "오늘은 당신의 열정이 주위 사람들에게 큰 영감을 주는 날입니다. 추진하고 있던 일을 밀고 나가세요.",
        "뜨거운 불길처럼 타오르는 에너지가 가득합니다. 다만 과한 의욕은 주변과의 마찰을 부를 수 있으니 주의하세요.",
        "새로운 아이디어가 번뜩이는 날입니다. 창의적인 활동에서 큰 성과를 거둘 수 있습니다.",
        "당신의 리더십이 빛을 발할 기회가 찾아옵니다. 자신감을 가지고 앞에 나서보세요.",
        "막혔던 일들이 불길처럼 시원하게 풀리기 시작합니다. 속도감을 즐기셔도 좋습니다."
    ],
    water: [
        "고요한 호수처럼 평온한 마음이 필요한 날입니다. 서두르기보다 흐름에 몸을 맡기세요.",
        "당신의 유연함이 갈등을 해결하는 열쇠가 됩니다. 경청하는 태도가 행운을 불러옵니다.",
        "지혜가 샘솟는 날입니다. 중요한 결정을 내리기에 아주 좋은 시기입니다.",
        "주변 사람들과의 관계가 더욱 깊어집니다. 진심 어린 대화가 큰 힘이 될 것입니다.",
        "감수성이 풍부해지는 날입니다. 예술적인 활동이나 명상을 통해 영감을 얻어보세요."
    ],
    wood: [
        "뿌리 깊은 나무처럼 흔들리지 않는 중심이 필요한 날입니다. 성실함이 곧 결실로 이어집니다.",
        "새로운 시작을 하기에 좋은 기운이 감돕니다. 작은 씨앗을 심는 마음으로 하루를 시작하세요.",
        "성장과 확장의 에너지가 가득합니다. 배움을 게을리하지 않는다면 큰 도약이 있을 것입니다.",
        "주변 사람들의 도움으로 원하던 바를 이룹니다. 협력의 가치를 깨닫는 하루가 될 것입니다.",
        "끈기 있게 버텨온 일에 대해 보상을 받게 됩니다. 당신의 노력이 헛되지 않았음을 확인하게 됩니다."
    ],
    earth: [
        "대지처럼 묵묵히 자리를 지키는 태도가 행운을 가져옵니다. 약속을 지키는 것이 중요합니다.",
        "현실적인 감각이 예리해지는 날입니다. 금전적인 이득이나 실질적인 성과가 기대됩니다.",
        "안정감이 최우선인 하루입니다. 무리한 변화보다는 내실을 다지는 데 집중하세요.",
        "신뢰를 쌓기에 아주 좋은 날입니다. 당신의 진중한 모습이 타인에게 신뢰를 줍니다.",
        "차분하게 정리하는 시간을 가지세요. 복잡했던 상황들이 하나둘씩 자리를 잡아갑니다."
    ],
    wind: [
        "바람처럼 자유롭고 경쾌한 기운이 가득합니다. 여행이나 새로운 장소로의 이동이 좋습니다.",
        "소통의 운이 탁월한 날입니다. 좋은 소식이 먼 곳으로부터 들려올 가능성이 높습니다.",
        "변화의 흐름을 잘 타야 하는 날입니다. 고정관념에서 벗어나면 새로운 길이 보입니다.",
        "기분 좋은 우연이 겹치는 날입니다. 가벼운 마음으로 하루를 즐겨보세요.",
        "당신의 매력이 널리 퍼지는 시기입니다. 많은 사람들과 교류하며 인맥을 넓혀보세요."
    ]
};

const luckyColors = ["진홍색", "코발트 블루", "에메랄드 그린", "황금색", "순백색", "보라색", "오렌지", "차콜 grey"];

document.addEventListener('DOMContentLoaded', () => {
    // State
    const userData = {
        name: '',
        birth: '',
        gender: '',
        element: ''
    };

    // DOM Elements
    const steps = {
        1: document.getElementById('step-1'),
        2: document.getElementById('step-2'),
        3: document.getElementById('step-3')
    };

    const nextBtn = document.getElementById('next-to-elements');
    const backBtn = document.getElementById('back-to-identity');
    const restartBtn = document.getElementById('restart-btn');
    const genderBtns = document.querySelectorAll('.gender-btn');
    const elementCards = document.querySelectorAll('.element-card');

    // Navigation
    function showStep(stepNumber) {
        Object.values(steps).forEach(step => step.classList.remove('active'));
        steps[stepNumber].classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Gender Selection
    genderBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            genderBtns.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            userData.gender = btn.dataset.gender;
        });
    });

    // Step 1 -> 2
    nextBtn.addEventListener('click', () => {
        userData.name = document.getElementById('user-name').value;
        userData.birth = document.getElementById('user-birth').value;

        if (!userData.name || !userData.birth || !userData.gender) {
            alert('모든 정보를 입력해 주세요.');
            return;
        }
        showStep(2);
    });

    // Step 2 -> 1
    backBtn.addEventListener('click', () => {
        showStep(1);
    });

    // Element Selection & Generate Fortune
    elementCards.forEach(card => {
        card.addEventListener('click', () => {
            userData.element = card.dataset.element;
            generateResult();
            showStep(3);
        });
    });

    // Restart
    restartBtn.addEventListener('click', () => {
        userData.element = '';
        showStep(2);
    });

    function generateResult() {
        const elementNames = {
            fire: '불의 기운',
            water: '물의 기운',
            wood: '나무의 기운',
            earth: '땅의 기운',
            wind: '바람의 기운'
        };

        const genderLabel = userData.gender === 'male' ? '남성' : '여성';
        
        // Update UI
        document.getElementById('result-user-info').textContent = `${userData.name} | ${userData.birth.replace(/-/g, '.')} | ${genderLabel}`;
        document.getElementById('result-element-title').textContent = elementNames[userData.element];
        
        // Random Fortune (Deterministic-ish based on date for "Today's fortune" feel)
        const today = new Date().toDateString();
        const seed = userData.name + userData.birth + today + userData.element;
        let hash = 0;
        for (let i = 0; i < seed.length; i++) {
            hash = seed.charCodeAt(i) + ((hash << 5) - hash);
        }
        
        const fortuneList = fortunes[userData.element];
        const fortuneIndex = Math.abs(hash) % fortuneList.length;
        document.getElementById('fortune-output').textContent = fortuneList[fortuneIndex];
        
        document.getElementById('lucky-number').textContent = (Math.abs(hash * 7) % 9) + 1;
        document.getElementById('lucky-color').textContent = luckyColors[Math.abs(hash * 3) % luckyColors.length];

        // Apply element-specific styling to the result card border or title if needed
        const resultHeader = document.querySelector('.result-header h1');
        const elementColors = {
            fire: '#FF4B2B',
            water: '#2193b0',
            wood: '#11998e',
            earth: '#FDC830',
            wind: '#E0EAFC'
        };
        resultHeader.style.color = elementColors[userData.element];
    }
});
