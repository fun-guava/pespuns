// SETUP THE GRID
const grid = document.querySelector(".grid");
const cols = 17;
const rows = 17;
const verifyBtn = document.getElementById("verify-btn");
const fillCorrect = document.getElementById("fill-correct");
const fillWrong = document.getElementById("fill-wrong");



for (let row = 0; row < rows ; row++) {
    for (let col = 0; col < cols ; col++) {
        const cell = document.createElement("div");
        cell.classList.add("black_cell");
        cell.setAttribute("data-row", row);
        cell.setAttribute("data-col", col);
        cell.setAttribute("data-index", `${row}_${col}`);
        grid.appendChild(cell);
    }
}


// // If you want to create the coordinates

// for (let row = 1; row < rows ; row++) {
//     const cell = document.querySelector(`[data-index="${row}_0"]`);
//     cell.innerHTML = row;
// }

// for (let col = 1; col < cols ; col++) {
//     const cell = document.querySelector(`[data-index="0_${col}"]`);
//     cell.innerHTML = String.fromCharCode(64 + col);
// }


const letterCells = [
{row: 0, col: 16, solution:'P', status:'empty'},
{row: 1, col: 16, solution:'L', status:'empty'},
{row: 2, col: 0, solution:'P', status:'empty'},
{row: 2, col: 3, solution:'M', status:'empty'},
{row: 2, col: 4, solution:'A', status:'empty'},
{row: 2, col: 5, solution:'N', status:'empty'},
{row: 2, col: 6, solution:'I', status:'empty'},
{row: 2, col: 7, solution:'F', status:'empty'},
{row: 2, col: 8, solution:'I', status:'empty'},
{row: 2, col: 9, solution:'E', status:'empty'},
{row: 2, col: 10, solution:'S', status:'empty'},
{row: 2, col: 11, solution:'T', status:'empty'},
{row: 2, col: 12, solution:'A', status:'empty'},
{row: 2, col: 16, solution:'A', status:'empty'},
{row: 3, col: 0, solution:'R', status:'empty'},
{row: 3, col: 4, solution:'M', status:'empty'},
{row: 3, col: 16, solution:'I', status:'empty'},
{row: 4, col: 0, solution:'E', status:'empty'},
{row: 4, col: 3, solution:'M', status:'empty'},
{row: 4, col: 4, solution:'A', status:'empty'},
{row: 4, col: 5, solution:'R', status:'empty'},
{row: 4, col: 6, solution:'X', status:'empty'},
{row: 4, col: 7, solution:'I', status:'empty'},
{row: 4, col: 8, solution:'P', status:'empty'},
{row: 4, col: 9, solution:'A', status:'empty'},
{row: 4, col: 10, solution:'N', status:'empty'},
{row: 4, col: 16, solution:'N', status:'empty'},
{row: 5, col: 0, solution:'S', status:'empty'},
{row: 5, col: 2, solution:'M', status:'empty'},
{row: 5, col: 4, solution:'N', status:'empty'},
{row: 5, col: 8, solution:'A', status:'empty'},
{row: 5, col: 16, solution:'I', status:'empty'},
{row: 6, col: 0, solution:'I', status:'empty'},
{row: 6, col: 2, solution:'A', status:'empty'},
{row: 6, col: 4, solution:'D', status:'empty'},
{row: 6, col: 6, solution:'S', status:'empty'},
{row: 6, col: 7, solution:'T', status:'empty'},
{row: 6, col: 8, solution:'R', status:'empty'},
{row: 6, col: 9, solution:'A', status:'empty'},
{row: 6, col: 10, solution:'S', status:'empty'},
{row: 6, col: 11, solution:'B', status:'empty'},
{row: 6, col: 12, solution:'O', status:'empty'},
{row: 6, col: 13, solution:'U', status:'empty'},
{row: 6, col: 14, solution:'R', status:'empty'},
{row: 6, col: 15, solution:'D', status:'empty'},
{row: 6, col: 16, solution:'E', status:'empty'},
{row: 7, col: 0, solution:'D', status:'empty'},
{row: 7, col: 2, solution:'R', status:'empty'},
{row: 7, col: 4, solution:'E', status:'empty'},
{row: 7, col: 6, solution:'U', status:'empty'},
{row: 7, col: 8, solution:'L', status:'empty'},
{row: 7, col: 12, solution:'N', status:'empty'},
{row: 7, col: 16, solution:'R', status:'empty'},
{row: 8, col: 0, solution:'A', status:'empty'},
{row: 8, col: 2, solution:'X', status:'empty'},
{row: 8, col: 4, solution:'M', status:'empty'},
{row: 8, col: 6, solution:'J', status:'empty'},
{row: 8, col: 8, solution:'E', status:'empty'},
{row: 8, col: 12, solution:'L', status:'empty'},
{row: 8, col: 16, solution:'E', status:'empty'},
{row: 9, col: 0, solution:'N', status:'empty'},
{row: 9, col: 2, solution:'I', status:'empty'},
{row: 9, col: 4, solution:'E', status:'empty'},
{row: 9, col: 6, solution:'I', status:'empty'},
{row: 9, col: 8, solution:'M', status:'empty'},
{row: 9, col: 12, solution:'Y', status:'empty'},
{row: 9, col: 15, solution:'C', status:'empty'},
{row: 10, col: 0, solution:'C', status:'empty'},
{row: 10, col: 1, solution:'O', status:'empty'},
{row: 10, col: 2, solution:'M', status:'empty'},
{row: 10, col: 3, solution:'U', status:'empty'},
{row: 10, col: 4, solution:'N', status:'empty'},
{row: 10, col: 5, solution:'H', status:'empty'},
{row: 10, col: 6, solution:'A', status:'empty'},
{row: 10, col: 7, solution:'O', status:'empty'},
{row: 10, col: 8, solution:'E', status:'empty'},
{row: 10, col: 9, solution:'U', status:'empty'},
{row: 10, col: 10, solution:'R', status:'empty'},
{row: 10, col: 11, solution:'O', status:'empty'},
{row: 10, col: 12, solution:'P', status:'empty'},
{row: 10, col: 13, solution:'E', status:'empty'},
{row: 10, col: 14, solution:'I', status:'empty'},
{row: 10, col: 15, solution:'A', status:'empty'},
{row: 11, col: 0, solution:'E', status:'empty'},
{row: 11, col: 2, solution:'U', status:'empty'},
{row: 11, col: 4, solution:'T', status:'empty'},
{row: 11, col: 6, solution:'L', status:'empty'},
{row: 11, col: 8, solution:'N', status:'empty'},
{row: 11, col: 12, solution:'L', status:'empty'},
{row: 11, col: 15, solution:'M', status:'empty'},
{row: 12, col: 2, solution:'M', status:'empty'},
{row: 12, col: 6, solution:'I', status:'empty'},
{row: 12, col: 8, solution:'T', status:'empty'},
{row: 12, col: 12, solution:'A', status:'empty'},
{row: 12, col: 15, solution:'E', status:'empty'},
{row: 13, col: 6, solution:'S', status:'empty'},
{row: 13, col: 8, solution:'E', status:'empty'},
{row: 13, col: 12, solution:'N', status:'empty'},
{row: 13, col: 15, solution:'R', status:'empty'},
{row: 14, col: 6, solution:'M', status:'empty'},
{row: 14, col: 8, solution:'U', status:'empty'},
{row: 14, col: 12, solution:'S', status:'empty'},
{row: 14, col: 15, solution:'A', status:'empty'},
{row: 15, col: 2, solution:'B', status:'empty'},
{row: 15, col: 3, solution:'U', status:'empty'},
{row: 15, col: 4, solution:'R', status:'empty'},
{row: 15, col: 5, solution:'R', status:'empty'},
{row: 15, col: 6, solution:'O', status:'empty'},
{row: 15, col: 7, solution:'C', status:'empty'},
{row: 15, col: 8, solution:'R', status:'empty'},
{row: 15, col: 9, solution:'A', status:'empty'},
{row: 15, col: 10, solution:'T', status:'empty'},
{row: 15, col: 11, solution:'A', status:'empty'},
{row: 15, col: 15, solution:'D', status:'empty'},
{row: 16, col: 15, solution:'E', status:'empty'},
]

