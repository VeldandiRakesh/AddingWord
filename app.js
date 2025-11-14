let wordCloud = ["Hello", "hii", "how", "what", "you", "yourself", "name", "victory", "food", "lovely", "beautiful", "written", "where", "who", "awesome"];

let wordContainerEl = document.getElementById("wordsContainer");
let errorMsgEl = document.getElementById("errorMsg");
let AddBtnEl = document.getElementById("addBtn");
let userInputEl = document.getElementById("userInput");

function CreateAndAppendEnteredValue(word) {
    let randomSizeEl = Math.ceil(Math.random() * 40) + "px";
    let wordEl = document.createElement("span");
    wordEl.textContent = word;
    wordEl.style.fontSize = randomSizeEl;
    wordEl.classList.add("m-3");
    wordContainerEl.appendChild(wordEl);
}

for (let word of wordCloud) {
    CreateAndAppendEnteredValue(word);
}

function onAddWordToWordCloud() {
    let EnterWordEl = userInputEl.value;
    if (EnterWordEl !== "") {
        userInputEl.value = "";
        errorMsgEl.textContent = "";
        CreateAndAppendEnteredValue(EnterWordEl);
    } else {
        errorMsgEl.textContent = "Please enter a word";
    }
}