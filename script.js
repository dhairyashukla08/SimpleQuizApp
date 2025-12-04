document.addEventListener("DOMContentLoaded", function () {
  let quizData = {
    sections: [
      {
        name: "General Knowledge",
        questions: [
          {
            question: "What is the capital of France?",
            questionType: "mcq",
            options: ["Rome", "Berlin", "Paris", "Madrid"],
            answer: "Paris",
          },
          {
            question: "Which planet is known as the 'Red Planet'?",
            questionType: "mcq",
            options: ["Earth", "Mars", "Jupiter", "Venus"],
            answer: "Mars",
          },
          {
            question: "What is the largest ocean on Earth?",
            questionType: "text",
            answer: "Pacific Ocean",
          },
          {
            question: "How many continents are there in the world?",
            questionType: "number",
            answer: "7",
          },
          {
            question: "Who painted the Mona Lisa?",
            questionType: "mcq",
            options: [
              "Vincent van Gogh",
              "Pablo Picasso",
              "Leonardo da Vinci",
              "Claude Monet",
            ],
            answer: "Leonardo da Vinci",
          },
          {
            question: "What is the longest river in the world?",
            questionType: "text",
            answer: "Nile",
          },
          {
            question: "What is the chemical symbol for gold?",
            questionType: "text",
            answer: "Au",
          },
          {
            question: "Which country is home to the kangaroo?",
            questionType: "mcq",
            options: ["New Zealand", "Australia", "South Africa", "Canada"],
            answer: "Australia",
          },
          {
            question: "In which year did the Titanic sink?",
            questionType: "number",
            answer: "1912",
          },
          {
            question: "What is the highest mountain peak in the world?",
            questionType: "text",
            answer: "Mount Everest",
          },
          {
            question: "What is the currency of Japan?",
            questionType: "mcq",
            options: ["Yuan", "Won", "Yen", "Dollar"],
            answer: "Yen",
          },
        ],
      },
      {
        name: "Science",
        questions: [
          {
            question: "What is the powerhouse of the cell?",
            questionType: "mcq",
            options: ["Nucleus", "Ribosome", "Mitochondria", "Cytoplasm"],
            answer: "Mitochondria",
          },
          {
            question: "What process do plants use to make their own food?",
            questionType: "text",
            answer: "Photosynthesis",
          },
          {
            question:
              "What is the approximate speed of light in a vacuum (in km/s)?",
            questionType: "number",
            answer: "300000",
          },
          {
            question: "Which gas do humans primarily exhale?",
            questionType: "mcq",
            options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
            answer: "Carbon Dioxide",
          },
          {
            question: "The boiling point of water in degrees Celsius is:",
            questionType: "number",
            answer: "100",
          },
          {
            question: "What force keeps planets in orbit around the Sun?",
            questionType: "text",
            answer: "Gravity",
          },
          {
            question: "Which element has the atomic number 1?",
            questionType: "mcq",
            options: ["Helium", "Oxygen", "Hydrogen", "Carbon"],
            answer: "Hydrogen",
          },
          {
            question: "What is the SI unit of electric current?",
            questionType: "text",
            answer: "Ampere",
          },
          {
            question:
              "Which part of the human eye contains photoreceptor cells?",
            questionType: "text",
            answer: "Retina",
          },
          {
            question: "How many bones are in the average adult human body?",
            questionType: "number",
            answer: "206",
          },
          {
            question:
              "Which type of rock is formed from the cooling and solidification of molten magma or lava?",
            questionType: "mcq",
            options: ["Sedimentary", "Metamorphic", "Igneous", "Fossil"],
            answer: "Igneous",
          },
        ],
      },
      {
        name: "Mathematics",
        questions: [
          {
            question:
              "What is the value of $\\pi$ (pi) rounded to two decimal places?",
            questionType: "number",
            answer: "3.14",
          },
          {
            question: "What is the square root of 81?",
            questionType: "number",
            answer: "9",
          },
          {
            question:
              "If a triangle has angles 45° and 90°, what is the third angle (in degrees)?",
            questionType: "number",
            answer: "45",
          },
          {
            question: "What is the result of $5 \\times (8 - 3)$?",
            questionType: "number",
            answer: "25",
          },
          {
            question: "What is the name of a polygon with eight sides?",
            questionType: "text",
            answer: "Octagon",
          },
          {
            question: "What is 15% of 200?",
            questionType: "number",
            answer: "30",
          },
          {
            question: "If $2x + 5 = 15$, what is the value of $x$?",
            questionType: "number",
            answer: "5",
          },
          {
            question:
              "The perimeter of a square with a side length of 6 cm is (in cm):",
            questionType: "number",
            answer: "24",
          },
          {
            question:
              "What type of number can be written as a fraction $p/q$ where $q \\neq 0$?",
            questionType: "text",
            answer: "Rational",
          },
          {
            question:
              "What is the next number in the sequence: 2, 4, 8, 16, ...",
            questionType: "number",
            answer: "32",
          },
          {
            question:
              "What is the term for a line segment that passes through the center of a circle and has its endpoints on the circle?",
            questionType: "mcq",
            options: ["Radius", "Tangent", "Chord", "Diameter"],
            answer: "Diameter",
          },
        ],
      },
      {
        name: "Indian History",
        questions: [
          {
            question: "Who is known as the 'Father of the Nation' in India?",
            questionType: "text",
            answer: "Mahatma Gandhi",
          },
          {
            question: "In which year did India gain independence?",
            questionType: "number",
            answer: "1947",
          },
          {
            question: "Which dynasty built the Taj Mahal?",
            questionType: "mcq",
            options: ["Maurya", "Mughal", "Gupta", "Chola"],
            answer: "Mughal",
          },
          {
            question: "The battle of Panipat (First) was fought in which year?",
            questionType: "number",
            answer: "1526",
          },
          {
            question: "Who was the first Prime Minister of India?",
            questionType: "text",
            answer: "Jawaharlal Nehru",
          },
          {
            question:
              "The famous slogan 'Swaraj is my birthright, and I shall have it' was given by whom?",
            questionType: "text",
            answer: "Bal Gangadhar Tilak",
          },
          {
            question:
              "The ancient Indus Valley Civilization flourished primarily along the banks of which river?",
            questionType: "mcq",
            options: ["Ganges", "Yamuna", "Indus", "Brahmaputra"],
            answer: "Indus",
          },
          {
            question: "The Quit India Movement was launched in which year?",
            questionType: "number",
            answer: "1942",
          },
          {
            question: "Who was the founder of the Maurya Empire?",
            questionType: "text",
            answer: "Chandragupta Maurya",
          },
          {
            question: "Which Indian state was historically known as Magadha?",
            questionType: "mcq",
            options: ["Maharashtra", "Bihar", "Rajasthan", "Tamil Nadu"],
            answer: "Bihar",
          },
          {
            question:
              "The Third Battle of Panipat took place in which century?",
            questionType: "number",
            answer: "18",
          },
        ],
      },
    ],
  };
  initSections();
  function initSections() {
    const sections = document.querySelectorAll(".section");
    sections.forEach((section) => {
      section.addEventListener("click", function () {
        let sectionNumber = parseInt(section.getAttribute("data-section"));
        startQuiz(sectionNumber);
      });
    });
  }

  function startQuiz(index) {
  const currentQuestions = quizData.sections[index].questions;
  let currentQuestionIndex = 0;
  let score = 0;
  let answerSelected = false;

  document.getElementById("quiz-container").style.display = "none";
  document.getElementById("question-container").style.display = "block";
  document.getElementById("question-container").innerHTML = `
    <p id="score">Score: 0</p>
    <div id="question"></div>
    <div id="options"></div>
    <button id="next-button">Next</button>`;

  // **SOLUTION 1: Use onclick instead of addEventListener to avoid accumulation**
  document.getElementById("next-button").onclick = nextQuestion;

  showQuestions();

  function showQuestions() {
    const question = currentQuestions[currentQuestionIndex];
    const questionElement = document.getElementById("question");
    const optionElement = document.getElementById("options");

    questionElement.textContent = question.question;
    optionElement.innerHTML = "";

    if (question.questionType === "mcq") {
      question.options.forEach((option) => {
        const optionDiv = document.createElement("div");
        optionDiv.textContent = option;
        optionDiv.addEventListener("click", function () {
          if (!answerSelected) {
            answerSelected = true;
            optionElement.querySelectorAll("div").forEach(div => {
              div.classList.remove("selected");
            });
            optionDiv.classList.add("selected");
            checkAnswer(option, question.answer);
          }
        });
        optionElement.appendChild(optionDiv);
      });
    } else {
      const inputElement = document.createElement("input");
      inputElement.type = question.questionType === "number" ? "number" : "text";
      const submitButton = document.createElement("button");
      submitButton.textContent = "Submit Answer";
      submitButton.className = "submit-answer";

      submitButton.onclick = () => {
        if (!answerSelected) {
          answerSelected = true;
          checkAnswer(inputElement.value.toString().trim(), question.answer.toString().trim());
        }
      };
      optionElement.appendChild(inputElement);
      optionElement.appendChild(submitButton);
    }

    // **Display current question number for debugging**
    questionElement.innerHTML += `<br><small>Question ${currentQuestionIndex + 1} of ${currentQuestions.length}</small>`;
  }

  function checkAnswer(givenAnswer, correctAnswer) {
    const feedbackElement = document.createElement("div");
    feedbackElement.id = "feedback";
    if (givenAnswer === correctAnswer || 
        givenAnswer.toLowerCase() === correctAnswer.toLowerCase()) {
      score++;
      feedbackElement.textContent = "✅ Correct!";
      feedbackElement.style.color = "green";
    } else {
      feedbackElement.textContent = `❌ Wrong. Correct: ${correctAnswer}`;
      feedbackElement.style.color = "red";
    }
    document.getElementById("options").appendChild(feedbackElement);
    updateScore();
  }

  function updateScore() {
    document.getElementById("score").textContent = `Score: ${score}`;
  }

  function nextQuestion() {
    console.log(`Current index: ${currentQuestionIndex}, Total: ${currentQuestions.length}`); // Debug
    if (currentQuestionIndex === currentQuestions.length - 1) {
      endQuiz();
    } else {
      answerSelected = false;
      currentQuestionIndex++;
      showQuestions();
    }
  }

  function endQuiz() {
    document.getElementById("question-container").innerHTML = `
      <h2>Quiz Complete! 🎉</h2>
      <p>Score: ${score} / ${currentQuestions.length}</p>
      <p>Percentage: ${Math.round((score / currentQuestions.length) * 100)}%</p>
      <button id="home-button">🏠 Home</button>`;
    
    document.getElementById("home-button").onclick = () => {
      document.getElementById("quiz-container").style.display = "grid";
      document.getElementById("question-container").style.display = "none";
    };
  }
}

});
