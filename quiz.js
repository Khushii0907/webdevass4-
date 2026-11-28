//Quiz Questions Array
const quizQuestions = [
    {
        question: "What is the capital of India?",
        answer: "new delhi"
    },
    {
        question: "Which language is used for web development?",
        answer: "javascript"
    },
    {
        question: "What is 5 + 3?",
        answer: "8"
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        answer: "let"
    },
    {
        question: "What is the full form of HTML?",
        answer: "hypertext markup language"
    }
];

// Function to run the quiz
function runQuiz() {
    let score = 0;

    // Loop through all questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // Take input from user
        let userAnswer = prompt(quizQuestions[i].question);

        // Normalize the input
        userAnswer = userAnswer.toLowerCase().trim();

        // Check the answer
        if (userAnswer === quizQuestions[i].answer) {
            score++;
            alert("Correct answer! ");
        } else {
            alert(
                "Wrong answer! \nCorrect answer: " +
                quizQuestions[i].answer
            );
        }
    }

    // Display final score
    alert(
        "Quiz Completed! \nYour score is: " +
        score + " out of " + quizQuestions.length
    );
}

// Start the quiz
runQuiz();