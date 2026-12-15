// SETUP THE GRID
const grid = document.querySelector(".grid");
const cols = 16;
const rows = 19;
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
{row: 0, col: 8, solution:'P', status:'empty'},
{row: 0, col: 12, solution:'S', status:'empty'},
{row: 1, col: 8, solution:'A', status:'empty'},
{row: 1, col: 10, solution:'C', status:'empty'},
{row: 1, col: 12, solution:'T', status:'empty'},
{row: 1, col: 15, solution:'M', status:'empty'},
{row: 2, col: 3, solution:'S', status:'empty'},
{row: 2, col: 6, solution:'B', status:'empty'},
{row: 2, col: 7, solution:'U', status:'empty'},
{row: 2, col: 8, solution:'R', status:'empty'},
{row: 2, col: 9, solution:'R', status:'empty'},
{row: 2, col: 10, solution:'O', status:'empty'},
{row: 2, col: 11, solution:'C', status:'empty'},
{row: 2, col: 12, solution:'R', status:'empty'},
{row: 2, col: 13, solution:'A', status:'empty'},
{row: 2, col: 14, solution:'T', status:'empty'},
{row: 2, col: 15, solution:'A', status:'empty'},
{row: 3, col: 3, solution:'U', status:'empty'},
{row: 3, col: 8, solution:'L', status:'empty'},
{row: 3, col: 10, solution:'M', status:'empty'},
{row: 3, col: 12, solution:'A', status:'empty'},
{row: 3, col: 15, solution:'R', status:'empty'},
{row: 4, col: 3, solution:'J', status:'empty'},
{row: 4, col: 8, solution:'E', status:'empty'},
{row: 4, col: 10, solution:'R', status:'empty'},
{row: 4, col: 12, solution:'S', status:'empty'},
{row: 4, col: 15, solution:'X', status:'empty'},
{row: 5, col: 3, solution:'I', status:'empty'},
{row: 5, col: 6, solution:'M', status:'empty'},
{row: 5, col: 8, solution:'M', status:'empty'},
{row: 5, col: 10, solution:'A', status:'empty'},
{row: 5, col: 12, solution:'B', status:'empty'},
{row: 5, col: 15, solution:'I', status:'empty'},
{row: 6, col: 3, solution:'A', status:'empty'},
{row: 6, col: 6, solution:'A', status:'empty'},
{row: 6, col: 8, solution:'E', status:'empty'},
{row: 6, col: 10, solution:'G', status:'empty'},
{row: 6, col: 12, solution:'O', status:'empty'},
{row: 6, col: 15, solution:'M', status:'empty'},
{row: 7, col: 2, solution:'P', status:'empty'},
{row: 7, col: 3, solution:'L', status:'empty'},
{row: 7, col: 4, solution:'A', status:'empty'},
{row: 7, col: 5, solution:'I', status:'empty'},
{row: 7, col: 6, solution:'N', status:'empty'},
{row: 7, col: 7, solution:'I', status:'empty'},
{row: 7, col: 8, solution:'E', status:'empty'},
{row: 7, col: 9, solution:'R', status:'empty'},
{row: 7, col: 10, solution:'E', status:'empty'},
{row: 7, col: 12, solution:'U', status:'empty'},
{row: 7, col: 15, solution:'U', status:'empty'},
{row: 8, col: 3, solution:'I', status:'empty'},
{row: 8, col: 6, solution:'I', status:'empty'},
{row: 8, col: 8, solution:'T', status:'empty'},
{row: 8, col: 12, solution:'R', status:'empty'},
{row: 8, col: 15, solution:'M', status:'empty'},
{row: 9, col: 3, solution:'S', status:'empty'},
{row: 9, col: 6, solution:'F', status:'empty'},
{row: 9, col: 8, solution:'E', status:'empty'},
{row: 9, col: 12, solution:'D', status:'empty'},
{row: 9, col: 14, solution:'C', status:'empty'},
{row: 10, col: 3, solution:'M', status:'empty'},
{row: 10, col: 6, solution:'I', status:'empty'},
{row: 10, col: 8, solution:'U', status:'empty'},
{row: 10, col: 12, solution:'E', status:'empty'},
{row: 10, col: 14, solution:'A', status:'empty'},
{row: 11, col: 3, solution:'O', status:'empty'},
{row: 11, col: 6, solution:'E', status:'empty'},
{row: 11, col: 8, solution:'R', status:'empty'},
{row: 11, col: 14, solution:'M', status:'empty'},
{row: 12, col: 6, solution:'S', status:'empty'},
{row: 12, col: 14, solution:'A', status:'empty'},
{row: 13, col: 6, solution:'T', status:'empty'},
{row: 13, col: 14, solution:'R', status:'empty'},
{row: 14, col: 0, solution:'C', status:'empty'},
{row: 14, col: 1, solution:'O', status:'empty'},
{row: 14, col: 2, solution:'M', status:'empty'},
{row: 14, col: 3, solution:'U', status:'empty'},
{row: 14, col: 4, solution:'N', status:'empty'},
{row: 14, col: 5, solution:'H', status:'empty'},
{row: 14, col: 6, solution:'A', status:'empty'},
{row: 14, col: 7, solution:'O', status:'empty'},
{row: 14, col: 8, solution:'E', status:'empty'},
{row: 14, col: 9, solution:'U', status:'empty'},
{row: 14, col: 10, solution:'R', status:'empty'},
{row: 14, col: 11, solution:'O', status:'empty'},
{row: 14, col: 12, solution:'P', status:'empty'},
{row: 14, col: 13, solution:'E', status:'empty'},
{row: 14, col: 14, solution:'A', status:'empty'},
{row: 15, col: 14, solution:'D', status:'empty'},
{row: 16, col: 14, solution:'E', status:'empty'},
{row: 17, col: 14, solution:'A', status:'empty'},
{row: 18, col: 14, solution:'U', status:'empty'},
]

const clueNumberCells = [
    {row: 0, col: 8},
    {row: 0, col: 12},
    {row: 1, col: 10},
    {row: 1, col: 15},
    {row: 2, col: 3},
    {row: 2, col: 6},
    {row: 5, col: 6},
    {row: 7, col: 2},
    {row: 9, col: 14},
    {row: 14, col: 0},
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
const resultsDiv = document.getElementById("results");
function resetCounters() {
    correctAnswers = 0;
    wrongAnswers = 0;
}


