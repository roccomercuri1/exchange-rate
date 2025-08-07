const currencyForm = document.querySelector("#inputSection form")
const displayCurrencyER = document.querySelector("#poundConversion p")

currencyForm.addEventListener("submit", extractCurrency)

function extractCurrency(e) {
    e.preventDefault() 
    fetchER(e.target[0].value)
    e.target[0].value = ""
}
 
function fetchER(currency) { 
    fetch(`https://v6.exchangerate-api.com/v6/ef88993a903108926d744a77/latest/GBP`)
    .then((response) => response.json())  
    .then((data) => displayCurrency(data, currency))
    .catch((err) => console.log(err))    
} 

function displayCurrency(data, currency) {
    console.log(data)
    const rate = data.conversion_rates[currency]
    if (rate) {
        displayCurrencyER.textContent = `1 GBP = ${rate} ${currency}`
    } else {
        displayCurrencyER.textContent = `Currency: ${currency} not found.`
    }

}




