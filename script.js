// Load data from localStorage
let problems = JSON.parse(localStorage.getItem("problems")) || [];
let currentFilter = "all";

// Save to storage
function saveData() {
    localStorage.setItem("problems", JSON.stringify(problems));
}

// Add problem
document.getElementById("addBtn").addEventListener("click", () => {
    const title = document.getElementById("title").value.trim();
    const description = document.getElementById("description").value.trim();

    if (!title || !description) {
        alert("Please fill in all fields!");
        return;
    }

    const newProblem = {
        id: Date.now(),
        title,
        description,
        status: "pending",
        createdAt: new Date().toLocaleString()
    };

    problems.push(newProblem);
    saveData();
    displayProblems();

    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
});

// Display problems
function displayProblems() {
    const container = document.getElementById("problemsContainer");
    container.innerHTML = "";

    let filtered = problems;

    if (currentFilter === "pending") {
        filtered = problems.filter(p => p.status === "pending");
    } else if (currentFilter === "solved") {
        filtered = problems.filter(p => p.status === "solved");
    }

    if (filtered.length === 0) {
        container.innerHTML = "<p>No problems found.</p>";
        return;
    }

    filtered.forEach(problem => {
        const card = document.createElement("div");
        card.className = `card ${problem.status}`;

        card.innerHTML = `
            <h3>${problem.title}</h3>
            <p>${problem.description}</p>
            <p class="status">Status: ${problem.status}</p>
            <p class="timestamp">Posted: ${problem.createdAt}</p>

            <button onclick="toggleStatus(${problem.id})">
                ${problem.status === "pending" ? "Mark as Solved ✔️" : "Mark as Pending ⏳"}
            </button>

            <button onclick="deleteProblem(${problem.id})">
                Delete 🗑️
            </button>
        `;

        container.appendChild(card);
    });
}

// Toggle status
function toggleStatus(id) {
    problems = problems.map(problem => {
        if (problem.id === id) {
            problem.status = problem.status === "pending" ? "solved" : "pending";
        }
        return problem;
    });

    saveData();
    displayProblems();
}

// Delete problem
function deleteProblem(id) {
    if (confirm("Are you sure you want to delete this problem?")) {
        problems = problems.filter(problem => problem.id !== id);
        saveData();
        displayProblems();
    }
}

// Filter problems
function filterProblems(type) {
    currentFilter = type;
    displayProblems();
}

// Initial load
displayProblems();
