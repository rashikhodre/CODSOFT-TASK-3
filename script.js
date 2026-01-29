let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");
let expression = "";

/* Loop through all buttons */
buttons.forEach(button => {

    /* Event Listener */
    button.addEventListener("click", () => {

        let value = button.textContent;

        if (value === "C") {
            expression = "";
            display.value = "";
        }
        else if (value === "DEL") {
            expression = expression.slice(0, -1);
            display.value = expression;
        }
        else if (value === "=") {
            try {
                display.value = eval(expression);
                expression = display.value;
            } catch {
                display.value = "Error";
                expression = "";
            }
        }
        else {
            expression += value;
            display.value = expression;
        }
    });
});
