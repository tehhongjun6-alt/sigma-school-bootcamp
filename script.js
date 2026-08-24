// Import the User class
import { User } from "./user.js";

const person = new User("Teh", "Hong Jun");
const greeting = document.getElementById("greeting");
greeting.textContent = `Welcome, ${person.fullname}!`;

const expenses = ["food","rent", "others","saving"];

const calculateButton =
  document.getElementById("calculate");
const result =
  document.getElementById("result");

function calculate() {
  // Read the salary input
  const salaryInput =
    document.getElementById("salary");
  const salary = Number(salaryInput.value);
  if (
    salaryInput.value === "" ||isNaN(salary) ||salary <= 0) {
    result.textContent =
      "Please enter a salary greater than 0.";

    result.style.backgroundColor = "#fff3cd";
    result.style.color = "#856404";
    return;
  }
  // Start the expense total at zero
  let total = 0;
  
  for (let i = 0; i < expenses.length; i++) {
    const expenseInput =
      document.getElementById(expenses[i]);
    const expenseValue =
      Number(expenseInput.value);
   
    if (
      isNaN(expenseValue) ||
      expenseValue < 0
    ) {
      result.textContent =
        "Expenses and saving goal cannot be negative.";
      result.style.backgroundColor = "#fff3cd";
      result.style.color = "#856404";
      return;
    }
   
    total += expenseValue;
  }
 
  const balance = salary - total;
 
  const percent = (balance / salary) * 100;
  
  result.textContent =
    `Net Balance: RM${balance.toFixed(2)} ` + `(${percent.toFixed(1)}% of income)`;

  result.style.backgroundColor =
    balance >= 0 ? "#d4edda" : "#f8d7da";
  result.style.color =
    balance >= 0 ? "#155724" : "#721c24";
}
// Run calculate when the button is clicked
calculateButton.addEventListener("click",calculate);




// Get the Currency Converter HTML elements
const currencyAmountInput =
  document.getElementById("currency-amount");
const toCurrencySelect =
  document.getElementById("to-currency");
const transferCurrencyButton =
  document.getElementById("transfer-currency");
const currencyResult =
  document.getElementById("currency-result");
// Store the fixed exchange rates inside an object
const exchangeRates = {
  sgd: 0.333,
  usd: 0.25,
  gbp: 0.20,
  cny: 1.66
};
function transferCurrency() {
  // Read the original input
  const amountInput = currencyAmountInput.value;
  // Convert the input into a number
  const amount = Number(amountInput);

  // Read the currency
  const toCurrency = toCurrencySelect.value;
  // Get the correct rate from the object
  const rate = exchangeRates[toCurrency];
  // Calculate the converted amount
  const convertedAmount = amount * rate;
  // Display the final result
  currencyResult.textContent =
    `Converted Amount: ` +
    `${toCurrency.toUpperCase()} ` +
    `${convertedAmount.toFixed(2)}`;
  // Green success box / 青绿色成功格子
  currencyResult.style.backgroundColor =
    "#d4edda";
  currencyResult.style.color =
    "#155724";
}
transferCurrencyButton.addEventListener(
  "click",
  transferCurrency
);