function getInputValue() {
    var inputVal = document.getElementById("userid").value;
    return inputVal;
}

function handlebtn(a) {
    var inputVal = getInputValue();

    if (a == "OK" || a == "debit") {

        if (inputVal.length < 6) {
            var len = 6 - inputVal.length;
            for (var i = 0; i < len; i++) {
                inputVal = "0" + inputVal;
            }
        }

        if (a == "debit")
            inputVal = "799999"

        JsBarcode("#barcode", inputVal, {
            format: "CODE128",
            lineColor: "#000",
            background: a == "debit" ? "#ff6060" : "#fff",
            displayValue: false,

        });
        inputVal = "";
        document.getElementById("modal").style.display = "flex";
    }
    else if (a == "<") {
        inputVal = inputVal.slice(0, -1);
        document.getElementById("userid").value = inputVal;
    } else {
        inputVal = inputVal + a;
        document.getElementById("userid").value = inputVal;
    }
    document.getElementById("debit").disabled = inputVal.length !== 0;
    document.getElementById("ok").disabled = inputVal.length < 4;
}


// on "modal" div click, close the modal

window.onload = function () {
    document.getElementById("modal").addEventListener("click", function () {
        document.getElementById("modal").style.display = "none";
        document.getElementById("userid").value = "";
    });
};