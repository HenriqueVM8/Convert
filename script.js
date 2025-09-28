console.log("Yes, connected!");

// Get the elements
const form = document.querySelector("form");
const input = document.getElementById("value");
const coinOptions = document.getElementById("type-coin");
const footer = document.querySelector("footer");
const description = document.getElementById("description");
const finalValue = document.getElementById("result");

// Coins Value
const USD = 5.39;
const EUR = 6.51;
const GBP = 7.35;

// Input event
input.addEventListener("input", (event) => {

    const hasCharacter = /\D+/g; // Get the characters
    input.value = input.value.replace(hasCharacter, ""); // If has chacters, it will replaced by white space like nothing

});

// Form event
form.onsubmit = (event) => {
    event.preventDefault();

    // Taking the chosen coin
    const coin = coinOptions.value;
    console.log(coin)

    // Verifying the selection
    switch(coinOptions.value){
        case "USD": 
            convertCoin(input.value, USD, "$")
            break;

        case "EUR":
            convertCoin(input.value, EUR, "€")
            break;
        
        case "GBP": 
            convertCoin(input.value, GBP, "£")
            break;
    }
};

// Convert function
function convertCoin(input, price, symbols) {
    const result  = input / price;
    console.log(result)
    try{
        
        finalValue.textContent = `${result.toFixed(2)} ${symbols}`

        description.textContent = `${symbols} 1 = R$ ${price}`

        
        footer.classList.remove("show")

    }catch(error){
        console.log(error);
        alert("Algo não está certo, tente novamente mais tarde!");
        footer.classList.add("show");
    }
}