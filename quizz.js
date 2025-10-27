     const questions = [
            {
                question: "Which is the largest animal in the world?",
                answer: [
                    {text: "Shark", correct: false},
                    {text: "Blue whale", correct: true},
                    {text: "Elephant", correct: false},
                    {text: "Giraffe", correct: false},
                ]
            },
            {
                question: "What is the capital city of France?",
                answer: [
                    {text: "Berlin", correct: false},
                    {text: "Rome", correct: false},
                    {text: "Paris", correct: true},
                    {text: "Tokyo", correct: false},
                ]
            },
            {
                question: "Which planet is known as the 'Morning Star' or 'Evening Star'?",
                answer: [
                    {text: "Mars", correct: false},
                    {text: "Venus", correct: true},
                    {text: "Jupiter", correct: false},
                    {text: "Mercury", correct: false},
                ]
            },
            {
                question: "What is the chemical symbol for water?",
                answer: [
                    {text: "O2", correct: false},
                    {text: "CO2", correct: false},
                    {text: "H2O", correct: true},
                    {text: "NaCl", correct: false},
                ]
            },
            {
                question: "Who painted the Mona Lisa?",
                answer: [
                    {text: "Vincent van Gogh", correct: false},
                    {text: "Leonardo da Vinci", correct: true},
                    {text: "Pablo Picasso", correct: false},
                    {text: "Claude Monet", correct: false}
                ]
            },
            {
                question: "What is the hardest natural substance on Earth?",
                answer: [
                    {text: "Gold", correct: false},
                    {text: "Iron", correct: false},
                    {text: "Quartz", correct: false},
                    {text: "Diamond", correct: true}
                ]
            },
            {
                question: "How many seconds are there in one hour?",
                answer: [
                    {text: "60", correct: false},
                    {text: "3600", correct: true},
                    {text: "360", correct: false},
                    {text: "600", correct: false}
                ]
            },
            {
                question: "Which gas do plants absorb from the atmosphere?",
                answer: [
                    {text: "Oxygen", correct: false},
                    {text: "Nitrogen", correct: false},
                    {text: "Carbon Dioxide", correct: true},
                    {text: "Helium", correct: false}
                ]
            },
            {
                question: "What is the main component of the sun?",
                answer: [
                    {text: "Iron and Rock", correct: false},
                    {text: "Helium and Oxygen", correct: false},
                    {text: "Hydrogen and Helium", correct: true},
                    {text: "Carbon and Nitrogen", correct: false}
                ]
            },
            {
                question: "Which continent is the largest by land area?",
                answer: [
                    {text: "Africa", correct: false},
                    {text: "North America", correct: false},
                    {text: "Asia", correct: true},
                    {text: "Europe", correct: false}
                ]
            },
            {
                question: "The Great Wall is primarily located in which country?",
                answer: [
                    {text: "India", correct: false},
                    {text: "Japan", correct: false},
                    {text: "China", correct: true},
                    {text: "Russia", correct: false}
                ]
            }
        ];

        const questionElement = document.getElementById("question");
        const answerButtons = document.getElementById("answer-buttons");
        const nextButton = document.getElementById("next-btn");

        let currentQuestionIndex=0;
        let score = 0;

        function startQuiz(){
            currentQuestionIndex=0;
            score=0;
            nextButton.innerHTML="Next";
            showQuestion();
        }
        function showQuestion(){
            resetState();
            let currentQuestion = questions[currentQuestionIndex];
            let questionNo = currentQuestionIndex+1;
            questionElement.innerHTML = questionNo+" "+currentQuestion.question;

            currentQuestion.answer.forEach(answer => {
                const button = document.createElement("button");
                button.innerHTML =answer.text;
                button.classList.add("btn");
                answerButtons.appendChild(button);
                if(answer.correct){
                    button.dataset.correct =answer.correct;
                }
                button.addEventListener("click",selectAnswer);
            });
        }
        function resetState(){
            nextButton.style.display ="none";
            while(answerButtons.firstChild){
                answerButtons.removeChild(answerButtons.firstChild);
            }
        }
        function selectAnswer(e){
            const selectBtn =e.target;
            const isCorrect =selectBtn.dataset.correct === "true";

            if(isCorrect){
                selectBtn.classList.add("correct");
                score++;
            }else{
                selectBtn.classList.add("incorrect");
            }

            Array.from(answerButtons.children).forEach(button =>{
                if(button.dataset.correct === "true"){
                    button.classList.add("correct");
                }
                button.disabled =true;
            });
            nextButton.style.display ="block";
        }
        function handleNextButton(){
            currentQuestionIndex++;
            if(currentQuestionIndex < questions.length){
                showQuestion();
            }else{
                showScore()
            }
        }

        function showScore(){
            resetState();
            questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
            nextButton.innerHTML ="Play Again";
            nextButton.style.display ="block";
        }

        nextButton.addEventListener("click",()=>{
            if(currentQuestionIndex < questions.length){
                handleNextButton();
            }else{
                startQuiz();
            }
        })
        startQuiz();
