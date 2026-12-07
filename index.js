$(document).ready(function () {
    $("#fishingButton").click(function () {
        $("#fishing").show();
        $("#shop").show();
        $("#fishingButton").hide();
        $("#fishingGame").show();
        startTimer();
    });
    
    $("#shop").click(function () {
        $("#shopPanel").css("display", "flex");
    });

    $("#closePanel").click(function () {
        $("#shopPanel").hide();

        $("#shopContent").text("Welcome to the Prawn Shop! Select an item.");
    });

    $("#buyRod").hover(function () {
        $("#shopContent").text("A stronger fishing rod, increasing your chance to catch fish!");
    });

    $("#buyBait").hover(function () {
        $("#shopContent").text("Better bait to attract more fish.");
    });

    $("#buyHook").hover(function () {
        $("#shopContent").text("A stronger hook that lessens the chance for a fish to escape!");
    });

    $("#buyBox").hover(function () {
        $("#shopContent").text("A storage box lets you store more fish.");
    });

    $("#sellFish").hover(function () {
        $("#shopContent").text("Sell your fish here to earn money!");
    });
      $("#buyRod").click(function () {
        $("#shopContent").text("Fishing Rod Purchased!");
        $(this).hide();
    });

    $("#buyBait").click(function () {
        $("#shopContent").text("Bait Purchased!");
        $(this).hide();
    });

    $("#buyHook").click(function () {
        $("#shopContent").text("Hook Purchased!");
        $(this).hide();
    });

    $("#buyBox").click(function () {
        $("#shopContent").text("Storage Purchased!");
        $(this).hide();
    });

    $("#sellFish").click(function () {
        $("#shopContent").text("Fish Sold!");
    });


    
    // width:       size of the green area (% of the bar), bigger = easier
    // rise/fall:   how fast the indicator moves while holding / releasing
    // gain/loss:   progress gained inside the area / lost outside it per tick
    // driftSpeed:  how fast the green area slides (0 = never moves)
    // driftChance: chance per tick (20ms) that it picks a new spot to slide to
    // weight:      how common the fish is (higher = more common)
    const fishTypes = [
        { name: "Perch",         img: "Images/perch.png",         width: 25, rise: 0.8, fall: 0.8, gain: 0.5,  loss: 0.10, driftSpeed: 0,   driftChance: 0,     weight: 20 },
        { name: "Starfish",      img: "Images/starfish.png",      width: 27, rise: 0.6, fall: 0.6, gain: 0.5,  loss: 0.08, driftSpeed: 0,   driftChance: 0,     weight: 12 },
        { name: "Bass",          img: "Images/bass.png",          width: 23, rise: 0.8, fall: 0.9, gain: 0.45, loss: 0.12, driftSpeed: 0.1, driftChance: 0.003, weight: 18 },
        { name: "Salmon",        img: "Images/salmon.png",        width: 21, rise: 0.9, fall: 1.0, gain: 0.4,  loss: 0.14, driftSpeed: 0.2, driftChance: 0.005, weight: 15 },
        { name: "Sheep Head",    img: "Images/sheep_head.png",    width: 20, rise: 0.8, fall: 1.0, gain: 0.4,  loss: 0.14, driftSpeed: 0.2, driftChance: 0.005, weight: 12 },
        { name: "Crab",          img: "Images/crab.png",          width: 18, rise: 1.0, fall: 1.2, gain: 0.4,  loss: 0.15, driftSpeed: 0.3, driftChance: 0.008, weight: 10 },
        { name: "Jellyfish",     img: "Images/jellyfish.png",     width: 17, rise: 1.1, fall: 0.7, gain: 0.35, loss: 0.15, driftSpeed: 0.4, driftChance: 0.010, weight: 8 },
        { name: "Wolf Eel",      img: "Images/wolf_eel.png",      width: 15, rise: 1.0, fall: 1.3, gain: 0.35, loss: 0.18, driftSpeed: 0.5, driftChance: 0.012, weight: 6 },
        { name: "Dolphin Fish",  img: "Images/dolphin_fish.png",  width: 14, rise: 1.2, fall: 1.3, gain: 0.32, loss: 0.18, driftSpeed: 0.55, driftChance: 0.014, weight: 5 },
        { name: "Tuna",          img: "Images/tuna.png",          width: 13, rise: 1.2, fall: 1.4, gain: 0.32, loss: 0.2,  driftSpeed: 0.6,  driftChance: 0.014, weight: 4 },
        { name: "Leopard Shark", img: "Images/leopard_shark.png", width: 12, rise: 1.3, fall: 1.5, gain: 0.3,  loss: 0.2,  driftSpeed: 0.7,  driftChance: 0.016, weight: 2 },
        { name: "White Shark",   img: "Images/white_shark.png",   width: 10, rise: 1.4, fall: 1.6, gain: 0.28, loss: 0.22, driftSpeed: 0.8,  driftChance: 0.018, weight: 1 }
    ];

    function pickFish() {
        const total = fishTypes.reduce((sum, fish) => sum + fish.weight, 0);
        let roll = Math.random() * total;
        for (const fish of fishTypes) {
            roll -= fish.weight;
            if (roll <= 0) return fish;
        }
        return fishTypes[0];
    }

    let fishing = false;
    let holdingReel = false;
    let indicatorPosition = 0;
    let targetPosition = 40;
    let targetDestination = 40;
    let progress = 0;
    let gameLoop;
    let currentFish = null;
    const FISH_TIME = 30;
    let fishStartTime = 0;

    function startTimer() {
        gameOver = false;
        fishCaught = 0;
        timeLeft = GAME_LENGTH;
        $("#timer").text("Time: " + timeLeft).show();

        clearInterval(timerLoop);
        timerLoop = setInterval(function () {
            timeLeft--;
            $("#timer").text("Time: " + timeLeft);
            if (timeLeft <= 0) {
                endGame();
            }
        }, 1000);
    }

    function endGame() {
        gameOver = true;
        fishing = false;
        holdingReel = false;
        clearInterval(timerLoop);
        clearInterval(gameLoop);

        $("#fishingScreen, #catchScreen, #idleScreen, #shop, #shopPanel").hide();
        $("#finalScore").text("You caught " + fishCaught + " fish!");
        $("#gameOver").css("display", "flex");
    }

    $("#playAgain").click(function () {
        $("#gameOver").hide();
        $("#idleScreen").css("display", "flex");
        $("#shop").show();
        startTimer();
    });

    $("#startFishing").click(function () {
        $("#idleScreen").hide();
        $("#catchScreen").hide();
        $("#shop").hide();
        $("#fishingScreen").show();
        startFishingGame();
    });

    function startFishingGame() {
        currentFish = pickFish();
        fishing = true;
        holdingReel = false;
        indicatorPosition = 0;
        progress = 0;
        const maxLeft = 100 - currentFish.width;
        targetPosition = Math.random() * maxLeft;
        targetDestination = targetPosition;

        fishStartTime = Date.now();
        $("#timer").text("Time: " + FISH_TIME).show();

        $("#targetArea").css({
            width: currentFish.width + "%",
            left: targetPosition + "%"
        });
        $("#indicator").css("left", "0%");
        $("#instructions").text(
            "keep indicator in highlighted area"
        );
        $("#progressFill").css("width", "0%");
        $("#progressText").text("Catch Progress: 0%");

        clearInterval(gameLoop);
        gameLoop = setInterval(updateFishing, 20);
    }

    $("#reelButton").on("mousedown", function (event) {
        event.preventDefault();
        if (fishing) {
            holdingReel = true;
        }
    });

    $(document).on("mouseup", function () {
        holdingReel = false;
    });

    function moveTarget() {
        const fish = currentFish;
        if (fish.driftSpeed === 0) return;
        const maxLeft = 100 - fish.width;

        if (Math.random() < fish.driftChance) {
            targetDestination = Math.random() * maxLeft;
        }

        const diff = targetDestination - targetPosition;
        if (Math.abs(diff) <= fish.driftSpeed) {
            targetPosition = targetDestination;
        } else {
            targetPosition += Math.sign(diff) * fish.driftSpeed;
        }
        targetPosition = Math.max(0, Math.min(maxLeft, targetPosition));
        $("#targetArea").css("left", targetPosition + "%");
    }

    function updateFishing() {
        if (!fishing) return;
        const fish = currentFish;
        moveTarget();

        if (holdingReel) {
            indicatorPosition += fish.rise;
        } else {
            indicatorPosition -= fish.fall;
        }

        indicatorPosition = Math.max(0, Math.min(99, indicatorPosition));
        $("#indicator").css("left", indicatorPosition + "%");

        if (indicatorPosition >= targetPosition && indicatorPosition <= targetPosition + fish.width) {
            progress += fish.gain;
        } else {
            progress -= fish.loss;
        }

        progress = Math.max(0, Math.min(100, progress));

        $("#progressFill").css("width", progress + "%");
        $("#progressText").text("Catch Progress: " + Math.floor(progress) + "%");

        // Per-fish countdown
        const timeLeft = FISH_TIME - (Date.now() - fishStartTime) / 1000;
        $("#timer").text("Time: " + Math.max(0, Math.ceil(timeLeft)));

        if (progress >= 100) {
            catchFish();
        } else if (timeLeft <= 0) {
            fishEscaped();
        }
    }

    function catchFish() {
        showResult("Fish Caught", "You caught a " + currentFish.name + "!");
    }

    function fishEscaped() {
        showResult("It Got Away!", "The " + currentFish.name + " escaped!");
    }

    function showResult(title, message) {
        fishing = false;
        holdingReel = false;
        clearInterval(gameLoop);

        $("#timer").hide();
        $("#caughtFish").attr("src", currentFish.img);
        $("#catchTitle").text(title);
        $("#catchMessage").text(message);

        $("#fishingScreen").hide();
        $("#catchScreen").css("display", "flex");

        setTimeout(function () {
            $("#catchScreen").hide();
            $("#idleScreen").css("display", "flex");
            $("#shop").show();
        }, 3000);
    }
});