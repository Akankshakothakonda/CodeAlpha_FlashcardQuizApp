
// Default flashcards
const defaultCards = [
    {
        question: "What is HTML?",
        answer: "HTML stands for HyperText Markup Language. It creates the structure of web pages."
    },
    {
        question: "What is CSS?",
        answer: "CSS stands for Cascading Style Sheets. It is used to style web pages."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript is a programming language used to make web pages interactive."
    },
    {
        question: "What is a variable?",
        answer: "A variable is a named container used to store data."
    },
    {
        question: "What is a function?",
        answer: "A function is a reusable block of code that performs a specific task."
    }
];

// Load saved cards or use default cards
let cards;

try {
    const savedCards = localStorage.getItem("flashcards");
    cards = savedCards ? JSON.parse(savedCards) : defaultCards;

    if (!Array.isArray(cards) ||
        !cards.every(card =>
            typeof card.question === "string" &&
            typeof card.answer === "string"
        )) {
        cards = defaultCards.map(card => ({ ...card }));
    }
} catch (error) {
    cards = defaultCards.map(card => ({ ...card }));
}

let currentIndex = 0;
let showingAnswer = false;
let editingIndex = null;

// HTML elements
const cardContent = document.getElementById("cardContent");
const cardLabel = document.getElementById("cardLabel");
const cardCount = document.getElementById("cardCount");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

const showAnswerBtn = document.getElementById("showAnswerBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const addBtn = document.getElementById("addBtn");
const editBtn = document.getElementById("editBtn");
const deleteBtn = document.getElementById("deleteBtn");

const formSection = document.getElementById("formSection");
const cardForm = document.getElementById("cardForm");
const formTitle = document.getElementById("formTitle");

const questionInput = document.getElementById("questionInput");
const answerInput = document.getElementById("answerInput");
const cancelBtn = document.getElementById("cancelBtn");

// Save cards in browser storage
function saveCards() {
    try {
        localStorage.setItem("flashcards", JSON.stringify(cards));
    } catch (error) {
        alert("Unable to save cards in browser storage.");
    }
}

// Display current card
function displayCard() {
    if (cards.length === 0) {
        cardLabel.textContent = "NO CARDS";
        cardContent.textContent = "Add your first flashcard!";
        cardCount.textContent = "Card 0 of 0";
        progressText.textContent = "0% completed";
        progressFill.style.width = "0%";
        showAnswerBtn.disabled = true;
        prevBtn.disabled = true;
        nextBtn.disabled = true;
        editBtn.disabled = true;
        deleteBtn.disabled = true;
        return;
    }

    const card = cards[currentIndex];

    cardLabel.textContent = showingAnswer ? "ANSWER" : "QUESTION";

    cardContent.textContent = showingAnswer
        ? card.answer
        : card.question;

    showAnswerBtn.textContent = showingAnswer
        ? "Show Question"
        : "Show Answer";

    cardCount.textContent =
        `Card ${currentIndex + 1} of ${cards.length}`;

    const progress = Math.round(
        ((currentIndex + 1) / cards.length) * 100
    );

    progressText.textContent = `${progress}% completed`;
    progressFill.style.width = `${progress}%`;

    showAnswerBtn.disabled = false;
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === cards.length - 1;
    editBtn.disabled = false;
    deleteBtn.disabled = false;
}

// Show or hide answer
showAnswerBtn.addEventListener("click", function () {
    showingAnswer = !showingAnswer;
    displayCard();
});

// Previous card
prevBtn.addEventListener("click", function () {
    if (currentIndex > 0) {
        currentIndex--;
        showingAnswer = false;
        displayCard();
    }
});

// Next card
nextBtn.addEventListener("click", function () {
    if (currentIndex < cards.length - 1) {
        currentIndex++;
        showingAnswer = false;
        displayCard();
    }
});

// Open form for adding card
addBtn.addEventListener("click", function () {
    editingIndex = null;
    formTitle.textContent = "Add New Flashcard";
    cardForm.reset();
    formSection.classList.remove("hidden");
    questionInput.focus();
});

// Open form for editing card
editBtn.addEventListener("click", function () {
    if (cards.length === 0) return;

    editingIndex = currentIndex;

    formTitle.textContent = "Edit Flashcard";
    questionInput.value = cards[currentIndex].question;
    answerInput.value = cards[currentIndex].answer;

    formSection.classList.remove("hidden");
    questionInput.focus();
});

// Save new or edited card
cardForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const question = questionInput.value.trim();
    const answer = answerInput.value.trim();

    if (!question || !answer) {
        alert("Please enter both question and answer.");
        return;
    }

    const newCard = { question, answer };

    if (editingIndex !== null) {
        cards[editingIndex] = newCard;
    } else {
        cards.push(newCard);
        currentIndex = cards.length - 1;
    }

    saveCards();

    showingAnswer = false;
    formSection.classList.add("hidden");
    cardForm.reset();

    displayCard();
});

// Delete current card
deleteBtn.addEventListener("click", function () {
    if (cards.length === 0) return;

    const confirmDelete = confirm(
        "Are you sure you want to delete this flashcard?"
    );

    if (confirmDelete) {
        cards.splice(currentIndex, 1);

        if (currentIndex >= cards.length) {
            currentIndex = Math.max(0, cards.length - 1);
        }

        showingAnswer = false;
        saveCards();
        displayCard();
    }
});

// Close form
cancelBtn.addEventListener("click", function () {
    formSection.classList.add("hidden");
    cardForm.reset();
    editingIndex = null;
});

// Initial display
displayCard();