const clueNumberCells = [
{row: 0, col: 16},	
{row: 2, col: 0},	
{row: 2, col: 3},	
{row: 2, col: 4},	
{row: 4, col: 3},	
{row: 4, col: 8},	
{row: 5, col: 2},	
{row: 6, col: 6},	
{row: 6, col: 12},	
{row: 9, col: 15},	
{row: 10, col: 0},	
{row: 15, col: 2},	
]

for (let i = 0; i < clueNumberCells.length; i++) {
    clueNumberCells[i].number = i + 1; // Assign numbers starting from 1
}

// Create the inputs
letterCells.forEach(cell => {
    const letterCell = document.querySelector(`.black_cell[data-row="${cell.row}"][data-col="${cell.col}"]`);
    letterCell.classList.remove("black_cell");
    letterCell.classList.add("letter_cell");

    // 3. Create the single-character input
    const input = document.createElement("input");
    input.type = "text";
    input.maxLength = 1; // Restricts entry to 1 character
    input.classList.add("cell_input");
    
    letterCell.appendChild(input);

});

// Create the clue numbers
clueNumberCells.forEach(cell => {
    const letterCell = document.querySelector(`.letter_cell[data-row="${cell.row}"][data-col="${cell.col}"]`);
    const numberSpan = document.createElement("span");
    numberSpan.classList.add("clue_number");
    numberSpan.textContent = cell.number;
    letterCell.appendChild(numberSpan);
});



