$("#calcBtn").click(function () {
    var hours = Number($("#hoursInput").val());
    var rate = parseFloat($("#rateInput").val().replace("$", ""));

    if (hours <= 0 || isNaN(hours)) {
        alert("Please enter a positive number of hours.");
        $("#totalOutput").val("");
        return;
    }

    if (isNaN(rate)) {
        alert("Rate must be a number.");
        $("#totalOutput").val("");
        return;
    }

    var total = hours * rate;
    $("#totalOutput").val(total.toFixed(2));
});
