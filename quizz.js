// --------------------------------------
// Lab Assignment 4 - JavaScript Quiz Game
// --------------------------------------

// 1. Quiz Questions Array
const quizQuestions = [
    {
        question: "What is the capital of India?",
        answer: "delhi"
    },
    {
        question: "What does HTML stand for?",
        answer: "hypertext markup language"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "Who is the founder of Microsoft?",
        answer: "bill gates"
    },
    {
        question: "What keyword is used to declare a variable in JavaScript?",
        answer: "let"
    }
];

// 2. Function to Run the Quiz
function runQuiz() {
    let score = 0;  // 3. Score Initialization

    // 4. Loop through questions
    for (let i = 0; i < quizQuestions.length; i++) {
        let userInput = prompt(quizQuestions[i].question);  // 5. Prompt user

        if (userInput === null) {
            alert("Quiz stopped.");
            return;
        }

        // 6. Normalize user input
        userInput = userInput.toLowerCase().trim();

        // 7. Check the answer
        if (userInput === quizQuestions[i].answer) {
            score++;
            alert("✅ Correct!");
        } else {
            alert("❌ Wrong! Correct answer: " + quizQuestions[i].answer);
        }
    }

    // 8. Final Score
    alert("🎉 Quiz Finished!\nYour Score: " + score + " / " + quizQuestions.length);
}

// 9. Run in console  
runQuiz();
