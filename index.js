$(document).ready(function () {
    const BASE_CAPACITY = 5;
    const BOX_CAPACITY = 15;
    const BASE_FISH_TIME = 20;
    const HOOK_FISH_TIME = 45;
    const ROD_WIDTH_BONUS = 10;
    const PRICES = { rod: 50, bait: 75, hook: 60, box: 100 };

    // ---- STATE ----
    let money = 0;
    let inventory = [];
    let owned = { rod: false, bait: false, hook: false, box: false };

    function capacity() { return owned.box ? BOX_CAPACITY : BASE_CAPACITY; }
    function fishTime() { return owned.hook ? HOOK_FISH_TIME : BASE_FISH_TIME; }
    function widthBonus() { return owned.rod ? ROD_WIDTH_BONUS : 0; }

    function updateHud() {
        $("#money").text("Money: $" + money);
        $("#inventory").text("Fish: " + inventory.length + " / " + capacity());
    }
    updateHud();        
    $("#fishingButton").click(function () {
        $("#fishing").show();
        $("#shop").show();
        $("#fishingButton").hide();
        $("#fishingGame").show();
    });
    
    $("#shop").click(function () {
        $("#shopPanel").css("display", "flex");
    });

    $("#closePanel").click(function () {
        $("#shopPanel").hide();

        $("#shopContent").text("Welcome to the Prawn Shop! Select an item.");
    });

    $("#buyRod").hover(function () {
        $("#shopContent").text("Fishing Rod ($" + PRICES.rod + "): makes the highlighted area much bigger!");
    });

    $("#buyBait").hover(function () {
        $("#shopContent").text("Worms ($" + PRICES.bait + "): better chance of catching rarer fish!");
    });

    $("#buyHook").hover(function () {
        $("#shopContent").text("Strong Hook ($" + PRICES.hook + "): " + HOOK_FISH_TIME + " seconds to catch a fish instead of " + BASE_FISH_TIME + "!");
    });

    $("#buyBox").hover(function () {
        $("#shopContent").text("Cooler ($" + PRICES.box + "): fish storage goes from " + BASE_CAPACITY + " to " + BOX_CAPACITY + "!");
    });

    $("#sellFish").hover(function () {
        $("#shopContent").text("Sell all the fish in your inventory to earn money!");
    });

        function buyItem(key, button, successText) {
        if (owned[key]) return;
        if (money < PRICES[key]) {
            $("#shopContent").text("Not enough money! You need $" + PRICES[key] + ".");
            return;
        }
        money -= PRICES[key];
        owned[key] = true;
        $(button).hide();
        $("#shopContent").text(successText);
        updateHud();
    }

    $("#buyRod").click(function () { buyItem("rod", this, "Fishing Rod purchased! The highlighted area is bigger."); });
    $("#buyBait").click(function () { buyItem("bait", this, "Worms purchased! Rarer fish show up more."); });
    $("#buyHook").click(function () { buyItem("hook", this, "Strong Hook purchased! You now have " + HOOK_FISH_TIME + " seconds."); });
    $("#buyBox").click(function () { buyItem("box", this, "Cooler purchased! You can hold " + BOX_CAPACITY + " fish."); });

    $("#sellFish").click(function () {
        if (inventory.length === 0) {
            $("#shopContent").text("You don't have any fish to sell!");
            return;
        }
        const count = inventory.length;
        const total = inventory.reduce((sum, fish) => sum + fish.value, 0);
        money += total;
        inventory = [];
        updateHud();
        $("#shopContent").text("Sold " + count + " fish for $" + total + "!");
    });

    
    // width:       size of the green area (% of the bar), bigger = easier
    // rise/fall:   how fast the indicator moves while holding / releasing
    // gain/loss:   progress gained inside the area / lost outside it per tick
    // driftSpeed:  how fast the green area slides (0 = never moves)
    // driftChance: chance per tick (20ms) that it picks a new spot to slide to
    // weight:      how common the fish is (higher = more common)
    const fishTypes = [
        { name: "Perch",         img: "Images/perch.png",         width: 25, rise: 0.8, fall: 0.8, gain: 0.5,  loss: 0.10, driftSpeed: 0,    driftChance: 0,     weight: 20, value: 5 },
        { name: "Starfish",      img: "Images/starfish.png",      width: 27, rise: 0.6, fall: 0.6, gain: 0.5,  loss: 0.08, driftSpeed: 0,    driftChance: 0,     weight: 12, value: 8 },
        { name: "Bass",          img: "Images/bass.png",          width: 23, rise: 0.8, fall: 0.9, gain: 0.45, loss: 0.12, driftSpeed: 0.1,  driftChance: 0.003, weight: 18, value: 10 },
        { name: "Salmon",        img: "Images/salmon.png",        width: 21, rise: 0.9, fall: 1.0, gain: 0.4,  loss: 0.14, driftSpeed: 0.2,  driftChance: 0.005, weight: 15, value: 14 },
        { name: "Sheep Head",    img: "Images/sheep_head.png",    width: 20, rise: 0.8, fall: 1.0, gain: 0.4,  loss: 0.14, driftSpeed: 0.2,  driftChance: 0.005, weight: 12, value: 16 },
        { name: "Crab",          img: "Images/crab.png",          width: 18, rise: 1.0, fall: 1.2, gain: 0.4,  loss: 0.15, driftSpeed: 0.3,  driftChance: 0.008, weight: 10, value: 20 },
        { name: "Jellyfish",     img: "Images/jellyfish.png",     width: 17, rise: 1.1, fall: 0.7, gain: 0.35, loss: 0.15, driftSpeed: 0.4,  driftChance: 0.010, weight: 8,  value: 25 },
        { name: "Wolf Eel",      img: "Images/wolf_eel.png",      width: 15, rise: 1.0, fall: 1.3, gain: 0.35, loss: 0.18, driftSpeed: 0.5,  driftChance: 0.012, weight: 6,  value: 35 },
        { name: "Dolphin Fish",  img: "Images/dolphin_fish.png",  width: 14, rise: 1.2, fall: 1.3, gain: 0.32, loss: 0.18, driftSpeed: 0.55, driftChance: 0.014, weight: 5,  value: 45 },
        { name: "Tuna",          img: "Images/tuna.png",          width: 13, rise: 1.2, fall: 1.4, gain: 0.32, loss: 0.2,  driftSpeed: 0.6,  driftChance: 0.014, weight: 4,  value: 60 },
        { name: "Leopard Shark", img: "Images/leopard_shark.png", width: 12, rise: 1.3, fall: 1.5, gain: 0.3,  loss: 0.2,  driftSpeed: 0.7,  driftChance: 0.016, weight: 2,  value: 100 },
        { name: "White Shark",   img: "Images/white_shark.png",   width: 10, rise: 1.4, fall: 1.6, gain: 0.28, loss: 0.22, driftSpeed: 0.8,  driftChance: 0.018, weight: 1,  value: 250 }
    ];
    function effectiveWeight(fish) {
        if (!owned.bait) return fish.weight;
        return fish.weight * (1 + (20 - fish.weight) / 10);
    }    
    function pickFish() {
        const total = fishTypes.reduce((sum, fish) => sum + effectiveWeight(fish), 0)
        let roll = Math.random() * total;
        for (const fish of fishTypes) {
            roll -= effectiveWeight(fish);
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
    const FISH_TIME = 20;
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
    
    if (inventory.length >= capacity()) {
        $("#hudMessage").text("Your inventory is full! Sell your fish at the shop.");
        return;
    }
    $("#hudMessage").text("");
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
        targetWidth = Math.min(100, currentFish.width + widthBonus());
        currentFishTime = fishTime();
        const maxLeft = 100 - targetWidth;
        targetPosition = Math.random() * maxLeft;
        targetDestination = targetPosition;

        fishStartTime = Date.now();
        $("#timer").text("Time: " + currentFishTime).show();

        $("#targetArea").css({
            width: targetWidth + "%",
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
        const maxLeft = 100 - targetWidth;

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

        if (indicatorPosition >= targetPosition && indicatorPosition <= targetPosition + targetWidth) {
            progress += fish.gain;
        } else {
            progress -= fish.loss;
        }

        progress = Math.max(0, Math.min(100, progress));

        $("#progressFill").css("width", progress + "%");
        $("#progressText").text("Catch Progress: " + Math.floor(progress) + "%");

        // Per-fish countdown
        const timeLeft = currentFishTime - (Date.now() - fishStartTime) / 1000;
        $("#timer").text("Time: " + Math.max(0, Math.ceil(timeLeft)));

        if (progress >= 100) {
            catchFish();
        } else if (timeLeft <= 0) {
            fishEscaped();
        }
    }

    function catchFish() {
        inventory.push(currentFish);
        updateHud();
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