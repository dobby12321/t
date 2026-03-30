document.addEventListener("DOMContentLoaded", () => {
    // 탭 전환 로직
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // 모든 탭 비활성화
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            // 클릭한 탭 활성화
            btn.classList.add('active');
            const target = btn.getAttribute('data-tab');
            document.getElementById(target).classList.add('active');
        });
    });

    // -------- 학습 모드 --------
    const learningButtonsContainer = document.getElementById('learning-buttons');
    const learningDisplay = document.getElementById('learning-display');
    const currentDanTitle = document.getElementById('current-dan-title');
    const tableContainer = document.getElementById('table-container');

    const colors = ['#ff7675', '#74b9ff', '#55efc4', '#fdcb6e', '#a29bfe', '#fab1a0', '#00cec9', '#e84393'];

    // 2~9단 버튼 생성
    for (let i = 2; i <= 9; i++) {
        const btn = document.createElement('button');
        btn.classList.add('dan-btn');
        btn.textContent = `${i}단`;
        btn.style.backgroundColor = colors[i - 2];
        
        btn.addEventListener('click', () => {
            showDan(i, colors[i - 2]);
        });
        
        learningButtonsContainer.appendChild(btn);
    }

    function showDan(dan, color) {
        learningDisplay.classList.remove('hidden');
        learningDisplay.style.borderColor = color;
        currentDanTitle.style.color = color;
        currentDanTitle.textContent = `🚀 신나는 ${dan}단! 🚀`;
        
        tableContainer.innerHTML = '';
        
        for (let i = 1; i <= 9; i++) {
            const row = document.createElement('div');
            row.classList.add('table-row');
            row.innerHTML = `<strong>${dan}</strong> x <strong>${i}</strong> = <span style="color:${color}">${dan * i}</span>`;
            tableContainer.appendChild(row);
        }
    }

    // -------- 퀴즈 및 스티커 모드 --------
    const startQuizBtn = document.getElementById('start-quiz-btn');
    const quizQuestion = document.getElementById('quiz-question');
    const quizOptions = document.querySelectorAll('.quiz-option');
    const feedbackMessage = document.getElementById('feedback-message');
    const quizScoreEl = document.getElementById('quiz-score');
    const stickerBoard = document.getElementById('sticker-board');
    
    let currentScore = 0;
    let correctAnswer = 0;
    let isQuizActive = false;

    // 스티커 풀 (무작위로 부여됨)
    const stickerPool = ['⭐', '💖', '🦄', '🍎', '🐶', '🚀', '🌈', '🍦', '🍩', '🍔', '🎉', '🌟'];

    startQuizBtn.addEventListener('click', generateQuestion);

    function generateQuestion() {
        isQuizActive = true;
        feedbackMessage.textContent = '파이팅! 할 수 있어! 😆';
        startQuizBtn.textContent = '다음 문제 ➡️';
        
        const num1 = Math.floor(Math.random() * 8) + 2; // 2 ~ 9
        const num2 = Math.floor(Math.random() * 9) + 1; // 1 ~ 9
        
        correctAnswer = num1 * num2;
        quizQuestion.textContent = `${num1} x ${num2} = ?`;

        // 보기 생성
        let options = [correctAnswer];
        while (options.length < 4) {
            let wrongAnswer = (Math.floor(Math.random() * 8) + 2) * (Math.floor(Math.random() * 9) + 1);
            if (!options.includes(wrongAnswer)) {
                options.push(wrongAnswer);
            }
        }

        // 보기 섞기
        options.sort(() => Math.random() - 0.5);

        // 버튼에 값 할당
        quizOptions.forEach((btn, index) => {
            btn.textContent = options[index];
            btn.onclick = () => checkAnswer(options[index]);
            btn.disabled = false;
            // 버튼 색상 랜덤
            btn.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            btn.style.boxShadow = `0 5px 0 ${shadeColor(btn.style.backgroundColor, -20)}`;
        });
    }

    function checkAnswer(selectedAnswer) {
        if (!isQuizActive) return;

        if (selectedAnswer === correctAnswer) {
            // 정답!
            feedbackMessage.textContent = '우와! 정답이야! 딩동댕~ 🎊🥳';
            currentScore += 1;
            quizScoreEl.textContent = currentScore;
            
            // 파티클 (폭죽) 효과!
            fireConfetti();

            // 5점마다 스티커 부여
            if (currentScore > 0 && currentScore % 5 === 0) {
                addSticker();
            }

            // 잠시 후 다음 문제
            isQuizActive = false;
            setTimeout(generateQuestion, 1500);

        } else {
            // 오답!
            feedbackMessage.textContent = '아차! 다시 한 번 더 생각해볼까? 😅💦';
            // 오답 시 화면 살짝 흔들기
            const qBox = document.querySelector('.question-box');
            qBox.style.animation = 'shake 0.5s';
            setTimeout(() => qBox.style.animation = '', 500);
        }
    }

    function fireConfetti() {
        if (typeof confetti !== "undefined") {
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: colors
            });
        }
    }

    function addSticker() {
        const span = document.createElement('div');
        span.classList.add('sticker');
        const randomSticker = stickerPool[Math.floor(Math.random() * stickerPool.length)];
        span.textContent = randomSticker;
        stickerBoard.appendChild(span);
        
        // 특별 폭죽!
        setTimeout(() => {
             confetti({
                particleCount: 300,
                spread: 100,
                origin: { y: 0.3 },
                startVelocity: 50,
                colors: ['#FFD700', '#FF1493', '#00FFF0']
            });
        }, 500);
    }

    // 약간 어두운 색상 만드는 유틸 함수 (버튼 그림자용)
    function shadeColor(color, percent) {
        // 간단한 rgb 파싱용 함수 (완벽하진 않으나 인라인용)
        let ctx = document.createElement('canvas').getContext('2d');
        ctx.fillStyle = color;
        let c = ctx.fillStyle; // #rrggbb 형식으로 나옴
        
        let R = parseInt(c.substring(1,3),16);
        let G = parseInt(c.substring(3,5),16);
        let B = parseInt(c.substring(5,7),16);

        R = parseInt(R * (100 + percent) / 100);
        G = parseInt(G * (100 + percent) / 100);
        B = parseInt(B * (100 + percent) / 100);

        R = (R<255)?R:255;  
        G = (G<255)?G:255;  
        B = (B<255)?B:255;  

        let RR = ((R.toString(16).length==1)?"0"+R.toString(16):R.toString(16));
        let GG = ((G.toString(16).length==1)?"0"+G.toString(16):G.toString(16));
        let BB = ((B.toString(16).length==1)?"0"+B.toString(16):B.toString(16));

        return "#"+RR+GG+BB;
    }
});

// 흔들기 키프레임 (JS로 주입은 번거로우니 무조건 동작하도록 body 안 style이나 css에 추가해야 하지만, 여기선 아까 css에 추가안해서 DOM 생성시 넣어줌)
const style = document.createElement('style');
style.innerHTML = `
@keyframes shake {
  0% { transform: translate(1px, 1px) rotate(0deg); }
  10% { transform: translate(-1px, -2px) rotate(-1deg); }
  20% { transform: translate(-3px, 0px) rotate(1deg); }
  30% { transform: translate(3px, 2px) rotate(0deg); }
  40% { transform: translate(1px, -1px) rotate(1deg); }
  50% { transform: translate(-1px, 2px) rotate(-1deg); }
  60% { transform: translate(-3px, 1px) rotate(0deg); }
  70% { transform: translate(3px, 1px) rotate(-1deg); }
  80% { transform: translate(-1px, -1px) rotate(1deg); }
  90% { transform: translate(1px, 2px) rotate(0deg); }
  100% { transform: translate(1px, -2px) rotate(-1deg); }
}
`;
document.head.appendChild(style);
