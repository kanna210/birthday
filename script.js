const passwordInput = document.getElementById("password");
const unlockButton = document.getElementById("unlockButton");
const message = document.getElementById("message");

const passwordScreen = document.getElementById("passwordScreen");
const envelopeScreen = document.getElementById("envelopeScreen");

unlockButton.addEventListener("click", function() {

    const password = passwordInput.value;

    if (password === "birthday") {

        passwordScreen.classList.add("hidden");
        envelopeScreen.classList.remove("hidden");

    } else {

        message.textContent = "パスワードが違います。もう一度試してね。";

    }

});


const envelope = document.getElementById("envelope");

const lettersContainer = document.getElementById("lettersContainer");

envelope.addEventListener("click", function() {

    envelope.classList.add("open");

    setTimeout(function() {
        lettersContainer.classList.remove("hidden");
    }, 1200);

});


const smallEnvelopes = document.querySelectorAll(".small-envelope");

const letterDisplay = document.getElementById("letterDisplay");
const letterTitle = document.getElementById("letterTitle");
const letterContent = document.getElementById("letterContent");
const letterDecoration = document.getElementById("letterDecoration");
const letterPaper = document.getElementById("letterPaper");
const backButton = document.getElementById("backButton");

const letters = {
    me: {
    title: "あなたからの手紙",
    decoration: "🌸",
    content: "お誕生日おめでとう！\n\nここにメッセージを書くよ。"
    },

    grandma: {
        title: "おばあちゃんからの手紙",
        decoration: "💜",
        content: "お誕生日おめでとう！\n\nここにメッセージを書くよ。"
    },

    uncle: {
        title: "おじさんからの手紙",
        decoration: "🍃",
        content: "お誕生日おめでとう！\n\nここにメッセージを書くよ。"
    },

    son: {
        title: "小さな王子様から",
        decoration: "🌵",
        content: "ここに写真や音声を追加する予定だよ！"
    },

    dad: {
        title: "お父さんからの手紙",
        decoration: "🌿",
        content: "お誕生日おめでとう！\n\nここにメッセージを書くよ。"
    },

    aunt: {
        title: "おばさんからの手紙",
        decoration: "🌷",
        content: "お誕生日おめでとう！\n\nここにメッセージを書くよ。"
    }
};

smallEnvelopes.forEach(function(envelope) {

    envelope.addEventListener("click", function() {

        const letterID = envelope.dataset.letter;
        const selectedLetter = letters[letterID];

        letterTitle.textContent = selectedLetter.title;
        letterContent.textContent = selectedLetter.content;
        letterDecoration.textContent = selectedLetter.decoration;

        letterPaper.className = letterID;

        lettersContainer.classList.add("hidden");
        letterDisplay.classList.remove("hidden");

    });

});

backButton.addEventListener("click", function() {

    letterDisplay.classList.add("hidden");
    lettersContainer.classList.remove("hidden");

});

