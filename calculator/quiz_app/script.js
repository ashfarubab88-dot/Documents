/* ============================================
   INTERACTIVE QUIZ APPLICATION - JAVASCRIPT
   Complete Quiz Logic with Full Features
   ============================================ */

// ==========================================
// QUIZ QUESTIONS DATABASE
// ==========================================
// Array storing all quiz questions with multiple choice options
// Each question object contains:
// - question: the question text
// - options: array of 4 possible answers
// - correct: index of the correct answer (0-3)

const quizQuestions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Home Tool Markup Language",
            "Hyperlinks and Text Markup Language"
        ],
        correct: 0
    },
    {
        question: "Which language runs in a web browser?",
        options: [
            "Java",
            "Python",
            "JavaScript",
            "C++"
        ],
        correct: 2
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheets",
            "Cascading Style Sheets",
            "Creative Style System",
            "Control Style Sheets"
        ],
        correct: 1
    },
    {
        question: "Which HTML tag is used to define an unordered list?",
        options: [
            "<ol>",
            "<ul>",
            "<list>",
            "<li>"
        ],
        correct: 1
    },
    {
        question: "What is the correct syntax to refer to an external script called 'app.js'?",
        options: [
            "<script href=\"app.js\">",
            "<script src=\"app.js\">",
            "<script ref=\"app.js\">",
            "<link src=\"app.js\">"
        ],
        correct: 1
    }
];

// ==========================================
// STATE MANAGEMENT
// ==========================================
// Variables to track the quiz state
let currentQuestionIndex = 0;      // Current question number (0 based)
let userScore = 0;                  // Number of correct answers
let userAnswers = [];               // Array to store user's selected answers
let quizStarted = false;            // Whether quiz has been started

// ==========================================
// DOM ELEMENTS REFERENCES
// ==========================================
// Getting references to important HTML elements for manipulation
const questionArea = document.getElementById('questionArea');
const optionsArea = document.getElementById('optionsArea');
const questionCounter = document.getElementById('questionCounter');
const progressFill = document.getElementById('progressFill');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const quizContainer = document.getElementById('quizContainer');
const resultsContainer = document.getElementById('resultsContainer');

// ==========================================
// INITIALIZATION FUNCTION
// ==========================================
// Initialize the quiz when page loads
function initializeQuiz() {
    currentQuestionIndex = 0;
    userScore = 0;
    userAnswers = new Array(quizQuestions.length).fill(null);
    quizStarted = true;

    // Hide results and show quiz
    resultsContainer.style.display = 'none';
    quizContainer.style.display = 'block';

    // Load and display first question
    displayQuestion();
    updateProgressBar();
}

// ==========================================
// DISPLAY QUESTION
// ==========================================
// Display the current question and its answer options
function displayQuestion() {
    const currentQuestion = quizQuestions[currentQuestionIndex];

    // Clear previous content
    questionArea.innerHTML = '';
    optionsArea.innerHTML = '';

    // Create and display question
    const questionTitle = document.createElement('h2');
    questionTitle.textContent = currentQuestion.question;
    questionArea.appendChild(questionTitle);

    // Create answer options
    currentQuestion.options.forEach((option, index) => {
        const optionButton = document.createElement('div');
        optionButton.className = 'answer-option';

        // Create radio input
        const radioInput = document.createElement('input');
        radioInput.type = 'radio';
        radioInput.name = 'answer';
        radioInput.value = index;
        radioInput.id = `option-${index}`;

        // Create label
        const label = document.createElement('label');
        label.htmlFor = `option-${index}`;
        label.style.flex = '1';
        label.style.cursor = 'pointer';
        label.textContent = option;

        // Check if this option was previously selected
        if (userAnswers[currentQuestionIndex] === index) {
            radioInput.checked = true;
            optionButton.classList.add('selected');
        }

        // Add click handler to update selection
        optionButton.addEventListener('click', () => {
            selectAnswer(index);
        });

        optionButton.appendChild(radioInput);
        optionButton.appendChild(label);
        optionsArea.appendChild(optionButton);
    });

    // Update button states
    updateButtonStates();
}

// ==========================================
// SELECT ANSWER
// ==========================================
// Handle when user selects an answer
function selectAnswer(optionIndex) {
    // Store the user's answer
    userAnswers[currentQuestionIndex] = optionIndex;

    // Update UI to show selection
    const allOptions = document.querySelectorAll('.answer-option');
    allOptions.forEach((option, index) => {
        option.classList.remove('selected');
        if (index === optionIndex) {
            option.classList.add('selected');
            option.querySelector('input').checked = true;
        } else {
            option.querySelector('input').checked = false;
        }
    });

    // Enable next button if not on last question
    updateButtonStates();
}

