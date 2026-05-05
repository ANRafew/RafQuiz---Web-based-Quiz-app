let questions = []; 
let currentIndex = 0; 
let score = 0; 

async function fetchQuestions() { 
    try { 
    const res = await 
fetch("https://opentdb.com/api.php?amount=5&category=9&difficulty=easy&type=multiple"); 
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
    document.getElementById("answers").innerHTML = ""; 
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
    document.getElementById("score").innerText = "Score: " + score; 
    currentIndex++; 
    showQuestion(); 
} 

fetchQuestions(); 