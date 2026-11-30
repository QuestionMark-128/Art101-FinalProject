$(document).ready(function () {
    $("#fishingButton").click(function () {
        $("#fishing").show();
        $("#shop").show();
        $("#fishingButton").hide();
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
});