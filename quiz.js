 // Quiz Questions Data
 const questions = [
    {
        question: "What is the capital of France?",
        options: ["Paris", "London", "Madrid", "Berlin"],
        answer: "Paris",   
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        answer: "Mars",
    },
    {
        question: "Who wrote the play 'Romeo & Juliet'?",
        options: ["William Shakespeare", "Charles Dickens", "Jane Austen", "Mark Twain"],
        answer: "William Shakespeare",
    },
    {
        question: "What is the largest ocean on Earth?",
        options: ["Atlantic Ocean", "Pacific Ocean", "Indian Ocean", "Antarctic Ocean"],
        answer: "Pacific Ocean",
    },
    {
        question: "Which element has the symbol 'O'?",
        options: ["Nitrogen", "Helium", "Oxygen", "Phosphorus"],
        answer: "Oxygen",
    },
    {
        question: "In which year did World War II end?",
        options: ["1943", "1945", "1947", "1949"],
        answer: "1945",
    },
    {
        question: "What is the largest mammal in the world?",
        options: ["Blue Whale", "Hippopotamus", "African Element", "Giraffe"],
        answer: "Blue Whale",
    },
    {
        question: "Which country is known as the Land of Rising Sun?",
        options: ["Japan", "India", "Norway", "Indonesia"],
        answer: "Japan",
    },
    {
        question: "Who painted the Mona Lisa?",
        options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
        answer: "Leonardo da Vinci",
    },
    {
        question: "What is the currency of Japan?",
        options: ["Yuan", "Dollar", "Yen", "Taka"],
        answer: "Yen",
    }
 ];

 // DOM Elements
 const startScreen = document.getElementById('start-screen');
 const quizScreen = document.getElementById('quiz-screen');
 const resultsScreen = document.getElementById('results-screen');
 const startBtn = document.getElementById('start-btn'); 
 const nextBtn = document.getElementById("next-btn");
 const restartBtn = document.getElementById('restart-btn');
 const questionCountElement = document.getElementById('question-count');
 const questionTextElement = document.getElementById('question-text');
 const optionsContainer = document.getElementById('options-container');
 const scoreValueElement = document.getElementById('score-value');
 const resultsMessageElement = document.getElementById('results-message');
 const progressBar = document.getElementById('progress-bar');
 
// Quiz State Variables
let currentQuestionIndex = 0;
let score = 0;
let selectedOption = null;

// Initialize the quiz
function initQuiz() {
   currentQuestionIndex = 0;
   score = 0;
   showQuestion();
}

// Show the current question
function showQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    questionCountElement.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
    questionTextElement.textContent = currentQuestion.question;

// Update progress bar
progressBar.style.width = `${((currentQuestionIndex + 1) / questions.length) * 100}%`;

// Clear previous options
optionsContainer.innerHTML = '';

// Add new options
currentQuestion.options.forEach(option => {
    const optionElement = document.createElement('div');
    optionElement.classList.add('option');
    optionElement.textContent = option;
    optionElement.addEventListener('click', () => selectOption (optionElement, option));
    optionsContainer.appendChild(optionElement);
});

// Reset next button text
if (currentQuestionIndex === questions.length - 1) {
    nextBtn.textContent = 'Finish Quiz';
} else {
    nextBtn.textContent = 'Next Question';
}

// Reset selected option
selectedOption = null;

}

// Handle Option Selection
function selectOption(optionElement, option) {
    // Remove previous selection
    const options = document.querySelectorAll('.option');
    options.forEach(opt => {
        opt.classList.remove('selected');
        opt.classList.remove('correct');
        opt.classList.remove('incorrect');
    });

    // Mark Selected Option
    optionElement.classList.add('selected');
    selectedOption = option;

    const currentQuestion = questions[currentQuestionIndex];

    // Check if selected option is correct
    if (option === currentQuestion.answer) {
        optionElement.classList.add('correct');
    } else {
        optionElement.classList.add('incorrect');
    }

    // Highlight correct answer
    options.forEach(opt => {
        if (opt.textContent === currentQuestion.answer) {
            opt.classList.add('correct');
        }
    });
}

// Show Results
function showResults() {
    scoreValueElement.textContent = `${score}/${questions.length}`;

    // Set message based on score
    if(score === questions.length) {
        resultsMessageElement.textContent = "Perfect! You got all questions right. You're a genius!";
    } else if (score >= questions.length * 0.7) {
       resultsMessageElement.textContent = "Great job! You have excellent general knowledge.";
    } else if (score >= questions.length * 0.5) {
        resultsMessageElement.textContent = "Good effort! You know quite a bit about various topics.";
    } else {
        resultsMessageElement.textContent = "Keep learning! You can try again to improve your score.";
    }

    // Show results screen 
    quizScreen.style.display = 'none';
    resultsScreen.style.display = 'block';
}

// Event Listeners
startBtn.addEventListener('click', () => {
    startScreen.style.display = 'none';
    quizScreen.style.display = 'block';
    initQuiz();
});    

nextBtn.addEventListener('click', () => {
    if (selectedOption) {
        // Check if answer is correct 
        if (selectedOption === questions[currentQuestionIndex].answer) {
            score++; 
        }

        // Move to next question or show results 
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion();
        } else {
            showResults();
        } 
    } else {
          alert('Please select an answer before proceeding.');
            }
        });

        restartBtn.addEventListener('click', () => {
            resultsScreen.style.display = 'none';
            startScreen.style.display = 'block';
        });
  




    