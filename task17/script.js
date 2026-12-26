// Promise Based Division Function

function divideNumbers(a, b) {

    return new Promise((resolve, reject) => {

        if (isNaN(a) || isNaN(b)) {
            reject("Please enter valid numbers.");
        }

        else if (b === 0) {
            reject("Error: Cannot divide by zero!");
        }

        else {
            let result = a / b;
            resolve(result);
        }

    });

}


// Get HTML Elements

const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");

const divideBtn = document.getElementById("divideBtn");
const resultBox = document.getElementById("result");


// Button Click Event

divideBtn.addEventListener("click", function() {

    let a = num1.value.trim() === "" ? NaN : Number(num1.value);
    let b = num2.value.trim() === "" ? NaN : Number(num2.value);

    resultBox.className = "";
    resultBox.innerHTML = "Calculating...";

    divideNumbers(a, b)

        .then(function(result) {

            resultBox.className = "success";

            resultBox.innerHTML =
                "Division Successful! Result = " + result;

        })

        .catch(function(error) {

            resultBox.className = "error";

            resultBox.innerHTML = error;

        });

});