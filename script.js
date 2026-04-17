let questions = [
    {
        q: "What is 5 + 3?",
        options: ["6", "8", "9", "7"],
        ans: 1
    }
];

let index = 0;

function loadQuestion() {
    let q = questions[index];
    document.getElementById("question").innerText = q.q;

    let html = "";
    q.options.forEach((opt, i) => {
        html += `<button onclick="check(${i})">${opt}</button>`;
    });

    document.getElementById("options").innerHTML = html;
}

function check(choice) {
    let correct = questions[index].ans;

    document.getElementById("result").innerText =
        choice === correct ? "Correct!" : "Wrong!";

    setTimeout(() => {
        index++;
        if (index < questions.length) {
            loadQuestion();
            document.getElementById("result").innerText = "";
        } else {
            document.getElementById("question").innerText = "Quiz Finished";
            document.getElementById("options").innerHTML = "";
        }
    }, 1000);
}

function toggleTheme() {
    document.body.classList.toggle("dark");
}

/* MODAL FUNCTIONS */
function openModal() {
    document.getElementById("modal").style.display = "block";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

function addQuestion() {
    let q = document.getElementById("newQ").value;
    let options = [
        opt1.value, opt2.value, opt3.value, opt4.value
    ];
    let ans = parseInt(document.getElementById("ans").value) - 1;

    questions.push({ q, options, ans });

    closeModal();
    alert("Added!");
}

loadQuestion();