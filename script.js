
document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // SCREEN NAVIGATION
    // ==========================================

    const screens = document.querySelectorAll(".screen");

    function showScreen(screenId) {
        screens.forEach(screen => {
            screen.classList.remove("active");
        });

        const target = document.getElementById(screenId);

        if (target) {
            target.classList.add("active");
            window.scrollTo({ top: 0, behavior: "instant" });
        }
    }


    // ==========================================
    // LOGIN QUESTIONS
    // ==========================================

    const questions = [
        {
            question: "When is our monthsarry?",
            answers: [
                "july 15, 2026",
                "july 15",
                "15 july 2026"
            ]
        },
        {
            question: "When did we become official?",
            answers: [
                "september 22, 2026",
                "september 22",
                "22 september 2026"
            ]
        },
        {
            question: "What is my favorite thing to get in McDo?",
            answers: ["ketchup"]
        },
        {
            question: "What is my favorite fruit?",
            answers: ["strawberry", "strawberries"]
        },
        {
            question: "What is the toy I've been wanting to buy?",
            answers: ["lego", "lego set"]
        },
        {
            question: "When was our first date?",
            answers: [
                "october 23, 2026",
                "october 23",
                "23 october 2026"
            ]
        },
        {
            question: "What is the thing I said multiple times that I like to do?",
            answers: ["swimming", "swim"]
        },
        {
            question: "Where did our second date happen?",
            answers: ["sm cauayan", "sm cauayan city"]
        },
        {
            question: "What is the first physical gift I gave you?",
            answers: ["bracelet", "a bracelet"]
        },
        {
            question: "On our first time going out, what part of your body did I keep looking at or being impressed by?",
            answers: ["eyes", "your eyes", "my eyes"]
        }
    ];

    let currentQuestion = 0;

    const questionText = document.getElementById("questionText");
    const answerInput = document.getElementById("answerInput");
    const answerFeedback = document.getElementById("answerFeedback");
    const questionNumber = document.getElementById("questionNumber");
    const quizProgress = document.getElementById("quizProgress");
    const submitAnswer = document.getElementById("submitAnswer");

    function normalizeAnswer(value) {
        return value
            .toLowerCase()
            .trim()
            .replace(/[.,!?]/g, "")
            .replace(/\s+/g, " ");
    }

    function displayQuestion() {
        const question = questions[currentQuestion];

        questionText.textContent = question.question;
        questionNumber.textContent =
            `Question ${currentQuestion + 1} of ${questions.length}`;

        quizProgress.style.width =
            `${((currentQuestion + 1) / questions.length) * 100}%`;

        answerInput.value = "";
        answerFeedback.textContent = "";
        answerInput.focus();
    }

    function checkAnswer() {
        const userAnswer = normalizeAnswer(answerInput.value);

        if (!userAnswer) {
            answerFeedback.textContent = "Give it a little try, love. ♡";
            return;
        }

        const correctAnswers = questions[currentQuestion].answers;

        const isCorrect = correctAnswers.some(answer =>
            normalizeAnswer(answer) === userAnswer
        );

        if (isCorrect) {
            currentQuestion++;

            if (currentQuestion < questions.length) {
                displayQuestion();
            } else {
                showScreen("successScreen");
            }
        } else {
            answerFeedback.textContent =
                "Not quite, Wifeyyy. Try again! ♡";
            answerInput.select();
        }
    }

    submitAnswer.addEventListener("click", checkAnswer);

    answerInput.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            checkAnswer();
        }
    });

    displayQuestion();


    // ==========================================
    // WELCOME AUDIO
    // ==========================================

    const welcomeAudio = document.getElementById("welcomeAudio");
    const welcomeStatus = document.getElementById("welcomeStatus");
    const continueToWelcome =
        document.getElementById("continueToWelcome");
    const continueToDashboard =
        document.getElementById("continueToDashboard");

    continueToWelcome.addEventListener("click", () => {
        showScreen("welcomeScreen");

        welcomeStatus.textContent = "Playing your message...";
        continueToDashboard.disabled = true;

        welcomeAudio.currentTime = 0;

        welcomeAudio.play().catch(() => {
            welcomeStatus.textContent =
                "Your message is ready whenever you are.";
            continueToDashboard.disabled = false;
        });
    });

    welcomeAudio.addEventListener("ended", () => {
        welcomeStatus.textContent = "I hope you enjoyed that. ♡";
        continueToDashboard.disabled = false;
    });

    welcomeAudio.addEventListener("error", () => {
        welcomeStatus.textContent =
            "The welcome recording could not be loaded.";
        continueToDashboard.disabled = false;
    });


    // ==========================================
    // DASHBOARD AUDIO
    // ==========================================

    const dashboardAudio = new Audio("audio/dashboard-message.mp3");
    let dashboardEntered = false;

    continueToDashboard.addEventListener("click", () => {
        showScreen("dashboardScreen");

        if (!dashboardEntered) {
            dashboardEntered = true;

            dashboardAudio.play().catch(() => {
                console.log("Dashboard message could not autoplay.");
            });
        }
    });


    // ==========================================
    // RELATIONSHIP DAY COUNTER
    // ==========================================

    const firstMeetDate = new Date(2026, 6, 15);
    const today = new Date();

    const daysTogether = Math.max(
        0,
        Math.floor((today - firstMeetDate) / (1000 * 60 * 60 * 24))
    );

    document.getElementById("daysTogether").textContent =
        daysTogether;


    // ==========================================
    // DASHBOARD FEATURE NAVIGATION
    // ==========================================

    document.querySelectorAll("[data-feature]").forEach(card => {
        card.addEventListener("click", () => {
            const feature = card.dataset.feature;

            if (feature === "poetry") {
                showScreen("poetryScreen");
                renderPoems();
            }

            if (feature === "songs") {
                showScreen("songsScreen");
            }

            if (feature === "voice") {
                showScreen("voiceScreen");
            }

            if (feature === "photobooth") {
                openPlaceholder(
                    "Our Photobooth",
                    "A little collection of our favorite pictures and memories."
                );
            }

            if (feature === "journal") {
                openPlaceholder(
                    "Our Journal",
                    "A place for our memories, little stories, and special dates."
                );
            }
        });
    });

    document.querySelectorAll("[data-go-dashboard]").forEach(button => {
        button.addEventListener("click", () => {
            stopCurrentAudio();
            showScreen("dashboardScreen");
        });
    });

    document.getElementById("backToDashboard").addEventListener("click", () => {
        showScreen("dashboardScreen");
    });


    // ==========================================
    // A LITTLE SOMETHING — 7-MINUTE VOICE MESSAGE
    // ==========================================

    const littleSomethingButton = document.getElementById("littleSomethingButton");
    const littleSomethingMessage = document.getElementById("littleSomethingMessage");
    const littleSomethingAudio = document.getElementById("littleSomethingAudio");
    const littleSomethingStatus = document.getElementById("littleSomethingStatus");
    const closeLittleMessage = document.getElementById("closeLittleMessage");

    littleSomethingButton.addEventListener("click", async () => {
        littleSomethingMessage.classList.remove("hidden");
        littleSomethingButton.setAttribute("aria-expanded", "true");
        littleSomethingMessage.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        // Stop any song or voice message currently playing.
        stopCurrentAudio();
        littleSomethingAudio.pause();
        littleSomethingAudio.currentTime = 0;
        littleSomethingStatus.textContent = "Playing your message... ♡";

        try {
            await littleSomethingAudio.play();
        } catch (error) {
            littleSomethingStatus.textContent =
                "Tap the play button to listen to your message. ♡";
        }
    });

    closeLittleMessage.addEventListener("click", () => {
        littleSomethingAudio.pause();
        littleSomethingMessage.classList.add("hidden");
        littleSomethingButton.setAttribute("aria-expanded", "false");
    });

    littleSomethingAudio.addEventListener("play", () => {
        littleSomethingStatus.textContent = "I'm right here with you. ♡";
    });

    littleSomethingAudio.addEventListener("pause", () => {
        if (!littleSomethingAudio.ended && littleSomethingAudio.currentTime > 0) {
            littleSomethingStatus.textContent =
                "Paused. Take your time, love. ♡";
        }
    });

    littleSomethingAudio.addEventListener("ended", () => {
        littleSomethingStatus.textContent =
            "I hope you listened to every word. ♡";
    });

    littleSomethingAudio.addEventListener("error", () => {
        littleSomethingStatus.textContent =
            "I couldn't load the recording. Please check the audio file and its folder name.";
    });


    function openPlaceholder(title, description) {
        document.getElementById("placeholderTitle").textContent = title;
        document.getElementById("placeholderDescription").textContent =
            description;

        showScreen("placeholderScreen");
    }


    // ==========================================
    // SHARED AUDIO PLAYER
    // ==========================================

    const mainAudio = document.getElementById("mainAudio");

    let activePlayer = null;
    let activeCard = null;

    function stopCurrentAudio() {
        const littleAudio = document.getElementById("littleSomethingAudio");

        if (littleAudio) {
            littleAudio.pause();
        }

        if (mainAudio) {
            mainAudio.pause();
            mainAudio.currentTime = 0;
        }

        if (activeCard) {
            const oldButton = activeCard.querySelector(".play-button");
            const oldProgress = activeCard.querySelector(".audio-progress");
            const oldTime = activeCard.querySelector(".audio-time");

            if (oldButton) {
                oldButton.innerHTML = "▶ Play";
            }

            if (oldProgress) {
                oldProgress.value = 0;
            }

            if (oldTime) {
                oldTime.textContent = "0:00 / 0:00";
            }
        }

        activePlayer = null;
        activeCard = null;
    }

    function formatTime(seconds) {
        if (!Number.isFinite(seconds)) return "0:00";

        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);

        return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
    }

    function createRecordingCard(recording, index) {
        const card = document.createElement("article");
        card.className = "recording-card";

        card.innerHTML = `
            <div class="recording-cover ${recording.cover}">
                <span class="cover-number">NO. ${String(index + 1).padStart(2, "0")}</span>
                <span class="cover-symbol">${recording.symbol}</span>
                <span class="cover-caption">${recording.coverCaption}</span>
            </div>

            <div class="recording-details">
                <span class="recording-type">${recording.type}</span>
                <h3>${recording.title}</h3>
                <p>${recording.description}</p>

                <div class="audio-player">
                    <div class="player-top">
                        <button class="play-button" type="button">▶ Play</button>
                        <span class="audio-time">0:00 / 0:00</span>
                    </div>

                    <input
                        class="audio-progress"
                        type="range"
                        min="0"
                        max="100"
                        value="0"
                        step="0.1"
                        aria-label="Recording progress"
                    >
                </div>
            </div>
        `;

        const playButton = card.querySelector(".play-button");
        const progress = card.querySelector(".audio-progress");
        const timeDisplay = card.querySelector(".audio-time");

        const durationAudio = new Audio(recording.file);
        durationAudio.preload = "metadata";

        durationAudio.addEventListener("loadedmetadata", () => {
            timeDisplay.textContent =
                `0:00 / ${formatTime(durationAudio.duration)}`;
        });

        durationAudio.addEventListener("error", () => {
            timeDisplay.textContent = "File unavailable";
        });

        playButton.addEventListener("click", async () => {
            littleSomethingAudio.pause();

            if (activePlayer === durationAudio) {
                if (mainAudio.paused) {
                    mainAudio.play().catch(() => {
                        timeDisplay.textContent = "Unable to play audio";
                    });
                } else {
                    mainAudio.pause();
                }

                return;
            }

            stopCurrentAudio();

            activePlayer = durationAudio;
            activeCard = card;

            mainAudio.src = recording.file;
            mainAudio.load();

            try {
                await mainAudio.play();
            } catch (error) {
                playButton.innerHTML = "▶ Play";
                timeDisplay.textContent = "Unable to play audio";
                activePlayer = null;
                activeCard = null;
            }
        });

        progress.addEventListener("input", () => {
            if (activePlayer !== durationAudio) return;
            if (!Number.isFinite(mainAudio.duration)) return;

            mainAudio.currentTime =
                (Number(progress.value) / 100) * mainAudio.duration;
        });

        return card;
    }

    // ==========================================
    // SHARED PLAYER EVENTS
    // ==========================================

    mainAudio.addEventListener("play", () => {
        if (!activeCard) return;

        const button = activeCard.querySelector(".play-button");
        if (button) button.innerHTML = "Ⅱ Pause";
    });

    mainAudio.addEventListener("pause", () => {
        if (!activeCard) return;

        const button = activeCard.querySelector(".play-button");

        if (button && !mainAudio.ended) {
            button.innerHTML = "▶ Play";
        }
    });

    mainAudio.addEventListener("timeupdate", () => {
        if (!activeCard) return;

        const progress = activeCard.querySelector(".audio-progress");
        const timeDisplay = activeCard.querySelector(".audio-time");

        if (Number.isFinite(mainAudio.duration) && mainAudio.duration > 0) {
            progress.value =
                (mainAudio.currentTime / mainAudio.duration) * 100;

            timeDisplay.textContent =
                `${formatTime(mainAudio.currentTime)} / ${formatTime(mainAudio.duration)}`;
        }
    });

    mainAudio.addEventListener("ended", () => {
        if (!activeCard) return;

        const button = activeCard.querySelector(".play-button");
        const progress = activeCard.querySelector(".audio-progress");
        const timeDisplay = activeCard.querySelector(".audio-time");

        button.innerHTML = "▶ Play";
        progress.value = 0;
        timeDisplay.textContent =
            `0:00 / ${formatTime(mainAudio.duration)}`;

        activePlayer = null;
        activeCard = null;
    });

    mainAudio.addEventListener("error", () => {
        if (!activeCard) return;

        const button = activeCard.querySelector(".play-button");
        const timeDisplay = activeCard.querySelector(".audio-time");

        button.innerHTML = "▶ Play";
        timeDisplay.textContent = "Unable to load recording";

        activePlayer = null;
        activeCard = null;
    });


    // ==========================================
    // MY VOICE, MY SONG
    // ==========================================

    const songs = [
        {
            title: "Love Is an Open Door",
            type: "Our Disney Duet",
            description: "A little reminder that everything is more fun with you.",
            file: "audio/songs/love-is-an-open-door.mp3",
            cover: "cover-rose",
            symbol: "♡",
            coverCaption: "A door to us"
        },
        {
            title: "A Whole New World",
            type: "Our Disney Duet",
            description: "Remember when you wanted a Disney song? Here's our little version.",
            file: "audio/songs/a-whole-new-world.mp3",
            cover: "cover-lavender",
            symbol: "✧",
            coverCaption: "A whole new world"
        },
        {
            title: "Can You Feel the Love Tonight",
            type: "A Little Disney Magic",
            description: "For those moments when I wish I could sing right beside you.",
            file: "audio/songs/can-you-feel-the-love-tonight.mp3",
            cover: "cover-sunset",
            symbol: "☾",
            coverCaption: "Under the same sky"
        },
        {
            title: "I See the Light",
            type: "A Little Disney Magic",
            description: "Because meeting you made so many things feel brighter.",
            file: "audio/songs/i-see-the-light.mp3",
            cover: "cover-blue",
            symbol: "✦",
            coverCaption: "You are my light"
        },
        {
            title: "Kasama Kang Tumanda",
            type: "OPM Dedication",
            description: "One of the many things I hope we get to do together.",
            file: "audio/songs/kasama-kang-tumanda.mp3",
            cover: "cover-peach",
            symbol: "♡",
            coverCaption: "Growing old with you"
        },
        {
            title: "Your Universe",
            type: "OPM Dedication",
            description: "If I could dedicate a universe to someone, it would be yours.",
            file: "audio/songs/your-universe.mp3",
            cover: "cover-night",
            symbol: "✧",
            coverCaption: "Your universe"
        }
    ];

    const songsGrid = document.getElementById("songsGrid");

    songs.forEach((song, index) => {
        songsGrid.appendChild(createRecordingCard(song, index));
    });


    // ==========================================
    // WHENEVER YOU MISS ME - SIX VOICE MESSAGES
    // ==========================================

    const voiceMessages = [
        {
            title: "When You Miss Me",
            type: "A Little Hug From Me",
            description: "Whenever you wish I could be right there beside you.",
            file: "audio/voice-messages/when-you-miss-me.mp3",
            cover: "cover-rose",
            symbol: "♡",
            coverCaption: "A hug from me"
        },
        {
            title: "When You're Sad",
            type: "For Your Difficult Days",
            description: "A reminder that you don't have to face every difficult day alone.",
            file: "audio/voice-messages/when-you-are-sad.mp3",
            cover: "cover-lavender",
            symbol: "☁",
            coverCaption: "It's okay, love"
        },
        {
            title: "When You're Tired",
            type: "A Little Reminder",
            description: "Take a breath, rest a little, and remember how proud I am of you.",
            file: "audio/voice-messages/when-you-are-tired.mp3",
            cover: "cover-peach",
            symbol: "☾",
            coverCaption: "You can rest"
        },
        {
            title: "When You Cannot Sleep",
            type: "A Little Goodnight",
            description: "A soft goodnight message for those nights when sleep won't come.",
            file: "audio/voice-messages/when-you-cannot-sleep.mp3",
            cover: "cover-night",
            symbol: "☽",
            coverCaption: "Close your eyes"
        },
        {
            title: "When You Need Reassurance",
            type: "A Reminder of My Love",
            description: "For the moments when you need to hear how much you mean to me.",
            file: "audio/voice-messages/when-you-need-reassurance.mp3",
            cover: "cover-blue",
            symbol: "∞",
            coverCaption: "I choose you"
        },
        {
            title: "Just Because",
            type: "No Special Reason",
            description: "Because sometimes I simply want you to hear my voice.",
            file: "audio/voice-messages/just-because.mp3",
            cover: "cover-sunset",
            symbol: "✧",
            coverCaption: "Just because"
        }
    ];

    const voiceGrid = document.getElementById("voiceGrid");

    voiceMessages.forEach((message, index) => {
        voiceGrid.appendChild(createRecordingCard(message, index));
    });


    // ==========================================
    // POETRY CORNER
    // ==========================================

    const poems = [
        {
            id: 1,

            title: "In Every Lifetime",

            category: "Love",

            date: "September 4, 2026",

            preview:
                "Somehow, in every version of forever, I'd still find you...",

            content: `Out of all the lives I could have lived, somehow, I ended up living one where I met you. I don’t know what might happen after this life, or if I’ll ever get another chance to meet you. But if I do get that chance, I hope I find you again.

I’ve been challenged a lot in this life of mine. There were moments when I started to wonder if I could really carry everything on my own, and there were even times when I questioned whether I wanted to keep going. But as I continued living, I slowly started to realize that maybe what they say is true: at some point in your life, someone comes along who helps you, guides you, and stays beside you through the challenges you face. For me, that person is you. You made me realize that life isn’t only about the challenges we have to overcome. It can also be about enjoying the little things, laughing, making memories, and being myself without having to pretend.

Ever since I met you and started talking with you, I began to notice and appreciate every little thing about you. Your eyes, your smile, your voice, the way you act so adorable around me, and the comfort I feel just by being with you. You have this way of making me forget about the problems I have and simply focus on having fun with you. Even the little things I give you mean something to me when I see how much you appreciate them.

It’s strange how someone who never really cared much about his surroundings, and who never really thought about having someone by his side, could change so much just because his life happened to cross paths with yours. It made me realize how unexpected life can be. And honestly, I’m grateful for it. I don’t need another life to love you. I’m just glad I got to find you in this one.

But what if everything around us changed except the feeling that tells me I’ve known you before?

What if I were born in a different country, looked completely different, had another name, spoke another language, or lived a completely different life? What if everything about us was different except for the feeling that somehow, we were supposed to cross paths?

Maybe there would still be something that keeps us connected. Something that doesn’t disappear when one life ends, but somehow follows us into the next. So even if, in another lifetime, we had different names, different faces, and completely different lives, somewhere among all the people in the world, maybe that red string of fate would still exist. That same invisible thread would somehow stretch across everything and lead me toward you.

And that makes me wonder: what if the thread gets tangled?

Then I’ll gladly untangle it.

What if it takes years to find you?

Then I’ll spend every one of those years searching.

And what if I meet you without knowing who you are, only feeling that strange familiarity that I can’t explain?

Then I’ll follow that feeling until it leads me back to you, back to the love I have for you today.

But even if we met as complete strangers in another lifetime, I hope the same things that made me fall in love with you would catch my attention again. Maybe it would be your laugh, your eyes, your smile, or something so small that I couldn’t even explain why it feels familiar.

Maybe I wouldn’t understand why I feel comfortable around you. Maybe I wouldn’t know why I want to keep talking to you or why being around you feels strangely natural.

But even if my mind forgets you, I hope something deeper inside me still remembers.

Still, if reincarnation really does exist, there is also a possibility that I might never find you.

What if we live completely different lives and never cross paths? What if you live somewhere far away from me? What if we pass each other without ever knowing that we once meant everything to each other?

Because that’s the cruelest part of forever: knowing that forever doesn’t promise I’ll find you.

Forever sounds beautiful, but forever doesn’t guarantee together.

And then there’s another possibility.

What if I actually find you? What if I remember everything, but you don’t remember me?

Would I still love you?

Silly question.

Of course I would.

I would probably try to make you remember. I’d tell you about the life we once shared, about the things we did, the moments we had, and all the reasons I fell in love with you.

But even if you never remembered me, I would still do my best to make you happy. And if I got the chance, I would still want to know you again. I wouldn’t want you to love me simply because you once did. I would want you to have the chance to choose me again, just as I would choose you again.

Because I don’t need you to remember loving me.

I only hope you’ll have the chance to love me again.

Maybe everything about us would change. Our faces, our names, our lives, our memories, and everything else that makes us who we are today.

But even then, I think I would still choose you.

Because there is something about you that keeps drawing me toward you, something I can’t completely explain. So no matter how different our lives become, I would still choose to find you and get to know you again.

If I ever get another lifetime, I promise I’ll find my way back to you.

I don’t need us to have the same story.

I just hope there’s a chapter where I get to meet you.

And maybe that’s all I would ask for.

Not the same faces.
Not the same names.
Not the same memories.
Not even the same life.

Just another chance to meet you.

Because if there really is another lifetime waiting for us, I don’t know where I’ll be, who I’ll become, or what kind of life I’ll live.

But I know what I would hope for.

Somewhere, somehow, our paths would cross again.

And when they do, even if I don’t remember you, even if you don’t remember me, even if I don’t understand why your presence feels so familiar, I hope I’ll still choose to walk toward you.

Because in every lifetime, I will always choose to find you.`
        },


        {
            id: 2,

            title: "I Hope You Never Doubt It",

            category: "Promises",

            date: "September 3, 2026",

            preview:
                "I hope that you'll never doubt my love for you.",

            content: `There are things I never tell you, not because they aren’t important, but because sometimes I don’t know how to say them.

I don’t know if you know this, but you often come to my mind. I never thought I’d be able to do things I didn’t even know I could do for someone. Remembering and taking note of the things you like, the little things about you, and replaying every conversation we’ve had. Thinking about how much I really, really want to tell you how much I love you, along with all the other things I struggle to put into words.

I can’t stop thinking about how I can always make you feel special. There are so many feelings I don’t know how to convey, so I’m doing it in the way I know I’m good at.

Writing.

Sometimes, I wish you could see yourself the way I see you, even for just a moment.

How beautiful you look every time we see each other. How adorable you can be without even trying, and somehow, just watching you makes me smile. Even when you tell me that you look “haggard,” I see it differently.

Maybe that’s the funny thing about you.

You see all the little flaws, while I keep finding reasons to admire you.

I do what I can to make you happy. I care about you, compliment you when I can, try to lessen the insecurities you have, and even do things I’m not usually used to doing for someone.

But I don’t want my love to become a debt you spend your life trying to repay.

I’m not collecting reasons for you to stay. I’m giving these things because I genuinely want to give you the love I believe you deserve.

I don’t want you to think about how you’re going to pay me back for the things I’ve done or the way I’ve made you feel. I want you to know that I did them because I wanted to.

Because you matter to me.

But there are times when my vulnerability shows.

Sometimes I wonder, what if you’re hurting and I don’t know what to say? What if I can’t make things better? What if one day you need something from me that I simply can’t provide? What if I accidentally hurt your feelings? What if I can’t always be there for you?

Those thoughts scare me sometimes.

But looking at it from another side, loving someone sometimes means admitting that you can’t always fix what’s hurting them, but choosing to stay anyway.

I don’t have to be your savior.

Sometimes, all I can offer is my presence.

And sometimes, that’s enough.

So if you ever doubt whether I care, remember how often you cross my mind.

If you ever doubt whether I notice, remember that I pay attention to the little things about you. I might not notice everything perfectly, but I always try.

If you ever doubt whether I could find someone else, remember that I don’t look at you and think about finding someone better.

I look at you and wonder how I got lucky enough to meet someone I could admire this much.

And if you ever doubt whether I really love you, remember that I would still choose you.

Not because I have to.

Not because you owe me anything.

But because, out of all the people I could choose, you are the person I want.

So if you ever forget everything else I’ve said, I hope you never forget this:

You matter to me.

More than I sometimes know how to explain.

And choosing you is one of the greatest decisions I’ve ever made.

I hope you never doubt it.`
        },

        {
            id: 3,

            title: "I Like The Person I Am Around You",

            category: "Appreciation",

            date: "August 31, 2026",

            preview:
                "Before I met you, I was the kind of person who didn't care about anything.",

            content: `Before I met you, I was the kind of person who didn't care about anything.

I acted as if the only person who existed was me.

No one knew about the problems I was hiding. No one knew how soft I actually was. How easily I could cry over simple things. How scared I was of being ignored, or worse, being forgotten.

Back then, I felt so independent that I convinced myself the only person I could rely on was myself. I thought no one else could help me carry everything I'd been carrying for such a long, long time.

It was like I had a different version of myself, depending on who I was with.

But with you, something started to change.

I became more comfortable being vulnerable. I trusted you with the parts of myself I usually kept hidden, believing that you wouldn't use my weaknesses against me or reveal the things I trusted you with.

I became more caring.

So caring that I started thinking about every little thing that might happen before you even did it.

I became softer when I talked to you. Knowing that you get emotional easily made me more careful with the things I said because I never wanted to be the reason you touched one of your weak spots.

And I became someone who was willing to listen to every story you had.

Even when I was already getting sleepy, I'd still fight the urge to close my eyes just so I could finish listening to the story you were so excited to tell me.

Some people don't change who you are.

But I like the way you simply make it easier for me to realize the person who was already inside me.

And maybe what really made me who I am today when I'm with you are all the little things you do that make me smile whenever I remember them.

The way you compliment me.

How difficult it is for me not to smile whenever I'm talking to my friends about you.

How you always look stunning whenever I look at you, even when you keep telling me that you look haggard.

And so many other little things that somehow keep finding their way back into my thoughts and making me smile all over again.

Sometimes, it's not the extraordinary moments that change who we are around someone.

It's the simple ones that we never want to forget.

Like the moment I realized that what I felt for you wasn't just simple admiration.

It was something deeper.

Something so deep that it made me certain that you’re someone I want to be with, not just for fun, not just for a short period of time, but for as long as I’m given the chance to have you in this life.

And yet, that realization also made me afraid.

Because what happens if you leave?

What happens to me if one day you're no longer here?

Will this version of myself that you brought out remain?

Or will it disappear and become hidden again behind the personality I had before you arrived?

What if I become too dependent on you?

What if I become so used to being happy around you that I forget how to be happy on my own?

I like who I am when I'm with you.

But what happens if I can't be around you anymore?

That's the scary part about finding someone who brings out the best in you.

You'll never really know what you'll become when they leave.

And that's why I don't want to make you the reason I'm always happy.

I want to be able to say that I like who I am when I'm around you without having to worry about who I would become without you.

I want to be able to depend on you when things get heavy, but at the same time, I want you to be someone I can share my happiness with.

Because I don't want to be someone who needs you to be whole.

I want to be whole and still be able to choose you every time.

And maybe that's the actual reason why I like who I am today.

Because I became more open.

I finally have someone who doesn't seem to get tired of listening to the feelings I've been wanting to let out.

I became less afraid of saying the things I want to say.

I'm able to laugh more.

I'm able to enjoy things more.

I'm able to let myself feel things I spent so long avoiding.

And I don't just like who I am because you make me feel different.

I love who I am because whenever I'm with you, I don't have to pretend to be someone else.

I don't have to hide the softer parts of me.

I don't have to act like I have everything figured out.

I don't have to pretend that nothing hurts.

I can simply be me.

It's like you gave me permission to finally feel the things I've spent months trying not to feel.

You didn't create a new version of me.

You simply gave the old one a place to come back to.

You gave me a place where I can be myself once again.`
        },


        {
            id: 4,

            title: "I Spent So Long Learning To Need No One Then I Met You",

            category: "Appreciation",

            date: "August 31, 2026",

            preview:
                "There was a moment in my life when I gave up on something, but...",

            content: `There was a moment in my life when I gave up on something.

A moment that made me realize that I could do everything by myself. That I never needed anyone to be there for me.

I reached a point where I started believing that someone choosing me was just a game they were playing, something that would eventually end with me being crushed into pieces. So, I gave up on the idea of loving anyone other than myself.

But jokes on me.

Fate had a different plan for me.

It prepared something I never expected, at the least expected moment.

She didn't do anything. She was just there.

And somehow, her presence made me think about her over and over again.

There were even times when I kept seeing her in my dreams. At first, I thought it was nothing. Just a coincidence. Something my mind created for no reason.

But then she kept appearing.

Again and again.

And somehow, that was the most unexpected thing that ever happened to me. It was also the very thing that made me become so interested in her.

Then, before I even realized it, I was doing things I never thought I'd do again.

I made the first move just so I could talk to her.

I stayed up all night listening to every story she wanted to tell me.

I started paying attention to the little things.

And somewhere along the way, I realized that the part of me I thought I had buried wasn't actually gone.

It was still there.

It had just been waiting for someone to bring it back out.

It's strange how unexpected things can be.

At first, I was just a stubborn guy who convinced himself that I only needed myself to keep going.

Then, in the middle of my own adventure, someone suddenly stopped me in my tracks and decided to join me on my journey.

And honestly, I don't know what to do with that.

Sometimes, I wonder if this could be the reason I eventually lose myself.

What if I'm being too much for her?

What if she doesn't feel the same way I do?

What if giving someone everything I have is actually the reason they eventually lose interest in me?

What if doing everything for someone doesn't make them stay?

What would you do?

I think I would still give her my everything.

Even if it meant sacrificing something, I'd still do what I could just to be with her.

She might never ask me to do these things for her, but I would still do the things I believe I should do, not because I expect something in return, but because I want her to feel loved.

I want her to feel valued.

I want her to know that there will always be someone who won't give up on her.

Because no matter how much the world turns against her, I would still stay.

I would still be there to remind her that there is at least one person who wants to be beside her, no matter what everyone else thinks.

That's why I would do everything for her.

Because there is no one else in this world who has made me feel the way she has.

No one has made me feel as seen as she does.

No one has made me feel the kind of love I feel when I'm with her.

And maybe that's why I'm willing to give so much.

Maybe that's why, if anyone ever asks me whether I would do anything for her, my answer would still be the same.

I would gladly do it.

Not because I expect anything more from her.

Not because I need something in return.

But because of the way she made me feel.

Because for the first time in a long time, I don't feel like I have to walk through everything alone.

And if being there for her means giving her everything I can…

then I will.

I will do everything for you.`
        }
    ];

    let selectedCategory = "All";
    let currentPoemIndex = 0;
    let visiblePoems = [...poems];

    const poetryGrid = document.getElementById("poetryGrid");
    const poetrySearch = document.getElementById("poetrySearch");
    const poemCount = document.getElementById("poemCount");
    const noPoemsFound = document.getElementById("noPoemsFound");

    const poetryLibrary = document.getElementById("poetryLibrary");
    const poemReader = document.getElementById("poemReader");

    function renderPoems() {
        const searchTerm = poetrySearch.value.toLowerCase().trim();

        visiblePoems = poems.filter(poem => {
            const matchesCategory =
                selectedCategory === "All" ||
                poem.category === selectedCategory;

            const matchesSearch =
                poem.title.toLowerCase().includes(searchTerm) ||
                poem.preview.toLowerCase().includes(searchTerm) ||
                poem.content.toLowerCase().includes(searchTerm);

            return matchesCategory && matchesSearch;
        });

        poetryGrid.innerHTML = "";

        poemCount.textContent =
            `${visiblePoems.length} little ${visiblePoems.length === 1 ? "piece" : "pieces"} of my heart`;

        noPoemsFound.classList.toggle(
            "hidden",
            visiblePoems.length !== 0
        );

        visiblePoems.forEach(poem => {
            const card = document.createElement("button");
            card.className = "poem-card";

            card.innerHTML = `
                <span class="poem-category">${poem.category}</span>
                <h3>${poem.title}</h3>
                <p>${poem.preview}</p>
            `;

            card.addEventListener("click", () => {
                openPoem(poem.id);
            });

            poetryGrid.appendChild(card);
        });
    }

    function openPoem(id) {
        const poem = poems.find(item => item.id === id);

        if (!poem) return;

        currentPoemIndex = poems.findIndex(item => item.id === id);

        document.getElementById("readerCategory").textContent =
            poem.category;

        document.getElementById("readerTitle").textContent =
            poem.title;

        document.getElementById("readerDate").textContent =
            poem.date;

        document.getElementById("readerContent").textContent =
            poem.content;

        poetryLibrary.classList.add("hidden");
        poemReader.classList.remove("hidden");

        updatePoemNavigation();
    }

    function updatePoemNavigation() {
        document.getElementById("previousPoem").disabled =
            currentPoemIndex === 0;

        document.getElementById("nextPoem").disabled =
            currentPoemIndex === poems.length - 1;
    }

    document.getElementById("backToPoems").addEventListener("click", () => {
        poemReader.classList.add("hidden");
        poetryLibrary.classList.remove("hidden");
    });

    document.getElementById("previousPoem").addEventListener("click", () => {
        if (currentPoemIndex > 0) {
            openPoem(poems[currentPoemIndex - 1].id);
        }
    });

    document.getElementById("nextPoem").addEventListener("click", () => {
        if (currentPoemIndex < poems.length - 1) {
            openPoem(poems[currentPoemIndex + 1].id);
        }
    });

    poetrySearch.addEventListener("input", renderPoems);

    document.querySelectorAll(".category-button").forEach(button => {
        button.addEventListener("click", () => {
            document.querySelectorAll(".category-button").forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");
            selectedCategory = button.dataset.category;

            renderPoems();
        });
    });

    renderPoems();

});