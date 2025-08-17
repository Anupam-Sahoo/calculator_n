let input = document.getElementById("inputBox");
let buttons = document.querySelectorAll("button");

let string = "";
let arr = Array.from(buttons);

arr.forEach(button => {
    button.addEventListener('click', (e) => {
        let buttonText = e.target.innerHTML;

        if (buttonText == '=') {
            try {
                // Evaluate the string, convert the result back to a string, and display it
                string = eval(string).toString();
                input.value = string;
            } catch (error) {
                // If there's an error in the expression, display "Error"
                input.value = "Error";
                string = ""; // Reset for the next calculation
            }
        } else if (buttonText == 'AC') {
            // All Clear: Reset the string and the display
            string = "";
            input.value = string;
        } else if (buttonText == 'DEL') {
            // Delete: Remove the last character from the string
            string = string.substring(0, string.length - 1);
            input.value = string;
        } else {
            // For all other buttons, append the character to the string
            string += buttonText;
            input.value = string;
        }
    });
});