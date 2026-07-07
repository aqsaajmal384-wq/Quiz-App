// ==========================
// Get HTML Elements
// ==========================

const welcomeScreen = document.getElementById("welcome-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const submitBtn = document.getElementById("submit-btn");
const nextBtn = document.getElementById("next-btn");

const questionEl = document.getElementById("question");

const aText = document.getElementById("a_text");
const bText = document.getElementById("b_text");
const cText = document.getElementById("c_text");
const dText = document.getElementById("d_text");

const answerEls = document.querySelectorAll("input[name='answer']");

const questionCount = document.getElementById("question-count");
const scoreDisplay = document.getElementById("score-display");
const progress = document.getElementById("progress");

const feedback = document.getElementById("feedback");

const finalScore = document.getElementById("final-score");
const percentage = document.getElementById("percentage");
const performance = document.getElementById("performance");

// ==========================
// Variables
// ==========================

let currentQuestion = 0;
let score = 0;
let answered = false;

// ==========================
// Start Quiz
// ==========================

startBtn.addEventListener("click", () => {
    welcomeScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    loadQuestion();
});

// ==========================
// Load Question
// ==========================

function loadQuestion() {

    answered = false;

    clearSelection();

    enableOptions();

    feedback.innerHTML = "";

    submitBtn.style.display = "block";
    nextBtn.classList.add("hidden");

    const quiz = quizData[currentQuestion];

    questionEl.innerText = quiz.question;

    aText.innerText = quiz.a;
    bText.innerText = quiz.b;
    cText.innerText = quiz.c;
    dText.innerText = quiz.d;

    questionCount.innerText =
        `Question ${currentQuestion + 1} of ${quizData.length}`;

    scoreDisplay.innerText =
        `Score : ${score}`;

    progress.style.width =
        `${((currentQuestion) / quizData.length) * 100}%`;
}

// ==========================
// Clear Selection
// ==========================

function clearSelection() {

    answerEls.forEach(answer => {

        answer.checked = false;

    });

}

// ==========================
// Get Selected Answer
// ==========================

function getSelectedAnswer() {

    let selected = null;

    answerEls.forEach(answer => {

        if(answer.checked){

            selected = answer.value;

        }

    });

    return selected;

}

// ==========================
// Disable Options
// ==========================

function disableOptions(){

    answerEls.forEach(answer=>{

        answer.disabled = true;

    });

}

// ==========================
// Enable Options
// ==========================

function enableOptions(){

    answerEls.forEach(answer=>{

        answer.disabled = false;

    });

}

// ==========================
// Submit Answer
// ==========================

submitBtn.addEventListener("click",()=>{

    if(answered) return;

    const selected = getSelectedAnswer();

    if(selected === null){

        alert("Please select an answer.");

        return;

    }

    answered = true;

    disableOptions();

    const correctAnswer = quizData[currentQuestion].correct;

    if(selected === correctAnswer){

        score++;

        feedback.innerHTML = "✅ Correct Answer!";
        feedback.className = "correct";

    }

    else{

        feedback.innerHTML =
        `❌ Wrong Answer! Correct answer is "${quizData[currentQuestion][correctAnswer]}"`;

        feedback.className = "wrong";

    }

    scoreDisplay.innerText =
    `Score : ${score}`;

    submitBtn.style.display = "none";

    nextBtn.classList.remove("hidden");

});

// ==========================
// Next Question
// ==========================

nextBtn.addEventListener("click",()=>{

    currentQuestion++;

    if(currentQuestion < quizData.length){

        loadQuestion();

    }

    else{

        showResult();

    }

});

// ==========================
// Result
// ==========================

function showResult(){

    quizScreen.classList.add("hidden");

    resultScreen.classList.remove("hidden");

    const percent =
    Math.round((score/quizData.length)*100);

    finalScore.innerText =
    `Score : ${score} / ${quizData.length}`;

    percentage.innerText =
    `${percent}%`;

    if(percent>=80){

        performance.innerText =
        "🏆 Excellent Work!";

    }

    else if(percent>=60){

        performance.innerText =
        "👏 Good Job!";

    }

    else if(percent>=40){

        performance.innerText =
        "🙂 Keep Practicing!";

    }

    else{

        performance.innerText =
        "📚 Don't Give Up. Try Again!";

    }

    progress.style.width = "100%";

}