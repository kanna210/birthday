const passwordInput = document.getElementById("password");
const unlockButton = document.getElementById("unlockButton");
const backgroundMusic = document.getElementById("backgroundMusic");
const message = document.getElementById("message");

const passwordScreen = document.getElementById("passwordScreen");
const envelopeScreen = document.getElementById("envelopeScreen");

unlockButton.addEventListener("click", function() {

    const password = passwordInput.value;


    if (password === "birthday") {

        backgroundMusic.volume = 0.3;
        backgroundMusic.play();
        setTimeout(function() {
            backgroundMusic.pause();
            backgroundMusic.currentTime = 0;
        }, 60000);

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
    envelopeScreen.classList.add("envelope-open");
    document.getElementById("envelopeHint").style.display = "none";

    setTimeout(function() {
        lettersContainer.classList.remove("hidden");
        document.getElementById("familyMessage").classList.remove("hidden");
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
    title: "かんちゃんから",
    decoration: "🌸",
    content: "お母さんへ\nいつも本当にありがとう。\n離れていても、電話やLINEで話せる時間がいつもすごく楽しいよ。\n最近は家族を亡くして、お母さんも心身ともに大変な日が続いていたと思う。でも、そのことをきっかけに、今まで話せなかったいろいろなことを語り合えて、本当に良かったと感じています。\n話をした後、より一層好きと尊敬が大きくなりました。\nまだ悲しい時があるかもしれないけどこの手紙を見て、「みんなここにいるよ、ひとりじゃないよ」って少しでも感じてもらえたら嬉しいな。これからも体調には気をつけてね。\nいつか元気に会えることを楽しみにしてるよ！\nこれからもよろしくね😊"
    },

    grandma: {
        title: "せっちゃんから",
        decoration: "💜",
        content: "奈っちゃん\n\nお誕生日おめでとう❣️娘が51歳だなんて私も随分なもんです\n今年はお父さんが亡くなり寂しい年になってしまいましたが、何時も寄り添ってくれて本当にありがとう❣️高齢になり色々迷惑かけるかもですが私も頑張りますから\n見捨てないで\nどうぞ宜しく頼みます❣️\nせつこ"
    },

    uncle: {
        title: "てっちゃんから",
        decoration: "🍃",
        content: "誕生日おめでとう。\n\nいつもおかあさんの近くにいてくれてるだけで安心感があります。\nこれからも仕事仲間としてもよろしくしてやってください。\nカンナが帰ってくるときがあればまたみんなで旅行にでもいきましょう\nてっぺい"
    },

    son: {
        title: "しょうちゃんから",
        decoration: "🌵"
    },

    dad: {
        title: "さとペから",
        decoration: "🌿",
        content: "誕生日おめでとう\n\nさとぺ。",
        image: "images/dad-image.jpg"
    },

    aunt: {
        title: "まきちゃんから",
        decoration: "🌷",
        content: "お姉さん、お誕生日おめでとうございます。\nいつも翔平をとっても可愛がってくれてありがとうございます。\nまた、私にもいつも優しく接してくれたり気を遣ってもらいとても感謝しています。\n\n美味しいもたくさん食べたり、楽しいことたくさんできる一年になりますように。\nまき"
    },

    mai: {
    title: "まいから",
    decoration: "🌼",
    content: "お誕生日おめでとう！！\n\n名駅～栄エリアで良さそうなお店をいくつか見つけたから今度一緒に行こうね。\n楽しいことを予約しておかないと仕事頑張れないから付き合ってね笑。",
    image: "images/mai-image.jpg"
    },

    bicchan: {
        title: "びっちゃんから",
        decoration: "🌺",
        content: "🎂なっちゃん🎂\nお誕生日おめでとう🥰\nまだまだ若くて元気なお母さんです💯\nたまには、名古屋で買い物しようね🛍️\n楽しみにしてるからね✨",
        image: "images/bicchan-image.jpg"
    },

    tomo: {
        title: "ともちゃんから",
        decoration: "🌹",
        content: "なっちゃんお誕生日おめでとう\n\nお父さんが亡くなってまだ気持ちが落ち着かない日々かもしれないけど元気出して\n応援してます。",
        image: "images/tomo-image.jpg"
    }
};

smallEnvelopes.forEach(function(envelope) {

    envelope.addEventListener("click", function() {

        const letterID = envelope.dataset.letter;
        const selectedLetter = letters[letterID];

        letterTitle.textContent = selectedLetter.title;
            if (letterID === "son") {
        letterContent.innerHTML = `
            <p>ぼくからもメッセージ！ 🎂</p>

            <img
                src="images/little-prince.jpg"
                alt="かわいい写真"
                class="prince-photo"
            >

            <p>下のボイスメッセージを聞いてね！ ❤️</p>

            <audio controls>
                <source src="audio/little-prince.mp3" type="audio/mpeg">
            </audio>
        `;
    } else {
        letterContent.textContent = selectedLetter.content;

        if (selectedLetter.image) {
            const img = document.createElement("img");
            img.src = selectedLetter.image;
            img.classList.add("family-photo");
            letterContent.appendChild(img);
        }
    }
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

