/* ============================================
   SIMPLE CALCULATOR - JAVASCRIPT
   Basic Arithmetic Calculator Logic
   ============================================ */

// Get the display element
const display = document.getElementById('display');

// Variable to store the current display value
let currentInput = '0';
let previousInput = '';
let operation = null;
let shouldResetDisplay = false;

// Function to append a number or decimal point
function appendNumber(num) {
    // If display shows 0 and we're adding a number (not decimal), replace it
    if (currentInput === '0' && num !== '.') {
        currentInput = num;
    } else if (num === '.' && currentInput.includes('.')) {
        // Prevent multiple decimal points
        return;
    } else {
        currentInput += num;
    }
    
    // Update display
    updateDisplay();
}

// Function to append an operator
function appendOperator(op) {
    // If no number has been entered, return
    if (currentInput === '0' && previousInput === '') {
        return;
    }
    
    // If we already have an operation pending, calculate first
    if (operation !== null && !shouldResetDisplay) {
        calculate();
    }
    
    // Store the current input and operator
    previousInput = currentInput;
    operation = op;
    shouldResetDisplay = true;
}

// Function to calculate the result
function calculate() {
    // Don't calculate if we don't have all required values
    if (operation === null || previousInput === '') {
        return;
    }
    
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    let result;
    
    // Perform the operation
    switch (operation) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            // Handle division by zero
            if (current === 0) {
                currentInput = 'Error: Division by Zero';
                updateDisplay();
                operation = null;
                previousInput = '';
                shouldResetDisplay = true;
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }
    
    // Store result and reset for next operation
    currentInput = result.toString();
    operation = null;
    previousInput = '';
    shouldResetDisplay = true;
    
    updateDisplay();
}

// Function to clear the display
function clearDisplay() {
    currentInput = '0';
    previousInput = '';
    operation = null;
    shouldResetDisplay = false;
    updateDisplay();
}

// Function to delete the last character
function deleteLast() {
    if (currentInput === 'Error: Division by Zero') {
        clearDisplay();
        return;
    }
    
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    
    updateDisplay();
}

// Function to update the display
function updateDisplay() {
    display.value = currentInput;
}

// Initialize display on page load
window.addEventListener('DOMContentLoaded', function() {
    updateDisplay();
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