// Definitions
const definitions = [
'1 - (FR) Séance du Parlement européen où tout le monde passe la semaine à se lamenter',				
'2 - (FR) Organe statutaire, debout sur la table',				
'3 - (ES) What PES employees throw when the last amendment is adopted, before the european elections',				
'4 - (FR) Proposition de changement d\'une résolution,  pour en faire du massepain',				
'5 - (EN) Sweet almond paste served at a Christmas party congress',				
'6 - (FR) Élu qui a une très mauvaise relation avec la vérité',				
'7 - (EN) The absolute upper limit of proletarians from all countries uniting',				
'8h - (FR) Gaffe diplomatique commise lors d\'une session plénière en Alsace',				
'8v - (PT) Filosofia progressista, se precisasse de uma boa lavagem',				
'9 - (EN) Recovery and Resilience documents, if you subscribe for exclusive content',				
'10 - (FR) Compagnon de lutte de l\'unité COM',				
'11 - (PT) O sacramento sagrado de assinar tratados em Bruxelas',				
'12 - (PT) Um funcionário teimoso com orelhas muito compridas',				
]

definitions.sort((a, b) => parseInt(a) - parseInt(b));

const definitionsDiv = document.getElementById("definitions-column");
definitionsDiv.innerHTML = definitions.map(def => `<p>${def}</p>`).join('');

// GAME LOGIC
let correctAnswers = 0;
let wrongAnswers = 0;

// Add event listener to the verify button
const verifyButton = document.getElementById("verify-btn");
verifyButton.addEventListener("click", () => {
    verifyAnswers();
});

function verifyAnswers() {
    resetCounters(); // Clear previous results before updating

    letterCells.forEach(cell => {
        const letterCell = document.querySelector(`.letter_cell[data-row="${cell.row}"][data-col="${cell.col}"]`);
        const input = letterCell.querySelector("input");
        const userAnswer = input.value.toUpperCase();
        // if (cell.status === 'correct') {
        //     // If the answer was previously correct, we don't want to count it again
        //     return;
        // }
        if (userAnswer){
            if (userAnswer === cell.solution) {
                cell.status = 'correct';
                letterCell.classList.remove("wrong_letter");
                letterCell.classList.add("correct_letter");
                correctAnswers++;
            } else {
                cell.status = 'wrong';
                letterCell.classList.remove("correct_letter");
                letterCell.classList.add("wrong_letter");
                wrongAnswers++;
            }
        }
    })

    // Update the progress bars based on the number of correct and wrong answers
    const totalCells = letterCells.length;
    const totalHeight = 125;
    const totalAnswered = correctAnswers + wrongAnswers;

    // Boost early progress visually using a 0.65 power curve (still hits 100% at totalCells)
    const answeredRatio = totalAnswered / totalCells;
    if (answeredRatio === 1) {
        triggerCompletion();
    }
    const boostedTotalHeight = Math.pow(answeredRatio, 0.65) * totalHeight;

    // Split that boosted height proportionally between right and wrong answers
    const correctHeight = totalAnswered > 0 ? (correctAnswers / totalAnswered) * boostedTotalHeight : 0;
    const wrongHeight = totalAnswered > 0 ? (wrongAnswers / totalAnswered) * boostedTotalHeight : 0;

    // Red rises from the bottom tip (y = 125)
    fillCorrect.setAttribute("y", totalHeight - correctHeight);
    fillCorrect.setAttribute("height", correctHeight);

    // Blue stacks directly on top of red
    fillWrong.setAttribute("y", totalHeight - (correctHeight + wrongHeight));
    fillWrong.setAttribute("height", wrongHeight);

}



// RESULTS DISPLAY
function resetCounters() {
    correctAnswers = 0;
    wrongAnswers = 0;
}




// ARROW KEY NAVIGATION
document.querySelectorAll(".letter_cell").forEach(cellDiv => {
    const row = parseInt(cellDiv.dataset.row);
    const col = parseInt(cellDiv.dataset.col);
    const input = cellDiv.querySelector("input");

    input.addEventListener("keydown", (e) => {
        let targetRow = row;
        let targetCol = col;

        if (e.key === "ArrowUp") targetRow--;
        else if (e.key === "ArrowDown") targetRow++;
        else if (e.key === "ArrowLeft") targetCol--;
        else if (e.key === "ArrowRight") targetCol++;
        else return;

        const nextInput = document.querySelector(`.letter_cell[data-row="${targetRow}"][data-col="${targetCol}"] input`);
        if (nextInput) {
            e.preventDefault();
            nextInput.focus();
            nextInput.select();
        }
    });
});





