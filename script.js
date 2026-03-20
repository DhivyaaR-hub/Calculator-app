let display = document.getElementById("display");

function appendValue(value) {
    display.value += value;  // DOM manipulation
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        display.value = eval(display.value); // function + logic
    } catch {
        display.value = "Error"; // conditional
    }
}