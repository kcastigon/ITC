function convertTemperature() {
    const value = parseFloat(document.getElementById("tempInput").value);
    const unit = document.getElementById("tempUnit").value;
    let result;

    if (isNaN(value)) {
        result = "Please enter a number";
    } else if (unit === "cToF") {
        result = (value * 9/5 + 32).toFixed(2) + " °F";
    } else if (unit === "fToC") {
        result = ((value - 32) * 5/9).toFixed(2) + " °C";
    }

    document.getElementById("tempResult").innerText = "Result: " + result;
}

function convertLength() {
    const value = parseFloat(document.getElementById("lengthInput").value);
    const unit = document.getElementById("lengthUnit").value;
    let result;

    if (isNaN(value)) {
        result = "Please enter a number";
    } else if (unit === "mToFt") {
        result = (value * 3.28084).toFixed(2) + " ft";
    } else if (unit === "ftToM") {
        result = (value / 3.28084).toFixed(2) + " m";
    }

    document.getElementById("lengthResult").innerText = "Result: " + result;
}