// ==========================================
// UPDATE BUTTON STATES
// ==========================================
// Update the state of navigation buttons based on current position
function updateButtonStates() {
    // Previous button: disabled on first question
    prevBtn.disabled = currentQuestionIndex === 0;

    // Next button: disabled if no answer selected, or hidden if on last question
    const hasAnswer = userAnswers[currentQuestionIndex] !== null;
    if (currentQuestionIndex === quizQuestions.length - 1) {
        nextBtn.textContent = 'Finish Quiz →';
        nextBtn.disabled = !hasAnswer;
    } else {
        nextBtn.textContent = 'Next →';
        nextBtn.disabled = !hasAnswer;
    }
}

// ==========================================
// NAVIGATE QUESTIONS
// ==========================================
// Go to previous question
function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion();
        updateProgressBar();
        updateButtonStates();
    }
}

// Go to next question or finish quiz
function nextQuestion() {
    if (currentQuestionIndex < quizQuestions.length - 1) {
        currentQuestionIndex++;
        displayQuestion();
        updateProgressBar();
        updateButtonStates();
    } else {
        // Last question - show results
        finishQuiz();
    }
}

// ==========================================
// UPDATE PROGRESS BAR
// ==========================================
// Update the progress bar and question counter
function updateProgressBar() {
    // Calculate progress percentage
    const progressPercent = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
    progressFill.style.width = progressPercent + '%';

    // Update question counter
    questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;
}

// ==========================================
// FINISH QUIZ AND CALCULATE SCORE
// ==========================================
// Calculate score and display results
function finishQuiz() {
    // Calculate score
    userScore = 0;
    userAnswers.forEach((answer, index) => {
        if (answer === quizQuestions[index].correct) {
            userScore++;
        }
    });

    // Hide quiz, show results
    quizContainer.style.display = 'none';
    resultsContainer.style.display = 'block';

    // Display score
    displayResults();
}

// ==========================================
// DISPLAY RESULTS
// ==========================================
// Show final score and review of answers
function displayResults() {
    const scorePercent = Math.round((userScore / quizQuestions.length) * 100);

    // Update score display
    document.getElementById('scorePercentage').textContent = scorePercent + '%';
    document.getElementById('finalScore').textContent = userScore;
    document.getElementById('totalQuestions').textContent = quizQuestions.length;

    // Create detailed review
    const reviewContainer = document.getElementById('resultsReview');
    reviewContainer.innerHTML = '';

    quizQuestions.forEach((question, index) => {
        const reviewItem = document.createElement('div');
        const isCorrect = userAnswers[index] === question.correct;
        reviewItem.className = `review-item ${isCorrect ? 'correct' : 'wrong'}`;

        // Question
        const questionEl = document.createElement('div');
        questionEl.className = 'review-question';
        questionEl.textContent = `${index + 1}. ${question.question}`;
        reviewItem.appendChild(questionEl);

        // User's answer
        const userAnswerEl = document.createElement('div');
        userAnswerEl.className = 'review-answer user';
        const userAnswerText = userAnswers[index] !== null 
            ? question.options[userAnswers[index]] 
            : 'Not answered';
        userAnswerEl.textContent = `Your answer: ${userAnswerText}`;
        reviewItem.appendChild(userAnswerEl);

        // Correct answer (if user was wrong)
        if (!isCorrect) {
            const correctAnswerEl = document.createElement('div');
            correctAnswerEl.className = 'review-answer correct';
            correctAnswerEl.textContent = `Correct answer: ${question.options[question.correct]}`;
            reviewItem.appendChild(correctAnswerEl);
        }

        reviewContainer.appendChild(reviewItem);
    });
}

// ==========================================
// RESTART QUIZ
// ==========================================
// Reset and start quiz over
function restartQuiz() {
    initializeQuiz();
}

// ==========================================
// EVENT LISTENERS
// ==========================================
// Navigation button click handlers
nextBtn.addEventListener('click', nextQuestion);
prevBtn.addEventListener('click', previousQuestion);

// Initialize quiz when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeQuiz);

// ==========================================
// KEYBOARD SHORTCUTS (Optional)
// ==========================================
// Allow users to navigate with arrow keys
document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight' && !nextBtn.disabled && quizStarted) {
        nextQuestion();
    } else if (event.key === 'ArrowLeft' && !prevBtn.disabled && quizStarted) {
        previousQuestion();
    }
});
