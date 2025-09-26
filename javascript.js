const convertButton = document.querySelector('.convert-button')
const currencySelect = document.querySelector('.currency-select')
const currencySelectDe = document.querySelector('.currency-select-de')

function convertValue() {
    const inputCurrencyValue = document.querySelector('.input-currency').value
    const currencyValueToConvert = document.querySelector('.currency-value-to-convert') // valor em real
    const currencyValueConverted = document.querySelector('.currency-value') // Outras moeda

    // Taxas de conversão manualmente sem API
    const realToday = 1
    const dolarToday = 5.3
    const euroToday = 6.2
    const libraToday = 7.2
    const bitcoinToday = 494719.27
    const ieneToday = 0.03611

    // 1. Primeiro, vamos converter o valor de entrada para Reais (BRL)
    let valueInReal = parseFloat(inputCurrencyValue) || 0 // Começamos com o valor do input

    if (currencySelectDe.value === 'real') {
        valueInReal = inputCurrencyValue * realToday
    }

    if (currencySelectDe.value === 'dolar') {
        valueInReal = inputCurrencyValue * dolarToday
    }

    if (currencySelectDe.value === 'euro') {
        valueInReal = inputCurrencyValue * euroToday
    }

    if (currencySelectDe.value === 'libra') {
        valueInReal = inputCurrencyValue * libraToday
    }

    if (currencySelectDe.value === 'bitcoin') {
        valueInReal = inputCurrencyValue * bitcoinToday
    }

    if (currencySelectDe.value === 'iene') {
        valueInReal = inputCurrencyValue * ieneToday
    }

    // 2. Agora, convertemos o valor em Reais para a moeda de destino
    if (currencySelect.value === 'real') {
        currencyValueConverted.innerHTML = new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(valueInReal / realToday)
    }

    if (currencySelect.value === 'dolar') {
        currencyValueConverted.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(valueInReal / dolarToday)
    }

    if (currencySelect.value === 'euro') {
        currencyValueConverted.innerHTML = new Intl.NumberFormat('de-DE', {
            style: 'currency',
            currency: 'EUR'
        }).format(valueInReal / euroToday)
    }

    if (currencySelect.value == 'libra') {
        currencyValueConverted.innerHTML = new Intl.NumberFormat('en-GB', {
            style: 'currency',
            currency: 'GBP'
        }).format(valueInReal / libraToday)
    }

    if (currencySelect.value == 'bitcoin') {
        currencyValueConverted.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'BTC'
        }).format(valueInReal / bitcoinToday)
    }

    if (currencySelect.value == 'iene') {
        currencyValueConverted.innerHTML = new Intl.NumberFormat('ja-JP', {
            style: 'currency',
            currency: 'JPY'
        }).format(valueInReal / ieneToday)
    }

    // 3. Agora, formatamos o valor de entrada com a moeda de ORIGEM correta
    if (currencySelectDe.value === 'real') {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(inputCurrencyValue)
    }

    if (currencySelectDe.value === 'dolar') {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(inputCurrencyValue)
    }

    if (currencySelectDe.value === 'euro') {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat('de-DE', {
            style: 'currency',
            currency: 'EUR'
        }).format(inputCurrencyValue)
    }

    if (currencySelectDe.value === 'libra') {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat('en-GB', {
            style: 'currency',
            currency: 'GBP'
        }).format(inputCurrencyValue)
    }

    if (currencySelectDe.value === 'bitcoin') {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'BTC',
            minimumFractionDigits: 6 // Aumenta a precisão para Bitcoin
        }).format(inputCurrencyValue)
    }

    if (currencySelectDe.value === 'iene') {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat('ja-JP', {
            style: 'currency',
            currency: 'JPY'
        }).format(inputCurrencyValue)
    }
}

function changeCurrency() {
    const currencyName = document.getElementById('currency-name')
    const currencyImage = document.querySelector('.currency-img')

    if (currencySelect.value == 'dolar') {
        currencyName.innerHTML = 'Dólar americano'
        currencyImage.src = 'img/icon-estado unidos.png'
    }

    if (currencySelect.value == 'euro') {
        currencyName.innerHTML = 'Euro'
        currencyImage.src = 'img/icon-euro.png'
    }

    if (currencySelect.value == 'libra') {
        currencyName.innerHTML = 'Libra'
        currencyImage.src = 'img/icon-libra.png'
    }

    if (currencySelect.value == 'bitcoin') {
        currencyName.innerHTML = 'Bitcoin'
        currencyImage.src = 'img/icon-bitcoin.png'
    }

    if (currencySelect.value == 'iene') {
        currencyName.innerHTML = 'Iene'
        currencyImage.src = 'img/icon-japão.png'
    }

    if (currencySelect.value == 'real') {
        currencyName.innerHTML = 'Real'
        currencyImage.src = 'img/icon-brasil.png'
    }

    convertValue()
}

function changeCurrencyDe() {
    const currencyNameBox = document.getElementById('currency-name-box')
    const currencyImageOne = document.querySelector('.currency-img-one')

    if (currencySelectDe.value == 'real') {
        currencyNameBox.innerHTML = 'Real'
        currencyImageOne.src = 'img/icon-brasil.png'
    }

    if (currencySelectDe.value == 'dolar') {
        currencyNameBox.innerHTML = 'Dólar americano'
        currencyImageOne.src = 'img/icon-estado unidos.png'
    }

    if (currencySelectDe.value == 'euro') {
        currencyNameBox.innerHTML = 'Euro'
        currencyImageOne.src = 'img/icon-euro.png'
    }

    if (currencySelectDe.value == 'libra') {
        currencyNameBox.innerHTML = 'Libra'
        currencyImageOne.src = 'img/icon-libra.png'
    }

    if (currencySelectDe.value == 'bitcoin') {
        currencyNameBox.innerHTML = 'Bitcoin'
        currencyImageOne.src = 'img/icon-bitcoin.png'
    }

    if (currencySelectDe.value == 'iene') {
        currencyNameBox.innerHTML = 'Iene'
        currencyImageOne.src = 'img/icon-japão.png'
    }

    convertValue()
}


convertButton.addEventListener('click', convertValue)
currencySelect.addEventListener('change', changeCurrency)
currencySelectDe.addEventListener('change', changeCurrencyDe)