const currencyForm = document.querySelector("#inputSection form")
const displayCurrencyER = document.querySelector("#poundConversion p")

currencyForm.addEventListener("submit", extractCurrency)

function extractCurrency(e) {
    e.preventDefault() 
    fetchER(e.target[0].value)
    e.target[0].value = ""
}
 
async function fetchER(currency) { 
    try {
        const response = await fetch(`https://v6.exchangerate-api.com/v6/ef88993a903108926d744a77/latest/GBP`)

        if (response.ok) {
            const data = await response.json()
            displayCurrency(data, currency)
        } else {
            throw "Error: http status code = " + response.status
        }
    } catch (err) {
        console.log(err)
    }
}

function displayCurrency(data, currency) {
    const rate = data.conversion_rates[currency]
    displayCurrencyER.textContent = ""

    if (rate) {
        const p = document.createElement("p")
        p.textContent = `1 GBP = ${rate} ${currency}`
        displayCurrencyER.appendChild(p)
    } else {
        const p = document.createElement("p")
        p.textContent = `Currency: ${currency} not found.`
        displayCurrencyER.appendChild(p)
    }
}




