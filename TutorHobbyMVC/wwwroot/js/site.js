$("#btnsubmit").click(function () {

    var hours = Number($("#txtHours").val());
    var rate = Number($("#txtRate").val());

    if (hours <= 0 || isNaN(hours)) {
        alert("Please enter a positive number of hours.");
        $("#txtTotal").val("");
        return;
    }

    var total = hours * rate;
    $("#txtTotal").val(total.toFixed(2));
});
