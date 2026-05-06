if (performance.navigation.type === performance.navigation.TYPE_RELOAD) {
    window.location.href = "index.html";
  }
let questions = []; 
let currentIndex = 0; 
let score = 0; 

async function fetchQuestions() { 
    try { 
    const res = await 
fetch("https://opentdb.com/api.php?amount=10&category=17&difficulty=medium&type=multiple"); 
    const data = await res.json(); 
    questions = data.results; 
    showQuestion(); 
    } catch (err) { 
    document.getElementById("question").innerText = "Failed to load questions."; 
    } 
} 

function showQuestion() { 
    if (currentIndex >= questions.length) { 
    document.getElementById("question").innerText = "Quiz Finished!"; 
    document.getElementById("answers").innerHTML = `
                <button 
                    onclick="window.location.href='quizpage.html'" 
                    class="flex items-center justify-center 
                            bg-blue-800 text-white text-2xl font-serif 
                            rounded-full hover:bg-sky-800 transition outline-double border-2">
                    Try Again
                </button>
                <button 
                    onclick="window.location.href='index.html'" 
                    class="flex items-center justify-center 
                            bg-blue-800 text-white text-2xl font-serif 
                            rounded-full hover:bg-sky-800 transition outline-double border-2">
                    Home
                </button>`; 
    
    return; 
    } 

    const q = questions[currentIndex]; 
    document.getElementById("question").innerHTML = q.question; 

    const answers = [...q.incorrect_answers, q.correct_answer]; 
    answers.sort(() => Math.random() - 0.5); 

    const answersDiv = document.getElementById("answers"); 
    answersDiv.innerHTML = ""; 
    answers.forEach(ans => { 
    const btn = document.createElement("button"); 
    btn.innerHTML = ans; 
    btn.onclick = () => handleAnswer(ans, q.correct_answer); 
    answersDiv.appendChild(btn); 
    }); 
} 

function handleAnswer(selected, correct) { 
    if (selected === correct) { 
    score++; 
    } 
    document.getElementById("score").innerText = "Score: " + score + "/10"; 
    currentIndex++; 
    showQuestion(); 
} 

fetchQuestions(); 

function openCard() {
  document.getElementById("card").classList.remove("hidden");
}

function closeCard() {
  document.getElementById("card").classList.add("hidden");
}
