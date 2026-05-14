//Cotação de moedas
const USD = 4.87
const EUR = 5.32
const GBP = 6.08

//Obtendo os elementos do formulário
const form = document.querySelector("form")
const amount = document.getElementById("amount")
const currency = document.getElementById("currency")
const footer = document.querySelector("main footer")
const description = document.getElementById("description")
const result = document.getElementById("result")

//Manipulando o input "amount" para receber somente números
amount.addEventListener("input", () =>{
const hasCharactersRegex = /\D+/g
//Impede que qualquer caracter especificado no regex seja colocado no input (nesse caso letras)
amount.value = amount.value.replace(hasCharactersRegex, "")
})

//Evento de submit do formulário
form.onsubmit = (event) =>{
event.preventDefault()

switch(currency.value){
  case "USD" :
    convertCurrency(amount.value, USD, "US$")
    break
    case "EUR" :
      convertCurrency(amount.value, EUR, "€")
      break
      case "GBP" :
        convertCurrency(amount.value, GBP, "£")
        break
}
}

//Função para converter a moeda
function convertCurrency(amount, price, symbol){
try{
  //Exibindo a cotação da moeda no footer
  description.textContent = `${symbol} 1= ${formatCurrencyBRL(price)}`

  //calcula o resultado
  let total = amount * price

  if(isNaN(total)){
    return alert("Por favor, digite um valor correto")
  }
  //Formatar o valor total para exibir em Reais
  total = formatCurrencyBRL(total) .replace ("R$", "")

  //Exibe o resultado total
  result.textContent = `${total} Reais`

  //Aplica a classe que exibe o footer
footer.classList.add("show-result")
}catch (error) {
  console.log(error)

  //Remove a classe do footer
  footer.classList.remove("show-result")
  alert("Não foi possível converter. Tente mais tarde.")
}
}

//Formata a moeda em Real Brasileiro(Se ligar que a função Number tem que estar em maiuscula)
function formatCurrencyBRL(value) {
  //retorna um número em portugues, sendo esse uma moeda em real
return Number(value).toLocaleString("pt-BR",{
style: "currency",
currency: "BRL",
})
}