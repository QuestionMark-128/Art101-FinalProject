$(document).ready(function () {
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


    let fishing = false;
    let holdingReel = false;
    let indicatorPosition = 0;
    let targetPosition = 40;
    let progress = 0;
    let gameLoop;
    const targetWidth = 25;

    const fishImages = [
        "Images/bass.png",
        "Images/crab.png",
        "Images/dolphin_fish.png",
        "Images/jellyfish.png",
        "Images/leopard_shark.png",
        "Images/perch.png",
        "Images/salmon.png",
        "Images/sheep_head.png",
        "Images/starfish.png",
        "Images/tuna.png",
        "Images/white_shark.png",
        "Images/wolf_eel.png"
    ];

    $("#startFishing").click(function () {
        $("#idleScreen").hide();
        $("#catchScreen").hide();
        $("#fishingScreen").show();
        startFishingGame();
    });

    function startFishingGame() {
        fishing = true;
        holdingReel = false;
        indicatorPosition = 0;
        progress = 0;
        targetPosition = Math.random() * 65 + 15;

        $("#targetArea").css("left", targetPosition + "%");
        $("#indicator").css("left", "0%");
        $("#Instructions").text(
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

    function updateFishing() {
        if (!fishing) return;
        if (holdingReel) {
            indicatorPosition += 0.8;
        } else {
            indicatorPosition -= 0.8;
        }

        indicatorPosition = Math.max(0, Math.min(99, indicatorPosition));

        $("#indicator").css("left", indicatorPosition + "%");

        if (indicatorPosition >= targetPosition && indicatorPosition<= targetPosition + targetWidth) {
            progress += 0.4;
            $("#fishingInstructions").text(
                "good"
            );
        } else {
            progress -= 0.15;
            $("#fishingInstructions").text(
                "bad"
            );
        }

        progress = Math.max(0, Math.min(100, progress));
        
        $("#progressFill").css("width", progress + "%");
        $("#progressText").text(
            "Catch Progress: " + Math.floor(progress) + "%"
        );

        if (progress >= 100) {
            catchFish();
        }
    }

    function catchFish() {
        fishing = false;
        holdingReel = false;
        clearInterval(gameLoop);

        let randomFish = Math.floor(Math.random() * fishImages.length);
        let caughtFish = fishImages[randomFish];

        $("#caughtFish").attr("src", caughtFish);
        $("#catchMessage").text(
            "You caught a " +
            caughtFish.split("/").pop().replace(".png", "").replace("_", " ")
        );

        $("#fishingScreen").hide();
        $("#catchScreen").css("display", "flex");

        setTimeout(function () {
            $("#catchScreen").hide();
            $("#idleScreen").css("display", "flex");
        }, 3000);
    }

});