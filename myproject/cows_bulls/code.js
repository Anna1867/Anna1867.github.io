let secret = "5731"
let guess = "5278"

/* сколько быков (на своём месте)*/
let bulls = 0; // кол-во быков(цифры на свём месте)
for (let i = 0; i < 4; i++) {
    if (guess[i] === secret[i]) {
        bulls++
    }
}
console.log("Быков: ", bulls)

/* сколько коров(есть, но не своём месте) */
let cows = 0;
for (let i = 0; i < 4; i++) {
    if (guess[i] !== secret[i] && secret.includes(guess[i])) {
        cows++
    }
}
console.log("Коров: ", cows)

let checkBtn = document.getElementById("checkBtn")
let guessInput = document.getElementById("guessInput")
let message = document.getElementById("message")

checkBtn.addEventListener("click", function () {
    let guess = guessInput.value;
    message.textContent = "Ты ввёл: " + guess;
    guessInput.value = ""; /* очистить поле*/
});

makeSecret();
console.log("Загадано: ", secret); // для проверки, потом уберём

checkBtn.addEventListener("click", function () {
    let guess = guessInput.value;

    if (guess.length !== 4) {
        Message.textContent = "Нужно ровно 4 цифры!";
        return
    }

    let bulls = 0;
    let cows = 0;

    for (let i = 0; i < 4; i++) {
        if (guess[i] === secret[i]) {
            bulls++;
        } else if (secret.includes(guess[i])) {
            cows++;
        }
    }

    if (bulls === 4) {
        message.textContent = "Победа! Ты угадал число" + secret;
    } else {
        message.textContent = "Быков: " + bulls + ", коров: " + cows;
    }

    guessInput.value = ""
});

let history = document.getElementById("history");
let restartBtn = document.getElementById("restartBtn");

function addHistory(text) {
    let line = document.createElement("div");
    line.textContent = text;
    history.appendChild(line);
}

// в обработчике кнопки "Проверить" после подсчёта:
addHistory(guess + "→ быков" + bulls + ", коров" + cows);

// обработчик новой игры
restartBtn.addEventListener("click", function () {
    makeSecret();
    history.textContent = ""; //очистить историю
    message.textContent = "";
    guessInput.value = "";
});