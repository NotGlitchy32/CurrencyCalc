console.log("This is working");

function calculateUSD() {
    const userInput = document.getElementById("inputUSD").value;
    let result = userInput * 4500
    document.getElementById("resultUSD").innerHTML = result;
}

function calculateBhat() {
    const userInput = document.getElementById("inputBhat").value;
    let result = userInput * 64
    document.getElementById("resultBhat").innerHTML = result;
}
