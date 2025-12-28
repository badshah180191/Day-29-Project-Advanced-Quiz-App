const questions = [
    {
        question: "What is 2 + 2?",
        options: ["3", "4", "5", "6"],
        answer: "4"
    },
    {
        question: "Capital of France?",
        options: ["Rome", "Paris", "London", "Berlin"],
        answer: "Paris"
    },
    {
        question: "JavaScript is a?",
        options: ["Language", "Framework", "Database", "Server"],
        answer: "Language"
    }
];

let currentQuestion = 0;
let score = 0;

const questionText = document.getElementById("question");
const options = document.querySelectorAll(".option");
const progress = document.getElementById("progress");
const nextBtn = document.getElementById("nextBtn");

loadQuestion();

function loadQuestion() {
    resetOptions();

    let q = questions[currentQuestion];
    questionText.innerText = q.question;
    progress.innerText = `Question ${currentQuestion + 1} of ${questions.length}`;

    options.forEach((btn, index) => {
        btn.innerText = q.options[index];
        btn.onclick = () => checkAnswer(btn);
    });
}

function checkAnswer(selectedBtn) {
    let correctAnswer = questions[currentQuestion].answer;

    if (selectedBtn.innerText === correctAnswer) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("wrong");
    }

    options.forEach(btn => btn.disabled = true);
}

nextBtn.onclick = () => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
};

function resetOptions() {
    options.forEach(btn => {
        btn.classList.remove("correct", "wrong");
        btn.disabled = false;
    });
}

function showResult() {
    document.querySelector(".quiz-box").innerHTML = `
        <h2>Your Score</h2>
        <p>${score} out of ${questions.length}</p>
        <button onclick="location.reload()">Restart</button>
    `;
}
