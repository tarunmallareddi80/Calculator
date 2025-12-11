// Get the display element reference
const display = document.getElementById('display');

// Function to append characters (numbers/operators) to the display
function appendToDisplay(input) {
    display.value += input;
}

// Function to clear the entire display
function clearDisplay() {
    display.value = '';
}

// Function to delete the last character
function deleteLast() {
    // Uses string slicing to remove the last character
    display.value = display.value.slice(0, -1);
}

// Function to calculate the result
function calculateResult() {
    try {
        // Evaluate the mathematical expression in the display
        display.value = eval(display.value);
    } catch (error) {
        // Handle invalid expressions (e.g., typing '+++')
        display.value = 'Error';
    }
}