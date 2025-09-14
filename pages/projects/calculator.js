let display = "";

// this function will update our display
function updateDisplay() {
    document.getElementById("result").value = display;
}

// this function will add the characters for each button press
// into the calculator display
function addToDisplay(value) {
    display += value;
    updateDisplay();
}

// this function will clear our display with the "C" button
function clearDisplay() {
    display = "";
    updateDisplay();
}

// this function will remove the last character inputted
// from the display
function backspace() {
    display = display.slice(0, -1);
    updateDisplay();
}

// this function will calculate our result and update the display
function calculate() {
    try {
        // eval is an included js function that automatically converts
        // our display string into a js expression and computes
        // it for us without having to cast as a number and then
        // compute ourselves using a large switch statement for each operation
        // ex: eval("2 + 2") === 4
        display = eval(display).toString();
        updateDisplay();
    } catch (error) {
        display = "Error";
        updateDisplay();
        // auto clear screen when error shown after 1 second
        setTimeout(() => {
            clearDisplay();
        }, 1000);
    }
}