// ON WIN ANIMATION
// COMPLETION ZOOM ANIMATION
function triggerCompletion() {
    // Prevent duplicate overlays if clicked twice
    if (document.querySelector(".win-overlay")) return;

    // Measure the exact position and size of the PES bubble button on screen
    const rect = verifyBtn.getBoundingClientRect();

    const overlay = document.createElement("div");
    overlay.classList.add("win-overlay");

    // Start directly over the square portion of the PES button (top 80% of the 100x125 SVG)
    overlay.style.top = `${rect.top}px`;
    overlay.style.left = `${rect.left}px`;
    overlay.style.width = `${rect.width}px`;
    overlay.style.height = `${rect.height * 0.8}px`;

    overlay.innerHTML = `
        <div class="win-message">
            Congratulations!
            <span class="win-subtext">(Tap anywhere on the square to close)</span>
        </div>
    `;

    document.body.appendChild(overlay);

    // Force browser to register the starting coordinates before zooming to center
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            overlay.classList.add("is-centered");
        });
    });

    // Let the user dismiss it by clicking/tapping
    overlay.addEventListener("click", () => {
        overlay.classList.remove("is-centered");
        setTimeout(() => overlay.remove(), 650);
    });
}

// DIRECTION-LOCKED AUTO-ADVANCE
let currentDirection = "horizontal";

function getLetterInput(row, col) {
    return document.querySelector(`.letter_cell[data-row="${row}"][data-col="${col}"] input`);
}

// 1. Set direction when you manually click/tap a starting cell
document.querySelectorAll(".letter_cell").forEach(cellDiv => {
    const row = parseInt(cellDiv.dataset.row);
    const col = parseInt(cellDiv.dataset.col);

    cellDiv.addEventListener("pointerdown", () => {
        const hasRight = !!getLetterInput(row, col + 1);
        const hasDown = !!getLetterInput(row + 1, col);
        const hasLeft = !!getLetterInput(row, col - 1);
        const hasUp = !!getLetterInput(row - 1, col);

        // If clicking the start of a word (or an isolated cell): horizontal first, else vertical
        if (!hasLeft && hasRight) {
            currentDirection = "horizontal";
        } else if (!hasUp && hasDown) {
            currentDirection = "vertical";
        } else if (hasLeft || hasRight) {
            // Clicking inside an existing horizontal word
            currentDirection = "horizontal";
        } else if (hasUp || hasDown) {
            // Clicking inside an existing vertical word
            currentDirection = "vertical";
        }
    });
});

// 2. Also update direction if you navigate with Arrow keys
document.querySelectorAll(".letter_cell input").forEach(input => {
    const cellDiv = input.parentElement;
    const row = parseInt(cellDiv.dataset.row);
    const col = parseInt(cellDiv.dataset.col);

    input.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            currentDirection = "horizontal";
        } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
            currentDirection = "vertical";
        }
    });

    // 3. Advance strictly along currentDirection until the end of the word
    input.addEventListener("input", () => {
        if (!input.value.trim()) return;

        const nextInput = currentDirection === "horizontal"
            ? getLetterInput(row, col + 1)
            : getLetterInput(row + 1, col);

        if (nextInput) {
            nextInput.focus();
            nextInput.select();
        }
    });
});


function updateProgressBar() {
    const totalCells = letterCells.length;
    const totalHeight = 125;
    const totalAnswered = correctAnswers + wrongAnswers;

    const answeredRatio = totalAnswered / totalCells;
    const boostedTotalHeight = Math.pow(answeredRatio, 0.65) * totalHeight;

    const correctHeight = totalAnswered > 0 ? (correctAnswers / totalAnswered) * boostedTotalHeight : 0;
    const wrongHeight = totalAnswered > 0 ? (wrongAnswers / totalAnswered) * boostedTotalHeight : 0;

    fillCorrect.setAttribute("y", totalHeight - correctHeight);
    fillCorrect.setAttribute("height", correctHeight);

    fillWrong.setAttribute("y", totalHeight - (correctHeight + wrongHeight));
    fillWrong.setAttribute("height", wrongHeight);
}

function clearErrors() {
    letterCells.forEach(cell => {
        if (cell.status === "wrong") {
            const letterCell = document.querySelector(`.letter_cell[data-row="${cell.row}"][data-col="${cell.col}"]`);
            const input = letterCell.querySelector("input");

            input.value = "";
            cell.status = "empty";
            letterCell.classList.remove("wrong_letter");
        }
    });

    wrongAnswers = 0;
    updateProgressBar();
}

document.getElementById("clear-errors-btn").addEventListener("click", clearErrors);